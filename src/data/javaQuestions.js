/** Java interview questions */
export default [
  {
    "id": "java-1",
    "category": "Java",
    "difficulty": "Easy",
    "question": "What is JVM?",
    "answer": "Java Virtual Machine executes bytecode providing platform independence and memory management."
  },
  {
    "id": "java-2",
    "category": "Java",
    "difficulty": "Easy",
    "question": "OOP pillars?",
    "answer": "Encapsulation, inheritance, polymorphism, and abstraction organize maintainable object-oriented designs."
  },
  {
    "id": "java-3",
    "category": "Java",
    "difficulty": "Easy",
    "question": "== vs equals?",
    "answer": "== compares references; equals compares logical content when overridden; pair with hashCode for maps."
  },
  {
    "id": "java-4",
    "category": "Java",
    "difficulty": "Easy",
    "question": "String vs StringBuilder?",
    "answer": "String is immutable causing many allocations when concatenating in loops; StringBuilder is mutable and efficient."
  },
  {
    "id": "java-5",
    "category": "Java",
    "difficulty": "Easy",
    "question": "Immutability benefits?",
    "answer": "Thread safety, safer sharing, and simpler reasoning; examples include String and records."
  },
  {
    "id": "java-6",
    "category": "Java",
    "difficulty": "Easy",
    "question": "Checked vs unchecked exceptions?",
    "answer": "Checked must be handled or declared; unchecked extend RuntimeException for programming errors."
  },
  {
    "id": "java-7",
    "category": "Java",
    "difficulty": "Easy",
    "question": "try-with-resources?",
    "answer": "Automatically closes resources implementing AutoCloseable, reducing finally boilerplate and leaks."
  },
  {
    "id": "java-8",
    "category": "Java",
    "difficulty": "Easy",
    "question": "Garbage collection?",
    "answer": "Reclaims unreachable objects using generational collectors optimizing short-lived allocations."
  },
  {
    "id": "java-9",
    "category": "Java",
    "difficulty": "Easy",
    "question": "final vs finally?",
    "answer": "final restricts assignment or overriding; finally executes after try/catch regardless of outcome."
  },
  {
    "id": "java-10",
    "category": "Java",
    "difficulty": "Easy",
    "question": "static members?",
    "answer": "Belong to the class, not instances; static methods cannot directly access instance fields."
  },
  {
    "id": "java-11",
    "category": "Java",
    "difficulty": "Easy",
    "question": "Abstract class vs interface?",
    "answer": "Abstract classes can hold state; interfaces define contracts with default methods since Java 8."
  },
  {
    "id": "java-12",
    "category": "Java",
    "difficulty": "Easy",
    "question": "Java records?",
    "answer": "Concise immutable data carriers with generated equals, hashCode, and accessors."
  },
  {
    "id": "java-13",
    "category": "Java",
    "difficulty": "Easy",
    "question": "Generics purpose?",
    "answer": "Compile-time type safety with erasure at runtime preventing raw type casts."
  },
  {
    "id": "java-14",
    "category": "Java",
    "difficulty": "Easy",
    "question": "Reflection?",
    "answer": "Inspect classes at runtime; powerful but breaks encapsulation and may hurt performance."
  },
  {
    "id": "java-15",
    "category": "Java",
    "difficulty": "Easy",
    "question": "Collections overview?",
    "answer": "List, Set, Queue, and Map interfaces with implementations like ArrayList, HashSet, and HashMap."
  },
  {
    "id": "java-16",
    "category": "Java",
    "difficulty": "Medium",
    "question": "HashMap buckets?",
    "answer": "Hash codes index buckets; collisions chain in lists or trees when thresholds are exceeded."
  },
  {
    "id": "java-17",
    "category": "Java",
    "difficulty": "Medium",
    "question": "ConcurrentHashMap?",
    "answer": "Thread-safe map allowing concurrent reads and fine-grained writes without locking entire map."
  },
  {
    "id": "java-18",
    "category": "Java",
    "difficulty": "Medium",
    "question": "ArrayList vs LinkedList?",
    "answer": "ArrayList offers fast random access; LinkedList fast inserts at ends but slow indexed access."
  },
  {
    "id": "java-19",
    "category": "Java",
    "difficulty": "Medium",
    "question": "Comparable vs Comparator?",
    "answer": "Comparable is natural ordering via compareTo; Comparator is external sort strategy."
  },
  {
    "id": "java-20",
    "category": "Java",
    "difficulty": "Medium",
    "question": "Stream API?",
    "answer": "Declarative map/filter/reduce pipelines that can be lazy and parallelized."
  },
  {
    "id": "java-21",
    "category": "Java",
    "difficulty": "Medium",
    "question": "Optional?",
    "answer": "Explicitly models absent values to reduce NullPointerExceptions."
  },
  {
    "id": "java-22",
    "category": "Java",
    "difficulty": "Medium",
    "question": "Method references?",
    "answer": "Shorthand for lambdas like System.out::println improving readability."
  },
  {
    "id": "java-23",
    "category": "Java",
    "difficulty": "Medium",
    "question": "Lambda constraints?",
    "answer": "Can use effectively final locals; cannot replace arbitrary multi-method contracts alone."
  },
  {
    "id": "java-24",
    "category": "Java",
    "difficulty": "Medium",
    "question": "Encapsulation example?",
    "answer": "Private fields exposed via methods that validate invariants."
  },
  {
    "id": "java-25",
    "category": "Java",
    "difficulty": "Medium",
    "question": "Polymorphism example?",
    "answer": "Supertype references subtype objects; overridden methods resolve at runtime."
  },
  {
    "id": "java-26",
    "category": "Java",
    "difficulty": "Medium",
    "question": "Overloading?",
    "answer": "Same method name with different parameters resolved at compile time."
  },
  {
    "id": "java-27",
    "category": "Java",
    "difficulty": "Medium",
    "question": "Overriding rules?",
    "answer": "Compatible signature and return type; cannot reduce visibility; use @Override."
  },
  {
    "id": "java-28",
    "category": "Java",
    "difficulty": "Medium",
    "question": "Constructor chaining?",
    "answer": "this() delegates to another constructor; super() must run before instance initialization."
  },
  {
    "id": "java-29",
    "category": "Java",
    "difficulty": "Medium",
    "question": "Static initializer block?",
    "answer": "Runs once when the class loads to configure static fields."
  },
  {
    "id": "java-30",
    "category": "Java",
    "difficulty": "Medium",
    "question": "Enums?",
    "answer": "Type-safe constants that can include fields, methods, and implement interfaces."
  },
  {
    "id": "java-31",
    "category": "Java",
    "difficulty": "Medium",
    "question": "Serialization?",
    "answer": "Converts objects to bytes; manage serialVersionUID and beware deserialization attacks."
  },
  {
    "id": "java-32",
    "category": "Java",
    "difficulty": "Medium",
    "question": "transient fields?",
    "answer": "Excluded from default serialization."
  },
  {
    "id": "java-33",
    "category": "Java",
    "difficulty": "Medium",
    "question": "Wrapper classes?",
    "answer": "Box primitives for collections with autoboxing overhead."
  },
  {
    "id": "java-34",
    "category": "Java",
    "difficulty": "Medium",
    "question": "Integer cache pitfall?",
    "answer": "== works for cached -128..127; outside range compares references not values."
  },
  {
    "id": "java-35",
    "category": "Java",
    "difficulty": "Medium",
    "question": "Thread states?",
    "answer": "New, runnable, running, blocked, waiting, timed waiting, terminated."
  },
  {
    "id": "java-36",
    "category": "Java",
    "difficulty": "Medium",
    "question": "synchronized?",
    "answer": "Acquires monitor lock for mutual exclusion on instance or class."
  },
  {
    "id": "java-37",
    "category": "Java",
    "difficulty": "Medium",
    "question": "volatile?",
    "answer": "Ensures visibility of writes across threads but not compound atomicity."
  },
  {
    "id": "java-38",
    "category": "Java",
    "difficulty": "Medium",
    "question": "ExecutorService?",
    "answer": "Manages thread pools and task lifecycle better than manual Thread creation."
  },
  {
    "id": "java-39",
    "category": "Java",
    "difficulty": "Medium",
    "question": "Callable vs Runnable?",
    "answer": "Callable returns a value and throws checked exceptions; Runnable does not return."
  },
  {
    "id": "java-40",
    "category": "Java",
    "difficulty": "Medium",
    "question": "CompletableFuture?",
    "answer": "Compose asynchronous pipelines without blocking threads unnecessarily."
  },
  {
    "id": "java-41",
    "category": "Java",
    "difficulty": "Hard",
    "question": "Deadlock prevention?",
    "answer": "Consistent lock ordering, tryLock timeouts, and higher-level concurrency utilities."
  },
  {
    "id": "java-42",
    "category": "Java",
    "difficulty": "Hard",
    "question": "happens-before?",
    "answer": "Defines visibility guarantees between actions in different threads."
  },
  {
    "id": "java-43",
    "category": "Java",
    "difficulty": "Hard",
    "question": "Java Memory Model?",
    "answer": "Specifies how threads see writes; prevents surprising reordering without synchronization."
  },
  {
    "id": "java-44",
    "category": "Java",
    "difficulty": "Hard",
    "question": "JDBC?",
    "answer": "API connecting Java to relational databases using drivers and SQL statements."
  },
  {
    "id": "java-45",
    "category": "Java",
    "difficulty": "Hard",
    "question": "PreparedStatement?",
    "answer": "Parameterized queries compiled once, preventing SQL injection and aiding performance."
  },
  {
    "id": "java-46",
    "category": "Java",
    "difficulty": "Hard",
    "question": "Connection pooling?",
    "answer": "Reuse DB connections via pools like HikariCP to reduce connect overhead."
  },
  {
    "id": "java-47",
    "category": "Java",
    "difficulty": "Hard",
    "question": "Spring IoC?",
    "answer": "Container injects dependencies configured by annotations or Java config instead of manual new."
  },
  {
    "id": "java-48",
    "category": "Java",
    "difficulty": "Hard",
    "question": "Spring Boot starters?",
    "answer": "Opinionated dependency sets enabling auto-configuration for web, data, and security."
  },
  {
    "id": "java-49",
    "category": "Java",
    "difficulty": "Hard",
    "question": "JPA?",
    "answer": "Maps objects to relational tables; Hibernate is a common provider."
  },
  {
    "id": "java-50",
    "category": "Java",
    "difficulty": "Hard",
    "question": "Entity relationships?",
    "answer": "Annotations model cardinality with lazy or eager fetching strategies."
  }
];
