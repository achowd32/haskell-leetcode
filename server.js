// Haskell LeetCode clone — tiny zero-dependency server.
//
// Serves the static frontend and evaluates submitted Haskell by wrapping it in a
// generated test harness and running it with `runghc`.

const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");
const crypto = require("crypto");
const { spawn } = require("child_process");
const { problems } = require("./problems");

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, "public");
const RUN_TIMEOUT_MS = 15000;

// Make sure ghcup's binaries are on PATH for the spawned runghc process.
const GHCUP_BIN = path.join(os.homedir(), ".ghcup", "bin");
const CHILD_PATH = `${GHCUP_BIN}:${process.env.PATH || ""}`;

const problemsById = new Map(problems.map((p) => [p.id, p]));

// ---------------------------------------------------------------------------
// Harness generation
// ---------------------------------------------------------------------------

// Build a self-contained Haskell program: our imports, the user's code, then a
// driver that evaluates each test case and prints a parseable @@R@@ line.
function buildHarness(problem, userCode) {
  const caseLines = problem.tests
    .map((t) => {
      const nm = hsString(t.name);
      const exp = hsString(t.expected);
      // `show (canon (userCall))` is the raw, canonicalized, shown actual result.
      return `  , (${nm}, show (__canon (${t.call})), ${exp})`;
    })
    .join("\n");

  return `{-# LANGUAGE ScopedTypeVariables #-}
module Main where

import Data.List (sort, sortBy, group, nub, foldl')
import Data.Char (ord, chr, toLower, toUpper, isAlpha, isDigit, isAlphaNum, isSpace, digitToInt)
import qualified Data.Map as Map
import Data.Map (Map)
import qualified Data.Set as Set
import Data.Set (Set)
import Data.Maybe (fromMaybe, mapMaybe, catMaybes, isJust, fromJust)
import Control.Exception (try, evaluate, SomeException)

-- The LINE pragma makes GHC report errors/callstacks in the user's code using
-- their own editor line numbers under the name "Solution.hs".
{-# LINE 1 "Solution.hs" #-}
${userCode}
{-# LINE 1 "Harness.hs" #-}

__canon = ${problem.canon}

__clean :: String -> String
__clean = map (\\c -> if c == '\\n' || c == '\\t' || c == '\\r' then ' ' else c)

__cases :: [(String, String, String)]
__cases =
  [ ${caseLines.replace(/^\s+, /, "")}
  ]

__run :: (String, String, String) -> IO ()
__run (nm, got, ex) = do
  r <- try (evaluate (got == ex)) :: IO (Either SomeException Bool)
  case r of
    Left e      -> putStrLn ("@@R@@\\tERROR\\t" ++ __clean nm ++ "\\t" ++ __clean ex ++ "\\t" ++ __clean (show e))
    Right True  -> putStrLn ("@@R@@\\tPASS\\t"  ++ __clean nm ++ "\\t" ++ __clean ex ++ "\\t" ++ __clean got)
    Right False -> putStrLn ("@@R@@\\tFAIL\\t"  ++ __clean nm ++ "\\t" ++ __clean ex ++ "\\t" ++ __clean got)

main :: IO ()
main = mapM_ __run __cases
`;
}

