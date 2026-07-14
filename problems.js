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

  {
    id: "group-anagrams",
    title: "Group Anagrams",
    difficulty: "Medium",
    category: "Arrays & Hashing",
    functionName: "groupAnagrams",
    statement:
      "Given an array of strings `strs`, group all anagrams together into sublists. " +
      "You may return the output in any order.\n\n" +
      "An anagram is a string that contains the exact same characters as another " +
      "string, but the order of the characters can be different.",
    examples: [
      {
        input: 'strs = ["act","pots","tops","cat","stop","hat"]',
        output: '[["hat"],["act","cat"],["pots","tops","stop"]]',
      },
      { input: 'strs = ["x"]', output: '[["x"]]' },
      { input: 'strs = [""]', output: '[[""]]' },
    ],
    constraints: [
      "1 <= length strs <= 1000",
      "0 <= length (strs !! i) <= 100",
      "strs[i] consists of lowercase English letters.",
    ],
    starterCode:
      "-- Group anagrams together. The order of groups and the order within a\n" +
      "-- group do not matter.\n" +
      "groupAnagrams :: [String] -> [[String]]\n" +
      "groupAnagrams strs =\n" +
      "    -- your code here\n" +
      "    []\n",
    // Neither the order of groups nor the order within a group matters, so sort
    // each group and then sort the list of groups before comparing.
    canon: "sort . map sort",
    tests: [
      {
        name: "Example 1",
        call: 'groupAnagrams ["act","pots","tops","cat","stop","hat"]',
        expected: '[["act","cat"],["hat"],["pots","stop","tops"]]',
      },
      { name: "Single string", call: 'groupAnagrams ["x"]', expected: '[["x"]]' },
      { name: "Empty string", call: 'groupAnagrams [""]', expected: '[[""]]' },
      {
        name: "No anagrams",
        call: 'groupAnagrams ["abc","def","ghi"]',
        expected: '[["abc"],["def"],["ghi"]]',
      },
      {
        name: "All anagrams",
        call: 'groupAnagrams ["abc","bca","cab"]',
        expected: '[["abc","bca","cab"]]',
      },
    ],
  },

  {
    id: "longest-consecutive-sequence",
    title: "Longest Consecutive Sequence",
    difficulty: "Medium",
    category: "Arrays & Hashing",
    functionName: "longestConsecutive",
    statement:
      "Given an array of integers `nums`, return the length of the longest consecutive " +
      "sequence of elements that can be formed.\n\n" +
      "A consecutive sequence is a sequence of elements in which each element is exactly " +
      "`1` greater than the previous element. The elements do not have to be consecutive " +
      "in the original array. You must write an algorithm that runs in O(n) time.",
    examples: [
      { input: "nums = [2,20,4,10,3,4,5]", output: "4" },
      { input: "nums = [0,3,2,5,4,6,1,1]", output: "7" },
    ],
    constraints: ["0 <= length nums <= 100000", "-10^9 <= nums[i] <= 10^9"],
    starterCode:
      "longestConsecutive :: [Int] -> Int\n" +
      "longestConsecutive nums =\n" +
      "    -- your code here\n" +
      "    0\n",
    canon: "id",
    tests: [
      { name: "Example 1", call: "longestConsecutive [2,20,4,10,3,4,5]", expected: "4" },
      { name: "Example 2", call: "longestConsecutive [0,3,2,5,4,6,1,1]", expected: "7" },
      { name: "Empty array", call: "longestConsecutive []", expected: "0" },
      { name: "Single element", call: "longestConsecutive [42]", expected: "1" },
      { name: "With duplicates", call: "longestConsecutive [100,4,200,1,3,2]", expected: "4" },
      { name: "Negatives", call: "longestConsecutive [-3,-2,-1,0,5]", expected: "4" },
    ],
  },

  {
    id: "valid-palindrome",
    title: "Valid Palindrome",
    difficulty: "Easy",
    category: "Two Pointers",
    functionName: "isPalindrome",
    statement:
      "Given a string `s`, return `True` if it is a palindrome, otherwise return `False`.\n\n" +
      "A palindrome is a string that reads the same forward and backward. It is case-" +
      "insensitive and ignores all non-alphanumeric characters.",
    examples: [
      { input: 's = "Was it a car or a cat I saw?"', output: "True" },
      { input: 's = "tab a cat"', output: "False" },
    ],
    constraints: [
      "1 <= length s <= 1000",
      "s consists only of printable ASCII characters.",
    ],
    starterCode:
      "-- Consider only alphanumeric characters and ignore case.\n" +
      "-- (isAlphaNum and toLower from Data.Char are available.)\n" +
      "isPalindrome :: String -> Bool\n" +
      "isPalindrome s =\n" +
      "    -- your code here\n" +
      "    False\n",
    canon: "id",
    tests: [
      { name: "Example 1", call: 'isPalindrome "Was it a car or a cat I saw?"', expected: "True" },
      { name: "Example 2", call: 'isPalindrome "tab a cat"', expected: "False" },
      { name: "Classic", call: 'isPalindrome "A man, a plan, a canal: Panama"', expected: "True" },
      { name: "Only punctuation", call: 'isPalindrome ".,"', expected: "True" },
      { name: "Alphanumeric mix", call: 'isPalindrome "0P"', expected: "False" },
      { name: "Single letter", call: 'isPalindrome "z"', expected: "True" },
    ],
  },

  {
    id: "two-sum-ii",
    title: "Two Integer Sum II",
    difficulty: "Medium",
    category: "Two Pointers",
    functionName: "twoSumII",
    statement:
      "Given an array of integers `numbers` that is sorted in non-decreasing order, " +
      "return the 1-indexed positions `[i, j]` of two numbers such that they add up to " +
      "`target`, where `i < j`.\n\n" +
      "There is exactly one solution. You may not use the same element twice.",
    examples: [
      { input: "numbers = [1,2,3,4], target = 3", output: "[1,2]" },
      { input: "numbers = [2,7,11,15], target = 9", output: "[1,2]" },
    ],
    constraints: [
      "2 <= length numbers <= 1000",
      "-1000 <= numbers[i] <= 1000",
      "numbers is sorted in non-decreasing order.",
    ],
    starterCode:
      "-- Return the 1-based positions [i, j] (i < j) whose values sum to target.\n" +
      "twoSumII :: [Int] -> Int -> [Int]\n" +
      "twoSumII numbers target =\n" +
      "    -- your code here\n" +
      "    []\n",
    canon: "id",
    tests: [
      { name: "Example 1", call: "twoSumII [1,2,3,4] 3", expected: "[1,2]" },
      { name: "Example 2", call: "twoSumII [2,7,11,15] 9", expected: "[1,2]" },
      { name: "Ends of array", call: "twoSumII [5,25,75] 100", expected: "[2,3]" },
      { name: "Negatives", call: "twoSumII [-5,-3,0,2,8] (-3)", expected: "[1,4]" },
      { name: "Minimal input", call: "twoSumII [1,2] 3", expected: "[1,2]" },
    ],
  },

  {
    id: "three-sum",
    title: "3Sum",
    difficulty: "Medium",
    category: "Two Pointers",
    functionName: "threeSum",
    statement:
      "Given an integer array `nums`, return all the triples `[nums[i], nums[j], nums[k]]` " +
      "such that `i`, `j`, `k` are distinct indices and `nums[i] + nums[j] + nums[k] == 0`.\n\n" +
      "The solution set must not contain duplicate triples. You may return the output " +
      "in any order.",
    examples: [
      { input: "nums = [-1,0,1,2,-1,-4]", output: "[[-1,-1,2],[-1,0,1]]" },
      { input: "nums = [0,1,1]", output: "[]" },
    ],
    constraints: ["3 <= length nums <= 1000", "-100000 <= nums[i] <= 100000"],
    starterCode:
      "-- Return every unique triple that sums to zero, in any order.\n" +
      "threeSum :: [Int] -> [[Int]]\n" +
      "threeSum nums =\n" +
      "    -- your code here\n" +
      "    []\n",
    // Order of triples and order within each triple do not matter.
    canon: "sort . map sort",
    tests: [
      { name: "Example 1", call: "threeSum [-1,0,1,2,-1,-4]", expected: "[[-1,-1,2],[-1,0,1]]" },
      { name: "No triple", call: "threeSum [0,1,1]", expected: "[]" },
      { name: "All zeros", call: "threeSum [0,0,0]", expected: "[[0,0,0]]" },
      { name: "Positives only", call: "threeSum [1,2,3]", expected: "[]" },
      { name: "Multiple triples", call: "threeSum [-2,0,1,1,2]", expected: "[[-2,0,2],[-2,1,1]]" },
    ],
  },

  {
    id: "max-water-container",
    title: "Max Water Container",
    difficulty: "Medium",
    category: "Two Pointers",
    functionName: "maxArea",
    statement:
      "You are given an integer array `heights` where `heights[i]` represents the height " +
      "of the `i`-th bar.\n\n" +
      "You may choose any two bars to form a container. Return the maximum amount of water " +
      "the container can store, i.e. the largest area `min(h_i, h_j) * (j - i)`.",
    examples: [
      { input: "heights = [1,7,2,5,4,7,3,6]", output: "36" },
      { input: "heights = [2,2,2]", output: "4" },
    ],
    constraints: ["2 <= length heights <= 1000", "0 <= heights[i] <= 1000"],
    starterCode:
      "maxArea :: [Int] -> Int\n" +
      "maxArea heights =\n" +
      "    -- your code here\n" +
      "    0\n",
    canon: "id",
    tests: [
      { name: "Example 1", call: "maxArea [1,7,2,5,4,7,3,6]", expected: "36" },
      { name: "Flat bars", call: "maxArea [2,2,2]", expected: "4" },
      { name: "Classic", call: "maxArea [1,8,6,2,5,4,8,3,7]", expected: "49" },
      { name: "Two bars", call: "maxArea [1,1]", expected: "1" },
      { name: "Increasing", call: "maxArea [1,2,3,4,5]", expected: "6" },
    ],
  },

  {
    id: "best-time-to-buy-sell-stock",
    title: "Buy and Sell Crypto",
    difficulty: "Easy",
    category: "Sliding Window",
    functionName: "maxProfit",
    statement:
      "You are given an array `prices` where `prices[i]` is the price of a coin on day `i`.\n\n" +
      "You may buy on one day and sell on a later day. Return the maximum profit you can " +
      "achieve. If no profit is possible, return `0`.",
    examples: [
      { input: "prices = [10,1,5,6,7,1]", output: "6" },
      { input: "prices = [10,8,7,5,2]", output: "0" },
    ],
    constraints: ["1 <= length prices <= 100000", "0 <= prices[i] <= 10000"],
    starterCode:
      "maxProfit :: [Int] -> Int\n" +
      "maxProfit prices =\n" +
      "    -- your code here\n" +
      "    0\n",
    canon: "id",
    tests: [
      { name: "Example 1", call: "maxProfit [10,1,5,6,7,1]", expected: "6" },
      { name: "Only losses", call: "maxProfit [10,8,7,5,2]", expected: "0" },
      { name: "Classic", call: "maxProfit [7,1,5,3,6,4]", expected: "5" },
      { name: "Single day", call: "maxProfit [5]", expected: "0" },
      { name: "Monotonic rise", call: "maxProfit [1,2,3,4,5]", expected: "4" },
    ],
  },

  {
    id: "longest-substring-without-repeating",
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    category: "Sliding Window",
    functionName: "lengthOfLongestSubstring",
    statement:
      "Given a string `s`, find the length of the longest substring without duplicate " +
      "characters.\n\n" +
      "A substring is a contiguous sequence of characters within the string.",
    examples: [
      { input: 's = "zxyzxyz"', output: "3" },
      { input: 's = "xxxx"', output: "1" },
    ],
    constraints: [
      "0 <= length s <= 50000",
      "s consists of printable ASCII characters.",
    ],
    starterCode:
      "lengthOfLongestSubstring :: String -> Int\n" +
      "lengthOfLongestSubstring s =\n" +
      "    -- your code here\n" +
      "    0\n",
    canon: "id",
    tests: [
      { name: "Example 1", call: 'lengthOfLongestSubstring "zxyzxyz"', expected: "3" },
      { name: "All same", call: 'lengthOfLongestSubstring "xxxx"', expected: "1" },
      { name: "Classic", call: 'lengthOfLongestSubstring "abcabcbb"', expected: "3" },
      { name: "Empty string", call: 'lengthOfLongestSubstring ""', expected: "0" },
      { name: "Tricky repeat", call: 'lengthOfLongestSubstring "pwwkew"', expected: "3" },
      { name: "Spaces", call: 'lengthOfLongestSubstring "a b c"', expected: "3" },
    ],
  },

  {
    id: "valid-parentheses",
    title: "Valid Parentheses",
    difficulty: "Easy",
    category: "Stack",
    functionName: "isValidParen",
    statement:
      "Given a string `s` containing just the characters `()`, `[]`, and `{}`, return " +
      "`True` if the string is a valid bracket sequence, otherwise return `False`.\n\n" +
      "A sequence is valid if every open bracket is closed by the same type of bracket, " +
      "and brackets are closed in the correct order.",
    examples: [
      { input: 's = "[]"', output: "True" },
      { input: 's = "([{}])"', output: "True" },
      { input: 's = "[(])"', output: "False" },
    ],
    constraints: ["1 <= length s <= 1000", "s consists only of the characters ()[]{}."],
    starterCode:
      "isValidParen :: String -> Bool\n" +
      "isValidParen s =\n" +
      "    -- your code here\n" +
      "    False\n",
    canon: "id",
    tests: [
      { name: "Simple pair", call: 'isValidParen "[]"', expected: "True" },
      { name: "Nested", call: 'isValidParen "([{}])"', expected: "True" },
      { name: "Interleaved", call: 'isValidParen "[(])"', expected: "False" },
      { name: "All types", call: 'isValidParen "()[]{}"', expected: "True" },
      { name: "Unclosed", call: 'isValidParen "("', expected: "False" },
      { name: "Wrong close", call: 'isValidParen "(]"', expected: "False" },
      { name: "Empty", call: 'isValidParen ""', expected: "True" },
    ],
  },

  {
    id: "binary-search",
    title: "Binary Search",
    difficulty: "Easy",
    category: "Binary Search",
    functionName: "binarySearch",
    statement:
      "You are given an array of distinct integers `nums`, sorted in ascending order, and " +
      "an integer `target`.\n\n" +
      "Return the index of `target` within `nums`, or `-1` if it is not present. Your " +
      "solution must run in O(log n) time.",
    examples: [
      { input: "nums = [-1,0,2,4,6,8], target = 4", output: "3" },
      { input: "nums = [-1,0,2,4,6,8], target = 3", output: "-1" },
    ],
    constraints: [
      "1 <= length nums <= 10000",
      "-10000 <= nums[i], target <= 10000",
      "nums is sorted in ascending order with distinct values.",
    ],
    starterCode:
      "-- Return the 0-based index of target, or -1 if it is not present.\n" +
      "binarySearch :: [Int] -> Int -> Int\n" +
      "binarySearch nums target =\n" +
      "    -- your code here\n" +
      "    (-1)\n",
    canon: "id",
    tests: [
      { name: "Found", call: "binarySearch [-1,0,2,4,6,8] 4", expected: "3" },
      { name: "Not found", call: "binarySearch [-1,0,2,4,6,8] 3", expected: "-1" },
      { name: "First element", call: "binarySearch [1,2,3,4,5] 1", expected: "0" },
      { name: "Last element", call: "binarySearch [1,2,3,4,5] 5", expected: "4" },
      { name: "Single hit", call: "binarySearch [5] 5", expected: "0" },
      { name: "Single miss", call: "binarySearch [5] (-5)", expected: "-1" },
    ],
  },
];

module.exports = { problems };
