/** DBMS interview questions */
export default [
  {
    "id": "dbms-1",
    "category": "DBMS",
    "difficulty": "Easy",
    "question": "What is a database?",
    "answer": "Organized persistent storage with structured schemas, query languages, and transactional guarantees."
  },
  {
    "id": "dbms-2",
    "category": "DBMS",
    "difficulty": "Easy",
    "question": "DBMS vs RDBMS?",
    "answer": "DBMS manages data generally; RDBMS enforces relational tables, keys, and SQL semantics."
  },
  {
    "id": "dbms-3",
    "category": "DBMS",
    "difficulty": "Easy",
    "question": "ACID properties?",
    "answer": "Atomicity, Consistency, Isolation, Durability ensure reliable transactions."
  },
  {
    "id": "dbms-4",
    "category": "DBMS",
    "difficulty": "Easy",
    "question": "Normalization?",
    "answer": "Decompose tables to reduce redundancy and update anomalies through normal forms."
  },
  {
    "id": "dbms-5",
    "category": "DBMS",
    "difficulty": "Easy",
    "question": "Primary vs foreign key?",
    "answer": "Primary uniquely identifies rows; foreign references primary keys establishing relationships."
  },
  {
    "id": "dbms-6",
    "category": "DBMS",
    "difficulty": "Easy",
    "question": "SQL joins types?",
    "answer": "INNER returns matches, LEFT keeps left rows, RIGHT keeps right, FULL keeps both sides."
  },
  {
    "id": "dbms-7",
    "category": "DBMS",
    "difficulty": "Medium",
    "question": "GROUP BY and HAVING?",
    "answer": "GROUP BY aggregates rows; HAVING filters groups after aggregation unlike WHERE on rows."
  },
  {
    "id": "dbms-8",
    "category": "DBMS",
    "difficulty": "Medium",
    "question": "Indexes?",
    "answer": "Speed reads by maintaining sorted structures; trade extra storage and slower writes."
  },
  {
    "id": "dbms-9",
    "category": "DBMS",
    "difficulty": "Medium",
    "question": "Clustered vs nonclustered index?",
    "answer": "Clustered defines row order; nonclustered stores pointers to data rows."
  },
  {
    "id": "dbms-10",
    "category": "DBMS",
    "difficulty": "Medium",
    "question": "B+ tree index?",
    "answer": "Balanced tree common in databases optimizing range scans and ordered lookups."
  },
  {
    "id": "dbms-11",
    "category": "DBMS",
    "difficulty": "Medium",
    "question": "Transactions?",
    "answer": "Logical units committed or rolled back atomically to maintain consistent state."
  },
  {
    "id": "dbms-12",
    "category": "DBMS",
    "difficulty": "Medium",
    "question": "Isolation levels?",
    "answer": "Read uncommitted, read committed, repeatable read, serializable trade consistency for concurrency."
  },
  {
    "id": "dbms-13",
    "category": "DBMS",
    "difficulty": "Medium",
    "question": "Deadlock in databases?",
    "answer": "Circular lock wait; detection aborts a victim transaction; prevention orders resource access."
  },
  {
    "id": "dbms-14",
    "category": "DBMS",
    "difficulty": "Medium",
    "question": "2PL?",
    "answer": "Two-phase locking grows locks in acquire phase then releases in shrink phase ensuring serializability."
  },
  {
    "id": "dbms-15",
    "category": "DBMS",
    "difficulty": "Medium",
    "question": "View in SQL?",
    "answer": "Virtual table defined by a query simplifying access and security without storing duplicate data."
  },
  {
    "id": "dbms-16",
    "category": "DBMS",
    "difficulty": "Medium",
    "question": "Trigger?",
    "answer": "Automatic procedure executed on insert/update/delete events enforcing rules or auditing."
  },
  {
    "id": "dbms-17",
    "category": "DBMS",
    "difficulty": "Hard",
    "question": "Stored procedure?",
    "answer": "Precompiled SQL logic on server reducing network round trips and centralizing rules."
  },
  {
    "id": "dbms-18",
    "category": "DBMS",
    "difficulty": "Hard",
    "question": "NoSQL types?",
    "answer": "Document, key-value, column-family, and graph databases optimize different access patterns."
  },
  {
    "id": "dbms-19",
    "category": "DBMS",
    "difficulty": "Hard",
    "question": "CAP theorem?",
    "answer": "Distributed systems trade consistency, availability, and partition tolerance under network splits."
  },
  {
    "id": "dbms-20",
    "category": "DBMS",
    "difficulty": "Hard",
    "question": "Sharding?",
    "answer": "Horizontal partition of data across nodes to scale write/read throughput."
  }
];
