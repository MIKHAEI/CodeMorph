export const SNIPPETS = {
  fibonacci: {
    label: 'Fibonacci',
    lang: 'JavaScript',
    code: `function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(8)); // 21`
  },
  bubbleSort: {
    label: 'Bubble Sort',
    lang: 'JavaScript',
    code: `function bubbleSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}`
  },
  stack: {
    label: 'Stack Class',
    lang: 'JavaScript',
    code: `class Stack {
  constructor() {
    this.items = [];
  }

  push(element) {
    this.items.push(element);
  }

  pop() {
    if (this.isEmpty()) return "Underflow";
    return this.items.pop();
  }

  peek() {
    return this.items[this.items.length - 1];
  }

  isEmpty() {
    return this.items.length === 0;
  }
}`
  },
  fetchApi: {
    label: 'Fetch API',
    lang: 'JavaScript',
    code: `async function getData(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(\`HTTP error: \${response.status}\`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Request failed:", error);
    throw error;
  }
}`
  },
  factorial: {
    label: 'Recursion',
    lang: 'Python',
    code: `def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)

result = factorial(5)
print(f"5! = {result}")  # 5! = 120`
  },
  binarySearch: {
    label: 'Binary Search',
    lang: 'Python',
    code: `def binary_search(arr, target):
    left, right = 0, len(arr) - 1

    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return -1`
  }
}

export const LANGUAGES = ['JavaScript', 'Python', 'Java', 'C++', 'TypeScript', 'Go', 'Rust', 'C']

export const MODES = [
  { id: 'story',     label: 'Story',     desc: 'Narrated as a vivid tale' },
  { id: 'simple',    label: 'Simple',    desc: 'For complete beginners' },
  { id: 'technical', label: 'Technical', desc: 'Deep technical breakdown' }
]