// Escape a JS string into a Haskell string literal.
function hsString(s) {
  return (
    '"' +
    String(s)
      .replace(/\\/g, "\\\\")
      .replace(/"/g, '\\"')
      .replace(/\n/g, "\\n")
      .replace(/\t/g, "\\t") +
    '"'
  );
}

// ---------------------------------------------------------------------------
// Running submitted code
// ---------------------------------------------------------------------------

function runHaskell(problem, userCode) {
  return new Promise((resolve) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "haskell-lc-"));
    const file = path.join(dir, "Main.hs");
    fs.writeFileSync(file, buildHarness(problem, userCode));

    const child = spawn("runghc", [file], {
      env: { ...process.env, PATH: CHILD_PATH },
      cwd: dir,
    });

    let stdout = "";
    let stderr = "";
    let timedOut = false;

    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGKILL");
    }, RUN_TIMEOUT_MS);

    child.stdout.on("data", (d) => (stdout += d));
    child.stderr.on("data", (d) => (stderr += d));

    child.on("error", (err) => {
      clearTimeout(timer);
      cleanup(dir);
      resolve({ ok: false, compileError: `Failed to start runghc: ${err.message}` });
    });

    child.on("close", (code) => {
      clearTimeout(timer);
      cleanup(dir);

      if (timedOut) {
        return resolve({
          ok: false,
          compileError: `Time limit exceeded (${RUN_TIMEOUT_MS / 1000}s). Check for an infinite loop.`,
        });
      }

      const results = parseResults(stdout);

      // No result lines means the program never ran the driver — treat stderr as
      // a compile/runtime error to surface to the user.
      if (results.length === 0) {
        return resolve({
          ok: false,
          compileError: (stderr || stdout || "Unknown error").trim(),
        });
      }

      const passed = results.filter((r) => r.status === "PASS").length;
      resolve({ ok: true, results, passed, total: results.length });
    });
  });
}

function parseResults(stdout) {
  const results = [];
  for (const line of stdout.split("\n")) {
    if (!line.startsWith("@@R@@\t")) continue;
    const parts = line.split("\t");
    // @@R@@ | STATUS | name | expected | got/error
    results.push({
      status: parts[1] || "ERROR",
      name: parts[2] || "",
      expected: parts[3] || "",
      got: parts.slice(4).join("\t") || "",
    });
  }
  return results;
}

function cleanup(dir) {
  try {
    fs.rmSync(dir, { recursive: true, force: true });
  } catch (_) {
    /* best effort */
  }
}

// ---------------------------------------------------------------------------
// HTTP
// ---------------------------------------------------------------------------

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
};

// Public-facing view of a problem (everything the UI needs; harness details stay server-side).
function publicProblem(p) {
  return {
    id: p.id,
    title: p.title,
    difficulty: p.difficulty,
    category: p.category,
    functionName: p.functionName,
    statement: p.statement,
    examples: p.examples,
    constraints: p.constraints,
    starterCode: p.starterCode,
    testCount: p.tests.length,
  };
}

function sendJSON(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(body);
}

function serveStatic(req, res) {
  let urlPath = decodeURIComponent(req.url.split("?")[0]);
  if (urlPath === "/") urlPath = "/index.html";

  const filePath = path.join(PUBLIC_DIR, path.normalize(urlPath));
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      return res.end("Not found");
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      // Dev server: never let the browser reuse a stale copy after an edit.
      "Cache-Control": "no-cache, no-store, must-revalidate",
    });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const urlPath = req.url.split("?")[0];

  if (req.method === "GET" && urlPath === "/api/problems") {
    return sendJSON(res, 200, { problems: problems.map(publicProblem) });
  }

  if (req.method === "GET" && urlPath.startsWith("/api/problems/")) {
    const id = urlPath.slice("/api/problems/".length);
    const p = problemsById.get(id);
    if (!p) return sendJSON(res, 404, { error: "Problem not found" });
    return sendJSON(res, 200, { problem: publicProblem(p) });
  }

  if (req.method === "POST" && urlPath === "/api/run") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) req.destroy(); // 1MB guard
    });
    req.on("end", async () => {
      let payload;
      try {
        payload = JSON.parse(body);
      } catch (_) {
        return sendJSON(res, 400, { error: "Invalid JSON" });
      }
      const problem = problemsById.get(payload.id);
      if (!problem) return sendJSON(res, 404, { error: "Problem not found" });
      if (typeof payload.code !== "string") {
        return sendJSON(res, 400, { error: "Missing code" });
      }
      const result = await runHaskell(problem, payload.code);
      return sendJSON(res, 200, result);
    });
    return;
  }

  if (req.method === "GET") return serveStatic(req, res);

  res.writeHead(405);
  res.end("Method not allowed");
});

server.listen(PORT, () => {
  console.log(`\n  Haskell LeetCode running at  http://localhost:${PORT}\n`);
  console.log(`  ${problems.length} problems loaded. Using runghc from ${GHCUP_BIN}\n`);
});
