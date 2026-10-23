# NodeJS | ExpressJS | Databses (MySQL, MongoDB) | General Backend Concepts

# Advanced JavaScript 

A. JavaScript and runtime fundamentals
- [ ] Execution context, call stack, lexical environment, and closures
- [ ] Scope, hoisting, this, prototypes, and prototype inheritance
- [ ] Event loop: call stack, task queues, microtasks, and macrotasks
- [ ] setTimeout, setImmediate, process.nextTick, and Promise scheduling
- [ ] Promises, async/await, error propagation, and promise chaining
- [ ] Promise.all, Promise.allSettled, Promise.race, and Promise.any
- [ ] Concurrency vs. parallelism
- [ ] Race conditions in asynchronous JavaScript
- [ ] CommonJS vs. ES Modules, module caching, and circular dependencies
- [ ] Garbage collection, memory leaks, and object references
B. Node.js internals
- [ ] Node.js architecture: V8, libuv, and native bindings
- [ ] Event loop phases and how I/O callbacks are scheduled
- [ ] libuv thread pool and which operations use it
- [ ] Single-threaded JavaScript execution vs. concurrent I/O
- [ ] CPU-bound vs. I/O-bound workloads
- [ ] Worker Threads vs. Child Processes vs. Cluster
- [ ] Scaling Node.js across multiple CPU cores
- [ ] Backpressure and flow control
- [ ] Streams: Readable, Writable, Duplex, and Transform
- [ ] Buffers and binary data processing
- [ ] HTTP server lifecycle, connection handling, and keep-alive
- [ ] Graceful shutdown and handling SIGTERM/SIGINT
C. Advanced asynchronous programming
- [ ] Sequential vs. concurrent execution of asynchronous operations
- [ ] Limiting concurrency when processing large datasets
- [ ] Cancellation using AbortController
- [ ] Timeouts, retries, exponential backoff, and jitter
- [ ] Idempotent asynchronous operations
- [ ] Managing unhandled Promise rejections
- [ ] Avoiding event-loop blocking
- [ ] Handling partial failures in concurrent operations
- [ ] Request context propagation with AsyncLocalStorage



# Express.js — Senior-level mastery
A. Express fundamentals and architecture
- [ ] Request-response lifecycle
- [ ] Middleware execution order
- [ ] Application-level, router-level, and error-handling middleware
- [ ] next(), next('route'), and error propagation
- [ ] Route parameters, query parameters, request body, and headers
- [ ] Routers and modular application structure
- [ ] Express 4 vs. Express 5 behavior, particularly asynchronous errors
- [ ] Dependency injection and separation of concerns
- [ ] Controller-service-repository architecture
- [ ] Centralized error-handling strategy
B. REST API engineering
- [ ] REST principles and resource-oriented design
- [ ] HTTP methods and safe/idempotent method semantics
- [ ] HTTP status codes and consistent error response formats
- [ ] API versioning strategies
- [ ] Pagination: offset vs. cursor-based pagination
- [ ] Filtering, sorting, and search
- [ ] Request validation and response serialization
- [ ] File uploads, streaming, and download endpoints
- [ ] OpenAPI/Swagger documentation
- [ ] API backward compatibility and deprecation
- [ ] Bulk endpoints and partial-success responses
- [ ] Idempotency keys for payment/order creation
- [ ] Webhooks, signature verification, and retry handling
C. Authentication and authorization
- [ ] Password hashing with Argon2 or bcrypt
- [ ] Authentication vs. authorization
- [ ] JWT structure, claims, signature verification, and expiration
- [ ] Access tokens vs. refresh tokens
- [ ] Refresh-token rotation and revocation
- [ ] Session-based authentication vs. token-based authentication
- [ ] OAuth 2.0 and OpenID Connect fundamentals
- [ ] Role-based access control (RBAC)
- [ ] Attribute-based access control (ABAC)
- [ ] Resource ownership checks and multi-tenant authorization
- [ ] Cookie flags: HttpOnly, Secure, and SameSite
D. Middleware and API security
- [ ] CORS configuration and preflight requests
- [ ] Rate limiting and distributed rate limiting
- [ ] Request size limits and payload validation
- [ ] Helmet and security-related HTTP headers
- [ ] SQL injection and NoSQL injection prevention
- [ ] Cross-site scripting (XSS) and cross-site request forgery (CSRF)
- [ ] SSRF and unsafe URL fetching
- [ ] Path traversal and unsafe file uploads
- [ ] Prototype pollution and unsafe object merging
- [ ] Secrets management and prevention of sensitive-data leakage
- [ ] API abuse protection and brute-force prevention
E. Production-ready Express architecture
- [ ] Configurable application setup and environment validation
- [ ] Request-scoped logging and correlation IDs
- [ ] Timeouts for incoming and outgoing requests
- [ ] Graceful shutdown and draining in-flight requests
- [ ] Health and readiness endpoints
- [ ] Integration with Redis, SQL databases, and MongoDB
- [ ] Background jobs and queues
- [ ] API contract and integration testing
- [ ] Multi-instance deployment behind a load balancer

