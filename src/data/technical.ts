export interface TechnicalQA {
  subject: string;
  question: string;
  answer: string;
}

export const technicalSubjects = [
  "C Programming", "C++", "Java", "Python", "DBMS",
  "OS", "CN", "OOPs", "SQL", "Web Development"
];

export const technicalData: TechnicalQA[] = [
  { subject: "C Programming", question: "What is a pointer in C?", answer: "A pointer is a variable that stores the memory address of another variable. Pointers allow direct memory access and are essential for dynamic memory allocation, arrays, and function arguments." },
  { subject: "C Programming", question: "Difference between malloc() and calloc()?", answer: "malloc() allocates uninitialized memory (single block), calloc() allocates initialized (zeroed) memory and takes count+size params. calloc is slower but safer." },
  { subject: "C Programming", question: "What is a dangling pointer?", answer: "A dangling pointer points to memory that has already been freed/deallocated. Accessing it causes undefined behavior. Best practice: set pointer to NULL after free()." },
  { subject: "C++", question: "What are the OOP principles in C++?", answer: "Encapsulation (data hiding), Inheritance (reusability), Polymorphism (many forms - compile time and runtime), and Abstraction (hiding complexity)." },
  { subject: "C++", question: "Difference between pass by value and pass by reference?", answer: "Pass by value copies the argument (changes don't affect original). Pass by reference passes the address (changes affect original). Use & for reference." },
  { subject: "C++", question: "What is a virtual function?", answer: "A virtual function enables runtime polymorphism. Declared with 'virtual' keyword in base class and overridden in derived. VTable mechanism resolves correct function at runtime." },
  { subject: "Java", question: "What is JVM and why is Java platform independent?", answer: "JVM (Java Virtual Machine) converts bytecode to machine code. Java compiles to bytecode (.class) which runs on any OS with JVM, making it platform-independent." },
  { subject: "Java", question: "Difference between abstract class and interface?", answer: "Abstract class: can have both abstract and concrete methods, single inheritance. Interface: all methods abstract (before Java 8), multiple inheritance, purely for defining contracts." },
  { subject: "Java", question: "What is garbage collection in Java?", answer: "Automatic memory management. JVM identifies and removes objects no longer referenced. Programmers don't manually free memory (unlike C++). Uses algorithms like Mark-and-Sweep." },
  { subject: "Python", question: "What are Python decorators?", answer: "Decorators are functions that modify/enhance other functions without changing their code. They use @syntax. Common uses: logging, timing, authentication, memoization." },
  { subject: "Python", question: "Difference between list and tuple?", answer: "List: mutable (can modify), slower, uses []. Tuple: immutable (cannot modify), faster, uses (). Tuples can be dict keys, lists cannot." },
  { subject: "Python", question: "What is a lambda function?", answer: "Anonymous single-expression function defined with `lambda` keyword. Syntax: `lambda args: expression`. Used for short operations, often with map(), filter(), sorted()." },
  { subject: "DBMS", question: "What is normalization?", answer: "Normalization organizes data to reduce redundancy and improve integrity. Forms: 1NF (atomic values), 2NF (no partial dependency), 3NF (no transitive dependency), BCNF, 4NF, 5NF." },
  { subject: "DBMS", question: "Difference between DBMS and RDBMS?", answer: "DBMS stores data as files; RDBMS stores in tabular form with relationships. RDBMS supports ACID properties, normalization, SQL, and multi-table joins. Examples: MySQL, PostgreSQL." },
  { subject: "DBMS", question: "What is ACID in databases?", answer: "Atomicity (all or nothing), Consistency (valid state transitions), Isolation (concurrent transactions don't interfere), Durability (committed data persists). Core to transaction reliability." },
  { subject: "OS", question: "What is a deadlock?", answer: "Deadlock occurs when processes hold resources and wait for each other indefinitely. Four conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait." },
  { subject: "OS", question: "Difference between process and thread?", answer: "Process: independent program in execution, own memory space. Thread: lightweight unit within a process, shares memory with other threads. Threads are faster to create/switch." },
  { subject: "OS", question: "What is paging?", answer: "Paging is memory management that divides memory into fixed-size pages (main) and frames (physical). Eliminates external fragmentation. Uses page table for address translation." },
  { subject: "CN", question: "What is the OSI model?", answer: "7-layer network model: Physical (bits), Data Link (frames), Network (packets/routing), Transport (TCP/UDP), Session, Presentation, Application (HTTP, FTP). Helps standardize networking." },
  { subject: "CN", question: "Difference between TCP and UDP?", answer: "TCP: connection-oriented, reliable, ordered, slower (3-way handshake). UDP: connectionless, unreliable, faster, no ordering. TCP for web, email; UDP for streaming, gaming." },
  { subject: "CN", question: "What is DNS?", answer: "Domain Name System translates domain names (google.com) to IP addresses (142.250...). Uses hierarchical distributed database with recursive/iterative queries." },
  { subject: "OOPs", question: "What is the difference between overloading and overriding?", answer: "Overloading: same method name, different params (compile-time). Overriding: same method signature in child class, different implementation (runtime polymorphism)." },
  { subject: "OOPs", question: "What is encapsulation?", answer: "Encapsulation bundles data and methods into a single unit (class) and restricts direct access using access modifiers (private/protected/public). Improves security and maintainability." },
  { subject: "SQL", question: "Difference between INNER JOIN and LEFT JOIN?", answer: "INNER JOIN returns only matching rows from both tables. LEFT JOIN returns all rows from left table and matching rows from right (NULL where no match). RIGHT JOIN is the opposite." },
  { subject: "SQL", question: "What is indexing in SQL?", answer: "Indexing creates a data structure (B-tree/hash) on columns to speed up SELECT queries. Trade-off: faster reads but slower writes (INSERT/UPDATE/DELETE must update index)." },
  { subject: "SQL", question: "Difference between WHERE and HAVING?", answer: "WHERE filters rows before grouping (cannot use aggregate functions). HAVING filters groups after GROUP BY (can use aggregates like COUNT, SUM)." },
  { subject: "Web Development", question: "What is REST API?", answer: "REST (Representational State Transfer) is an architectural style using HTTP methods (GET, POST, PUT, DELETE) to interact with resources identified by URLs. Stateless, supports JSON/XML." },
  { subject: "Web Development", question: "Difference between GET and POST?", answer: "GET: data in URL, limited length, cached, bookmarkable, idempotent (for fetching). POST: data in body, no length limit, not cached, not idempotent (for creating/updating)." },
  { subject: "Web Development", question: "What is CORS?", answer: "Cross-Origin Resource Sharing. Security mechanism that restricts web pages from making requests to different domains. Server sets Access-Control-Allow-Origin header to allow cross-origin requests." },
];
