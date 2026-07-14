// Problem definitions for the Haskell LeetCode clone.
//
// Each problem specifies:
//   - metadata shown in the UI (title, difficulty, category, description...)
//   - functionName: the Haskell function the user must implement
//   - starterCode:  what the editor is pre-filled with
//   - canon:        a Haskell expression used to canonicalize a raw result before
//                   comparison (e.g. `sort` when ordering does not matter, `id` otherwise)
//   - tests:        list of { name, call, expected } where
//                     call     -> a Haskell expression producing the raw result
//                     expected -> the Haskell `show` of the *canonicalized* expected value

const problems = [
  {
    id: "two-integer-sum",
    title: "Two Integer Sum",
    difficulty: "Easy",
    category: "Arrays & Hashing",
    functionName: "twoSum",
    statement:
      "Given an array of integers `nums` and an integer `target`, return the indices " +
      "`i` and `j` such that `nums[i] + nums[j] == target` and `i != j`.\n\n" +
      "You may assume that every input has exactly one pair of indices `i` and `j` " +
      "that satisfy the condition. Return the answer with the smaller index first.",
    examples: [
      { input: "nums = [3,4,5,6], target = 7", output: "[0,1]" },
      { input: "nums = [4,5,6], target = 10", output: "[0,2]" },
      { input: "nums = [5,5], target = 10", output: "[0,1]" },
    ],
    constraints: [
      "2 <= length nums <= 1000",
      "-10,000,000 <= nums[i] <= 10,000,000",
      "-10,000,000 <= target <= 10,000,000",
    ],
    starterCode:
      "-- Return the 0-based indices (smaller first) of the two numbers\n" +
      "-- whose sum equals target. Exactly one solution is guaranteed.\n" +
      "twoSum :: [Int] -> Int -> [Int]\n" +
      "twoSum nums target =\n" +
      "    -- your code here\n" +
      "    []\n",
    canon: "id",
    tests: [
      { name: "Example 1", call: "twoSum [3,4,5,6] 7", expected: "[0,1]" },
      { name: "Example 2", call: "twoSum [4,5,6] 10", expected: "[0,2]" },
      { name: "Duplicate values", call: "twoSum [5,5] 10", expected: "[0,1]" },
      { name: "Negative numbers", call: "twoSum [-3,4,3,90] 0", expected: "[0,2]" },
      { name: "Large numbers", call: "twoSum [10000000,-10000000] 0", expected: "[0,1]" },
      { name: "Minimal input", call: "twoSum [1,1] 2", expected: "[0,1]" },
    ],
  },

  {
    id: "contains-duplicate",
    title: "Contains Duplicate",
    difficulty: "Easy",
    category: "Arrays & Hashing",
    functionName: "hasDuplicate",
    statement:
      "Given an integer array `nums`, return `True` if any value appears more than " +
      "once in the array, otherwise return `False`.",
    examples: [
      { input: "nums = [1,2,3,3]", output: "True" },
      { input: "nums = [1,2,3,4]", output: "False" },
    ],
    constraints: ["0 <= length nums <= 100000", "-10^9 <= nums[i] <= 10^9"],
    starterCode:
      "hasDuplicate :: [Int] -> Bool\n" +
      "hasDuplicate nums =\n" +
      "    -- your code here\n" +
      "    False\n",
    canon: "id",
    tests: [
      { name: "Has a duplicate", call: "hasDuplicate [1,2,3,3]", expected: "True" },
      { name: "No duplicates", call: "hasDuplicate [1,2,3,4]", expected: "False" },
      { name: "Empty array", call: "hasDuplicate []", expected: "False" },
      { name: "All the same", call: "hasDuplicate [5,5,5,5,5]", expected: "True" },
      { name: "Single element", call: "hasDuplicate [42]", expected: "False" },
      { name: "Multiple duplicates", call: "hasDuplicate [1,2,2,3,3]", expected: "True" },
    ],
  },

  {
    id: "valid-anagram",
    title: "Valid Anagram",
    difficulty: "Easy",
    category: "Arrays & Hashing",
    functionName: "isAnagram",
    statement:
      "Given two strings `s` and `t`, return `True` if the two strings are anagrams " +
      "of each other, otherwise return `False`.\n\n" +
      "An anagram is a string that contains the exact same characters as another " +
      "string, but the order of the characters can be different.",
    examples: [
      { input: 's = "racecar", t = "carrace"', output: "True" },
      { input: 's = "jar", t = "jam"', output: "False" },
    ],
    constraints: ["s and t consist of lowercase English letters."],
    starterCode:
      "isAnagram :: String -> String -> Bool\n" +
      "isAnagram s t =\n" +
      "    -- your code here\n" +
      "    False\n",
    canon: "id",
    tests: [
      { name: "Simple anagram", call: 'isAnagram "racecar" "carrace"', expected: "True" },
      { name: "Not an anagram", call: 'isAnagram "jar" "jam"', expected: "False" },
      { name: "Different lengths", call: 'isAnagram "listen" "silentt"', expected: "False" },
      { name: "Repeated characters", call: 'isAnagram "aabbcc" "baccab"', expected: "True" },
      { name: "Empty vs non-empty", call: 'isAnagram "" "a"', expected: "False" },
      { name: "Both empty", call: 'isAnagram "" ""', expected: "True" },
      { name: "Single char equal", call: 'isAnagram "a" "a"', expected: "True" },
      { name: "Single char differ", call: 'isAnagram "a" "b"', expected: "False" },
    ],
  },

  {
    id: "top-k-frequent-elements",
    title: "Top K Frequent Elements",
    difficulty: "Medium",
    category: "Arrays & Hashing",
    functionName: "topKFrequent",
    statement:
      "Given an integer array `nums` and an integer `k`, return the `k` most frequent " +
      "elements within the array. The test cases are generated such that the answer is " +
      "always unique. You may return the answer in any order.",
    examples: [
      { input: "nums = [1,2,2,3,3,3], k = 2", output: "[2,3]" },
      { input: "nums = [7,7], k = 1", output: "[7]" },
    ],
    constraints: [
      "1 <= length nums <= 10000",
      "-1000 <= nums[i] <= 1000",
      "1 <= k <= number of distinct elements in nums",
    ],
    starterCode:
      "-- Return the k most frequent elements, in any order.\n" +
      "topKFrequent :: [Int] -> Int -> [Int]\n" +
      "topKFrequent nums k =\n" +
      "    -- your code here\n" +
      "    []\n",
    // Order does not matter, so sort both sides before comparing.
    canon: "sort",
    tests: [
      { name: "Example 1", call: "topKFrequent [1,2,2,3,3,3] 2", expected: "[2,3]" },
      { name: "Example 2", call: "topKFrequent [7,7] 1", expected: "[7]" },
      { name: "Single element", call: "topKFrequent [1] 1", expected: "[1]" },
      { name: "Distinct frequencies", call: "topKFrequent [4,4,4,5,5,6] 2", expected: "[4,5]" },
      { name: "One clear winner", call: "topKFrequent [1,1,1,2,2,3] 1", expected: "[1]" },
      { name: "Negatives", call: "topKFrequent [-1,-1,-1,2,2,3,3,3,3] 2", expected: "[-1,3]" },
    ],
  },

  {
    id: "product-of-array-except-self",
    title: "Product of Array Except Self",
    difficulty: "Medium",
    category: "Arrays & Hashing",
    functionName: "productExceptSelf",
    statement:
      "Given an integer array `nums`, return an array `output` where `output[i]` is the " +
      "product of all the elements of `nums` except `nums[i]`.\n\n" +
      "Each product is guaranteed to fit in a 32-bit integer.\n\n" +
      "Follow-up: solve it in O(n) time without using the division operation.",
    examples: [
      { input: "nums = [1,2,4,6]", output: "[48,24,12,8]" },
      { input: "nums = [-1,0,1,2,3]", output: "[0,-6,0,0,0]" },
    ],
    constraints: ["2 <= length nums <= 1000", "-20 <= nums[i] <= 20"],
    starterCode:
      "productExceptSelf :: [Int] -> [Int]\n" +
      "productExceptSelf nums =\n" +
      "    -- your code here\n" +
      "    []\n",
    canon: "id",
    tests: [
      { name: "Example 1", call: "productExceptSelf [1,2,4,6]", expected: "[48,24,12,8]" },
      { name: "Contains a zero", call: "productExceptSelf [-1,0,1,2,3]", expected: "[0,-6,0,0,0]" },
      { name: "Length two", call: "productExceptSelf [3,5]", expected: "[5,3]" },
      { name: "All negative", call: "productExceptSelf [-1,-2,-3]", expected: "[6,3,2]" },
      { name: "All ones", call: "productExceptSelf [1,1,1,1]", expected: "[1,1,1,1]" },
    ],
  },
];

module.exports = { problems };