# Databases

01
SQL fundamentals

- What is a database, DBMS, RDBMS, table, row, and column?
- SQL syntax and query structure
- Data types and NULL values
- SELECT, INSERT, UPDATE, and DELETE
- WHERE, ORDER BY, LIMIT, and DISTINCT
- Comparison, logical, and arithmetic operators
- LIKE, IN, BETWEEN, IS NULL
- Aggregate functions: COUNT, SUM, AVG, MIN, MAX
- GROUP BY and HAVING



02

Relational database design
- Tables, relationships, and ER diagrams
- Primary keys and foreign keys
- Unique, NOT NULL, DEFAULT, and CHECK constraints
- One-to-one, one-to-many, and many-to-many relationships
- Creating tables with CREATE TABLE
- ALTER TABLE and safe schema changes
- Normalization: 1NF, 2NF, and 3NF



03

Intermediate SQL
- INNER, LEFT, RIGHT, and self joins
- Subqueries and correlated subqueries
- UNION vs. UNION ALL
- CTEs and window functions
- CASE expressions and conditional aggregation
- Real-world reporting queries



04

MySQL and Node.js integration
- MySQL architecture and storage basics
- Connecting Node.js with MySQL
- Sequelize models, associations, and migrations
- Parameterized queries and raw SQL
- Connection pools and error handling
- Transactions through Sequelize



05

Advanced SQL and database internals
- Indexes and query execution plans
- ACID properties and transaction isolation
- Locking, deadlocks, and concurrency
- MVCC and optimistic/pessimistic locking
- Query optimization and execution-plan analysis
- Replication, partitioning, and sharding



06

NoSQL and MongoDB
- SQL vs. NoSQL
- Documents, collections, and BSON
- CRUD operations and schema design
- Embedding vs. referencing
- Indexes and aggregation pipelines
- Mongoose, transactions, replication, and sharding
- Redis and other NoSQL database use cases

# General Concepts

- SOLID principles and ACID principles
- Reverse proxies, forward proxies, and load balancers
- WebSockets vs. Server-Sent Events (SSE) vs. polling
- CDN basics and edge caching

B. API design and integration
- [ ] RESTful API design
- [ ] GraphQL fundamentals and trade-offs
- [ ] gRPC and Protocol Buffers
- [ ] Synchronous vs. asynchronous communication
- [ ] API contracts, schema validation, and OpenAPI
- [ ] API versioning and backward compatibility
- [ ] Pagination, filtering, sorting, and bulk operations
- [ ] Idempotency and duplicate request prevention
- [ ] Webhooks, signatures, retries, and event delivery
- [ ] Rate limiting, quotas, and fair usage
- [ ] Consumer-driven contract testing
- [ ] BFF (Backend for Frontend) architecture

C. System design and architecture
- [ ] Monolithic vs. modular monolithic vs. microservices architecture
- [ ] Layered architecture and separation of concerns
- [ ] Clean Architecture and Hexagonal Architecture
- [ ] SOLID principles and dependency inversion
- [ ] Domain-Driven Design (DDD) fundamentals
- [ ] Bounded contexts and aggregates
- [ ] Repository, factory, strategy, adapter, and observer patterns
- [ ] Dependency injection and testable architecture
- [ ] Stateless vs. stateful services
- [ ] Horizontal vs. vertical scaling
- [ ] Load balancing and service discovery
- [ ] Database-per-service and service ownership
- [ ] API gateway and backend-for-frontend patterns
- [ ] Monolith-to-microservices migration trade-offs


F. Security and application protection

[ ] Authentication vs. authorization
[ ] SQL injection, NoSQL injection, XSS, CSRF, SSRF, and path traversal
[ ] Password hashing and credential storage
[ ] JWT, sessions, OAuth 2.0, and OpenID Connect
[ ] RBAC, ABAC, least privilege, and resource ownership