const leetcodeMetadata = {
  3: [
    "Longest Substring Without Repeating Characters",
    "Medium",
    "longest-substring-without-repeating-characters",
    ["Sliding Window", "Hash Table"],
  ],
  4: [
    "Median of Two Sorted Arrays",
    "Hard",
    "median-of-two-sorted-arrays",
    ["Binary Search", "Divide and Conquer"],
  ],
  15: ["3Sum", "Medium", "3sum", ["Two Pointers", "Sorting"]],
  16: ["3Sum Closest", "Medium", "3sum-closest", ["Two Pointers", "Sorting"]],
  18: ["4Sum", "Medium", "4sum", ["Two Pointers", "Sorting"]],
  33: [
    "Search in Rotated Sorted Array",
    "Medium",
    "search-in-rotated-sorted-array",
    ["Binary Search", "Array"],
  ],
  34: [
    "Find First and Last Position of Element in Sorted Array",
    "Medium",
    "find-first-and-last-position-of-element-in-sorted-array",
    ["Binary Search", "Array"],
  ],
  50: ["Pow(x, n)", "Medium", "powx-n", ["Math", "Recursion"]],
  51: ["N-Queens", "Hard", "n-queens", ["Backtracking", "Matrix"]],
  53: [
    "Maximum Subarray",
    "Medium",
    "maximum-subarray",
    ["Dynamic Programming", "Kadane's Algorithm"],
  ],
  70: ["Climbing Stairs", "Easy", "climbing-stairs", ["Dynamic Programming", "Memoization"]],
  74: ["Search a 2D Matrix", "Medium", "search-a-2d-matrix", ["Binary Search", "Matrix"]],
  78: ["Subsets", "Medium", "subsets", ["Backtracking", "Bit Manipulation"]],
  98: [
    "Validate Binary Search Tree",
    "Medium",
    "validate-binary-search-tree",
    ["Binary Tree", "Depth-First Search"],
  ],
  110: [
    "Balanced Binary Tree",
    "Easy",
    "balanced-binary-tree",
    ["Binary Tree", "Depth-First Search"],
  ],
  153: [
    "Find Minimum in Rotated Sorted Array",
    "Medium",
    "find-minimum-in-rotated-sorted-array",
    ["Binary Search", "Array"],
  ],
  207: ["Course Schedule", "Medium", "course-schedule", ["Graph", "Topological Sort"]],
  210: ["Course Schedule II", "Medium", "course-schedule-ii", ["Graph", "Topological Sort"]],
  215: [
    "Kth Largest Element in an Array",
    "Medium",
    "kth-largest-element-in-an-array",
    ["Heap", "Quickselect"],
  ],
  239: [
    "Sliding Window Maximum",
    "Hard",
    "sliding-window-maximum",
    ["Monotonic Queue", "Sliding Window"],
  ],
  319: ["Bulb Switcher", "Medium", "bulb-switcher", ["Math", "Number Theory"]],
  438: [
    "Find All Anagrams in a String",
    "Medium",
    "find-all-anagrams-in-a-string",
    ["Sliding Window", "Hash Table"],
  ],
  547: ["Number of Provinces", "Medium", "number-of-provinces", ["Graph", "Depth-First Search"]],
  560: ["Subarray Sum Equals K", "Medium", "subarray-sum-equals-k", ["Prefix Sum", "Hash Table"]],
  622: ["Design Circular Queue", "Medium", "design-circular-queue", ["Design", "Queue"]],
  630: ["Course Schedule III", "Hard", "course-schedule-iii", ["Greedy", "Heap"]],
  643: [
    "Maximum Average Subarray I",
    "Easy",
    "maximum-average-subarray-i",
    ["Sliding Window", "Array"],
  ],
  680: ["Valid Palindrome II", "Easy", "valid-palindrome-ii", ["Two Pointers", "String"]],
  802: [
    "Find Eventual Safe States",
    "Medium",
    "find-eventual-safe-states",
    ["Graph", "Topological Sort"],
  ],
  1009: [
    "Complement of Base 10 Integer",
    "Easy",
    "complement-of-base-10-integer",
    ["Bit Manipulation", "Math"],
  ],
  1047: [
    "Remove All Adjacent Duplicates In String",
    "Easy",
    "remove-all-adjacent-duplicates-in-string",
    ["Stack", "String"],
  ],
  1385: [
    "Find the Distance Value Between Two Arrays",
    "Easy",
    "find-the-distance-value-between-two-arrays",
    ["Array", "Binary Search"],
  ],
  1523: [
    "Count Odd Numbers in an Interval Range",
    "Easy",
    "count-odd-numbers-in-an-interval-range",
    ["Math"],
  ],
  1524: [
    "Number of Sub-arrays With Odd Sum",
    "Medium",
    "number-of-sub-arrays-with-odd-sum",
    ["Prefix Sum", "Dynamic Programming"],
  ],
  1636: [
    "Sort Array by Increasing Frequency",
    "Easy",
    "sort-array-by-increasing-frequency",
    ["Sorting", "Hash Table"],
  ],
  1760: [
    "Minimum Limit of Balls in a Bag",
    "Medium",
    "minimum-limit-of-balls-in-a-bag",
    ["Binary Search", "Greedy"],
  ],
  1980: [
    "Find Unique Binary String",
    "Medium",
    "find-unique-binary-string",
    ["Backtracking", "String"],
  ],
  1984: [
    "Minimum Difference Between Highest and Lowest of K Scores",
    "Easy",
    "minimum-difference-between-highest-and-lowest-of-k-scores",
    ["Sorting", "Sliding Window"],
  ],
  2243: [
    "Calculate Digit Sum of a String",
    "Easy",
    "calculate-digit-sum-of-a-string",
    ["String", "Simulation"],
  ],
  2906: [
    "Construct Product Matrix",
    "Medium",
    "construct-product-matrix",
    ["Prefix Product", "Matrix"],
  ],
  2939: ["Maximum Xor Product", "Medium", "maximum-xor-product", ["Bit Manipulation", "Greedy"]],
  3120: [
    "Count the Number of Special Characters I",
    "Easy",
    "count-the-number-of-special-characters-i",
    ["Hash Set", "String"],
  ],
  kSortedArr: ["K-Sorted Array", "Practice", "k-sorted-array", ["Heap", "Array"]],
  kthSmallest: ["Kth Smallest Element", "Practice", "kth-smallest-element", ["Heap", "Sorting"]],
};

const humanize = (value) =>
  value
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export function getLeetcodeProblemMetadata(fileName) {
  const key = fileName.replace(/\.cpp$/i, "");
  const [title, difficulty, slug, topics] = leetcodeMetadata[key] || [
    humanize(key),
    "Practice",
    slugify(key),
    ["Algorithms", "C++"],
  ];
  const number = /^\d+$/.test(key) ? key : null;

  return {
    key,
    number,
    title,
    difficulty,
    slug,
    topics,
    file: fileName,
    seoSlug: number ? `${number}-${slug}` : slug,
    summary: `${title} is solved here with a complete, readable C++ implementation. The solution focuses on ${topics.join(" and ")} and includes copy-ready source code for study and revision.`,
  };
}

export { leetcodeMetadata };
