/** React interview questions */
export default [
  {
    "id": "react-1",
    "category": "React",
    "difficulty": "Easy",
    "question": "What is React?",
    "answer": "React is a library for building user interfaces with reusable components, declarative rendering, and a virtual DOM for efficient updates."
  },
  {
    "id": "react-2",
    "category": "React",
    "difficulty": "Easy",
    "question": "What is JSX?",
    "answer": "JSX lets you write markup inside JavaScript; it compiles to React.createElement and must follow one-parent and camelCase attribute rules."
  },
  {
    "id": "react-3",
    "category": "React",
    "difficulty": "Easy",
    "question": "What is the virtual DOM?",
    "answer": "An in-memory UI tree React diffs against the previous render to apply minimal DOM mutations."
  },
  {
    "id": "react-4",
    "category": "React",
    "difficulty": "Easy",
    "question": "Functional vs class components?",
    "answer": "Classes use state and lifecycles; functions use hooks. Modern codebases prefer functions for clarity and reuse."
  },
  {
    "id": "react-5",
    "category": "React",
    "difficulty": "Easy",
    "question": "What are props?",
    "answer": "Read-only inputs from parent to child that configure rendering without mutating them in the child."
  },
  {
    "id": "react-6",
    "category": "React",
    "difficulty": "Easy",
    "question": "What is state?",
    "answer": "Data owned by a component that triggers re-renders when updated via setState or useState."
  },
  {
    "id": "react-7",
    "category": "React",
    "difficulty": "Easy",
    "question": "Controlled inputs?",
    "answer": "Inputs whose value is bound to React state and updated through onChange handlers."
  },
  {
    "id": "react-8",
    "category": "React",
    "difficulty": "Easy",
    "question": "useEffect purpose?",
    "answer": "Runs side effects after paint such as fetching data, subscriptions, or syncing external systems, with dependency control."
  },
  {
    "id": "react-9",
    "category": "React",
    "difficulty": "Easy",
    "question": "useState basics?",
    "answer": "Returns state and a setter; updates are asynchronous and may be batched; functional updates read prior state safely."
  },
  {
    "id": "react-10",
    "category": "React",
    "difficulty": "Easy",
    "question": "useMemo vs useCallback?",
    "answer": "useMemo caches computed values; useCallback caches function identity to stabilize props for memoized children."
  },
  {
    "id": "react-11",
    "category": "React",
    "difficulty": "Easy",
    "question": "useRef use cases?",
    "answer": "Hold DOM references or mutable values that persist across renders without causing re-renders."
  },
  {
    "id": "react-12",
    "category": "React",
    "difficulty": "Easy",
    "question": "React.memo?",
    "answer": "Memoizes a component to skip render when props are shallowly equal."
  },
  {
    "id": "react-13",
    "category": "React",
    "difficulty": "Easy",
    "question": "Keys in lists?",
    "answer": "Stable keys help reconciliation identify moved, added, or removed items; avoid unstable index keys when order changes."
  },
  {
    "id": "react-14",
    "category": "React",
    "difficulty": "Easy",
    "question": "Lifting state up?",
    "answer": "Move shared state to the nearest common ancestor and pass data and callbacks down."
  },
  {
    "id": "react-15",
    "category": "React",
    "difficulty": "Easy",
    "question": "Prop drilling problem?",
    "answer": "Deep prop passing for distant children; solve with context, composition, or dedicated state libraries."
  },
  {
    "id": "react-16",
    "category": "React",
    "difficulty": "Medium",
    "question": "Context API?",
    "answer": "Provides values to a subtree; useContext reads them; split contexts to limit re-renders."
  },
  {
    "id": "react-17",
    "category": "React",
    "difficulty": "Medium",
    "question": "When use Redux?",
    "answer": "When many components need complex shared state, time-travel debugging, or middleware for async flows beyond simple context."
  },
  {
    "id": "react-18",
    "category": "React",
    "difficulty": "Medium",
    "question": "Reconciliation?",
    "answer": "Algorithm comparing element trees to update or remount components based on type and keys."
  },
  {
    "id": "react-19",
    "category": "React",
    "difficulty": "Medium",
    "question": "Fragments?",
    "answer": "Group children without extra DOM nodes using <Fragment> or <> syntax."
  },
  {
    "id": "react-20",
    "category": "React",
    "difficulty": "Medium",
    "question": "Error boundaries?",
    "answer": "Catch rendering errors in children via class lifecycle methods; they do not catch event or async errors."
  },
  {
    "id": "react-21",
    "category": "React",
    "difficulty": "Medium",
    "question": "StrictMode?",
    "answer": "Highlights unsafe lifecycles and double-invokes some effects in development to surface side-effect bugs."
  },
  {
    "id": "react-22",
    "category": "React",
    "difficulty": "Medium",
    "question": "Hydration?",
    "answer": "Client attaches listeners to server HTML; markup mismatch causes hydration errors."
  },
  {
    "id": "react-23",
    "category": "React",
    "difficulty": "Medium",
    "question": "SSR vs CSR?",
    "answer": "SSR sends HTML from server for faster first paint; CSR renders after JS downloads in the browser."
  },
  {
    "id": "react-24",
    "category": "React",
    "difficulty": "Medium",
    "question": "React Router role?",
    "answer": "Maps URLs to components and provides navigation APIs and nested route layouts."
  },
  {
    "id": "react-25",
    "category": "React",
    "difficulty": "Medium",
    "question": "Link vs useNavigate?",
    "answer": "Link is declarative anchor navigation; useNavigate imperatively redirects after actions."
  },
  {
    "id": "react-26",
    "category": "React",
    "difficulty": "Medium",
    "question": "Protected routes?",
    "answer": "Guard routes based on auth state and redirect unauthenticated users while preserving intent."
  },
  {
    "id": "react-27",
    "category": "React",
    "difficulty": "Medium",
    "question": "Handling forms?",
    "answer": "preventDefault on submit, validate state, show field errors; libraries reduce boilerplate."
  },
  {
    "id": "react-28",
    "category": "React",
    "difficulty": "Medium",
    "question": "Synthetic events?",
    "answer": "Cross-browser wrapper around native events with consistent properties and bubbling behavior."
  },
  {
    "id": "react-29",
    "category": "React",
    "difficulty": "Medium",
    "question": "Why avoid inline objects in props?",
    "answer": "New object identities each render break memoization and cause needless child updates."
  },
  {
    "id": "react-30",
    "category": "React",
    "difficulty": "Medium",
    "question": "Code splitting?",
    "answer": "Dynamic import with React.lazy and Suspense loads routes on demand to shrink initial bundles."
  },
  {
    "id": "react-31",
    "category": "React",
    "difficulty": "Medium",
    "question": "Suspense?",
    "answer": "Displays fallback UI while waiting for lazy components or async dependencies."
  },
  {
    "id": "react-32",
    "category": "React",
    "difficulty": "Medium",
    "question": "Portals?",
    "answer": "Render subtrees into another DOM node, common for modals and tooltips."
  },
  {
    "id": "react-33",
    "category": "React",
    "difficulty": "Medium",
    "question": "forwardRef?",
    "answer": "Forwards refs to child DOM or components for focus and integration with libraries."
  },
  {
    "id": "react-34",
    "category": "React",
    "difficulty": "Medium",
    "question": "Custom hooks rules?",
    "answer": "Must start with use and only be called at the top level of React functions."
  },
  {
    "id": "react-35",
    "category": "React",
    "difficulty": "Medium",
    "question": "useReducer?",
    "answer": "Manages complex state transitions with a reducer similar to Redux patterns."
  },
  {
    "id": "react-36",
    "category": "React",
    "difficulty": "Medium",
    "question": "useLayoutEffect?",
    "answer": "Runs synchronously after DOM updates before browser paint for layout measurements."
  },
  {
    "id": "react-37",
    "category": "React",
    "difficulty": "Medium",
    "question": "List performance tips?",
    "answer": "Virtualize long lists, memoize row components, and use stable keys and handlers."
  },
  {
    "id": "react-38",
    "category": "React",
    "difficulty": "Medium",
    "question": "Concurrent rendering?",
    "answer": "React 18 can interrupt low-priority updates to keep input responsive."
  },
  {
    "id": "react-39",
    "category": "React",
    "difficulty": "Medium",
    "question": "useTransition?",
    "answer": "Marks updates as non-urgent transitions to avoid blocking urgent UI like typing."
  },
  {
    "id": "react-40",
    "category": "React",
    "difficulty": "Medium",
    "question": "useId?",
    "answer": "Generates stable IDs for accessibility attributes that match between server and client."
  },
  {
    "id": "react-41",
    "category": "React",
    "difficulty": "Hard",
    "question": "Testing Library approach?",
    "answer": "Query by roles and labels users see; avoid testing implementation details."
  },
  {
    "id": "react-42",
    "category": "React",
    "difficulty": "Hard",
    "question": "Mocking network in tests?",
    "answer": "Use MSW or jest mocks with await findBy for async UI updates."
  },
  {
    "id": "react-43",
    "category": "React",
    "difficulty": "Hard",
    "question": "dangerouslySetInnerHTML?",
    "answer": "Injects HTML strings; only safe with sanitized content to prevent XSS."
  },
  {
    "id": "react-44",
    "category": "React",
    "difficulty": "Hard",
    "question": "Default XSS protection?",
    "answer": "React escapes interpolated text; risky patterns include unsanitized HTML injection."
  },
  {
    "id": "react-45",
    "category": "React",
    "difficulty": "Hard",
    "question": "CORS in SPAs?",
    "answer": "Browser enforces cross-origin rules; APIs must return proper CORS headers or use dev proxies."
  },
  {
    "id": "react-46",
    "category": "React",
    "difficulty": "Hard",
    "question": "Env variables in Vite?",
    "answer": "Only VITE_ prefixed vars are exposed to client bundles; secrets stay server-side."
  },
  {
    "id": "react-47",
    "category": "React",
    "difficulty": "Hard",
    "question": "Composition pattern?",
    "answer": "Build UIs by nesting components and passing children instead of inheritance."
  },
  {
    "id": "react-48",
    "category": "React",
    "difficulty": "Hard",
    "question": "Render props?",
    "answer": "Share logic by passing a function child that receives data from the parent component."
  },
  {
    "id": "react-49",
    "category": "React",
    "difficulty": "Hard",
    "question": "HOC pattern?",
    "answer": "Function enhancing components for cross-cutting concerns; hooks often replace HOCs today."
  },
  {
    "id": "react-50",
    "category": "React",
    "difficulty": "Hard",
    "question": "Duplicate keys issue?",
    "answer": "Causes incorrect reuse of component state and unpredictable list updates."
  }
];
