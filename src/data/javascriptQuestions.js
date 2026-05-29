/** JavaScript interview questions */
export default [
  {
    "id": "javascript-1",
    "category": "JavaScript",
    "difficulty": "Easy",
    "question": "What is a closure?",
    "answer": "A function retaining access to variables from its lexical scope even after the outer function returns."
  },
  {
    "id": "javascript-2",
    "category": "JavaScript",
    "difficulty": "Easy",
    "question": "var vs let vs const?",
    "answer": "var is function-scoped and hoisted; let and const are block-scoped; const cannot be reassigned."
  },
  {
    "id": "javascript-3",
    "category": "JavaScript",
    "difficulty": "Easy",
    "question": "Hoisting?",
    "answer": "Declarations are moved to the top of their scope during compilation; let and const stay in temporal dead zone until initialized."
  },
  {
    "id": "javascript-4",
    "category": "JavaScript",
    "difficulty": "Easy",
    "question": "== vs ===?",
    "answer": "== performs coercion before comparison; === checks value and type without coercion."
  },
  {
    "id": "javascript-5",
    "category": "JavaScript",
    "difficulty": "Easy",
    "question": "Truthy and falsy values?",
    "answer": "Falsy includes 0, empty string, null, undefined, NaN, and false; everything else is truthy."
  },
  {
    "id": "javascript-6",
    "category": "JavaScript",
    "difficulty": "Easy",
    "question": "Event loop?",
    "answer": "Call stack runs sync code; microtasks (promises) run before macrotasks (setTimeout) between renders or I/O."
  },
  {
    "id": "javascript-7",
    "category": "JavaScript",
    "difficulty": "Easy",
    "question": "Promises?",
    "answer": "Represent eventual completion with then/catch/finally chaining asynchronous results."
  },
  {
    "id": "javascript-8",
    "category": "JavaScript",
    "difficulty": "Easy",
    "question": "async/await?",
    "answer": "Syntactic sugar over promises enabling sequential-looking async code in try/catch blocks."
  },
  {
    "id": "javascript-9",
    "category": "JavaScript",
    "difficulty": "Easy",
    "question": "this binding rules?",
    "answer": "Default binding, implicit object call, explicit call/apply/bind, and new binding for constructors."
  },
  {
    "id": "javascript-10",
    "category": "JavaScript",
    "difficulty": "Medium",
    "question": "call apply bind?",
    "answer": "call and apply invoke immediately with different argument lists; bind returns a function with fixed this."
  },
  {
    "id": "javascript-11",
    "category": "JavaScript",
    "difficulty": "Medium",
    "question": "Prototype chain?",
    "answer": "Objects delegate property lookups to their prototype until null, enabling inheritance."
  },
  {
    "id": "javascript-12",
    "category": "JavaScript",
    "difficulty": "Medium",
    "question": "Class syntax?",
    "answer": "Syntactic sugar over constructor functions and prototypes with extends and super keywords."
  },
  {
    "id": "javascript-13",
    "category": "JavaScript",
    "difficulty": "Medium",
    "question": "Map vs Object?",
    "answer": "Map allows any keys, maintains insertion order, and exposes size; objects are better for records."
  },
  {
    "id": "javascript-14",
    "category": "JavaScript",
    "difficulty": "Medium",
    "question": "Set use cases?",
    "answer": "Store unique values and perform fast membership checks."
  },
  {
    "id": "javascript-15",
    "category": "JavaScript",
    "difficulty": "Medium",
    "question": "Destructuring?",
    "answer": "Extract properties or array elements into variables concisely with defaults."
  },
  {
    "id": "javascript-16",
    "category": "JavaScript",
    "difficulty": "Medium",
    "question": "Spread operator?",
    "answer": "Expands iterables into arrays or object copies for immutable updates."
  },
  {
    "id": "javascript-17",
    "category": "JavaScript",
    "difficulty": "Medium",
    "question": "Rest parameters?",
    "answer": "Collect remaining arguments into an array for variadic functions."
  },
  {
    "id": "javascript-18",
    "category": "JavaScript",
    "difficulty": "Medium",
    "question": "Array map filter reduce?",
    "answer": "map transforms elements, filter selects, reduce accumulates to a single value."
  },
  {
    "id": "javascript-19",
    "category": "JavaScript",
    "difficulty": "Medium",
    "question": "Optional chaining?",
    "answer": "Safely access nested properties when intermediates may be nullish."
  },
  {
    "id": "javascript-20",
    "category": "JavaScript",
    "difficulty": "Medium",
    "question": "Nullish coalescing?",
    "answer": "?? returns right side only when left is null or undefined, not other falsy values."
  },
  {
    "id": "javascript-21",
    "category": "JavaScript",
    "difficulty": "Medium",
    "question": "Modules import export?",
    "answer": "ES modules are static, enabling tree shaking; default and named exports organize APIs."
  },
  {
    "id": "javascript-22",
    "category": "JavaScript",
    "difficulty": "Medium",
    "question": "CommonJS vs ESM?",
    "answer": "require/module.exports are dynamic CommonJS; import/export are static ES modules."
  },
  {
    "id": "javascript-23",
    "category": "JavaScript",
    "difficulty": "Medium",
    "question": "fetch API?",
    "answer": "Promise-based HTTP client returning Response objects; check res.ok and parse json separately."
  },
  {
    "id": "javascript-24",
    "category": "JavaScript",
    "difficulty": "Medium",
    "question": "CORS in browsers?",
    "answer": "Cross-origin requests need server Access-Control-Allow-Origin headers unless same origin."
  },
  {
    "id": "javascript-25",
    "category": "JavaScript",
    "difficulty": "Hard",
    "question": "localStorage vs sessionStorage?",
    "answer": "Both key-value web storage; local persists, session clears per tab session."
  },
  {
    "id": "javascript-26",
    "category": "JavaScript",
    "difficulty": "Hard",
    "question": "Debouncing vs throttling?",
    "answer": "Debounce runs after pause in events; throttle limits execution rate for scroll or resize."
  },
  {
    "id": "javascript-27",
    "category": "JavaScript",
    "difficulty": "Hard",
    "question": "WeakMap use?",
    "answer": "Keys must be objects and are weakly held, useful for private metadata without leaking memory."
  },
  {
    "id": "javascript-28",
    "category": "JavaScript",
    "difficulty": "Hard",
    "question": "Error handling patterns?",
    "answer": "Use try/catch with async/await, centralized error boundaries on UI, and typed error objects."
  },
  {
    "id": "javascript-29",
    "category": "JavaScript",
    "difficulty": "Hard",
    "question": "JSON.parse pitfalls?",
    "answer": "Invalid JSON throws; always validate schema; JSON does not support comments or trailing commas."
  },
  {
    "id": "javascript-30",
    "category": "JavaScript",
    "difficulty": "Hard",
    "question": "BigInt?",
    "answer": "Represents integers larger than Number.MAX_SAFE_INTEGER with n suffix literals."
  }
];
