# λ HaskellCode — a LeetCode clone for Haskell

Solve classic interview problems, except the only language on offer is Haskell.
You write a pure function in the browser, hit **Run & Submit**, and the server
compiles and runs it against a suite of test cases with real GHC.

**Note: this project is vibecoded slop! This is not a serious project that reflects my abilities - I literally just wanted a way to do LeetCode problems in Haskell.**

Problems and test cases taken from https://github.com/lyn-boyu/neetcode-150, which sources from the Neetcode 150.

## Requirements

- **Node.js** (no npm dependencies — uses only the standard library)
- **GHC** available as `runghc` on your `PATH`. This project auto-adds
  `~/.ghcup/bin` (the default [ghcup](https://www.haskell.org/ghcup/) location),
  so a standard ghcup install works out of the box.

## Run it

```bash
npm start          # or: node server.js
```

Then open <http://localhost:3000>.

Set a different port with `PORT=8080 node server.js`.

## The five starter problems

| Problem | Difficulty | Function to implement |
| --- | --- | --- |
| Two Integer Sum | Easy | `twoSum :: [Int] -> Int -> [Int]` |
| Contains Duplicate | Easy | `hasDuplicate :: [Int] -> Bool` |
| Valid Anagram | Easy | `isAnagram :: String -> String -> Bool` |
| Top K Frequent Elements | Medium | `topKFrequent :: [Int] -> Int -> [Int]` |
| Product of Array Except Self | Medium | `productExceptSelf :: [Int] -> [Int]` |

Problems and their test cases live in [`problems.js`](./problems.js) — see below
to add more.

## How it works

1. The frontend (`public/`) shows the problem list, description, a code editor,
   and a results panel. Your code is autosaved to `localStorage` per problem.
2. On submit, `POST /api/run` receives `{ id, code }`.
3. The server wraps your code in a generated Haskell harness: your definitions,
   a per-problem canonicalizer (`id`, or `sort` when order doesn't matter), and a
   driver that evaluates each test case inside `try`/`evaluate` so a crash in one
   case is reported rather than aborting the run.
4. It runs the harness with `runghc` under a 15-second timeout and parses the
   `@@R@@`-tagged output lines back into per-case PASS / FAIL / ERROR results.

A `{-# LINE 1 "Solution.hs" #-}` pragma is injected before your code so GHC's
compile errors and runtime call stacks report *your* line numbers.

Handy modules are pre-imported for you: `Data.List`, `Data.Char`, `Data.Maybe`,
`Data.Map` (qualified as `Map`), and `Data.Set` (qualified as `Set`). You may add
your own `import` lines at the top of your solution as well.

## Adding a problem

Append an entry to the array in `problems.js`:

```js
{
  id: "my-problem",            // URL-safe, unique
  title: "My Problem",
  difficulty: "Easy",          // Easy | Medium | Hard
  category: "Arrays & Hashing",
  functionName: "solve",       // shown as the hint in the editor header
  statement: "…",              // supports `inline code` and blank-line paragraphs
  examples: [{ input: "…", output: "…" }],
  constraints: ["…"],
  starterCode: "solve :: … \nsolve = …\n",
  canon: "id",                 // Haskell expr applied to results before comparing
                               // (use "sort" when order is irrelevant)
  tests: [
    // `call` is a Haskell expression; `expected` is the `show` of the
    // canonicalized expected value.
    { name: "Example 1", call: "solve [1,2,3]", expected: "[1,2,3]" },
  ],
}
```

Restart the server and it appears in the sidebar.

## Note

The server executes submitted Haskell locally with no sandboxing beyond a
wall-clock timeout — it's meant for you to run on your own machine, not to be
exposed to the public internet.
