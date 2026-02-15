# Smart Airport Ride Pooling Backend System

A high-performance backend system for grouping passengers into shared cabs at an airport.

## Tech Stack
- **Language**: TypeScript (Node.js)
- **Framework**: Fastify (Low overhead, high performance)
- **Database**: SQLite (via Prisma ORM) - Portable and easy to setup.
- **Documentation**: Swagger/OpenAPI

## Setup Instructions

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Initialize Database**
    ```bash
    npx prisma migrate dev --name init
    ```

3.  **Run Server**
    ```bash
    npx ts-node src/app.ts
    ```
    Server runs at `http://localhost:3000`.
    Swagger Docs enabled at `http://localhost:3000/docs`.

4.  **Run Tests**
    ```bash
    npx ts-node scripts/test_flow.ts
    ```

## Architecture

### High Level Diagram
```mermaid
graph TD
    Client[Client App] -->|HTTP Requests| API[Fastify API Layer]
    API -->|Validation| Controller[Controllers]
    Controller -->|Business Logic| Service[Matching Service]
    Service -->|Uses| Utils[Geo Utilities]
    Service -->|Read/Write| DB[(SQLite Database)]
```

### Low Level Design
- **Controllers**: Handle HTTP requests and responses (`booking.controller.ts`, `cab.controller.ts`).
- **Services**: encapsulate core logic.
  - `matching.ts`: Implements the ride matching algorithm.
  - `pricing.ts`: Calculates dynamic pricing.
- **Models**: Defined in `prisma/schema.prisma` (User, Cab, Booking, Ride).

## Ride Grouping Algorithm (DSA Approach)
We use a **Greedy Insertion Heuristic** to group passengers:
1.  **Input**: A new ride request (Source, Destination, Seats).
2.  **Search**: Iterate through active rides (`PLANNED` or `IN_PROGRESS`).
3.  **Constraint Check**:
    - **Capacity**: Can the cab hold the new passengers?
    - **Deviations**: Does adding the new destination increase the route distance beyond `MAX_DETOUR_KM` (5km)?
4.  **Selection**: Pick the ride that minimizes the *incremental distance* (Greedy "Best Fit").
5.  **Fallback**: If no match found, assign a new IDLE cab.

**Complexity**: O(N) where N is the number of active rides. Since we query DB filtering by status, N is managed. For 10k users, typical active rides might be ~500-1000, which is very fast to iterate in-memory or via optimized DB queries.

## Concurrency Handling
- **Database Transactions**: We use `prisma.$transaction` in `createBooking`.
- **Atomicity**: The process of "Find Best Match -> Assign Cab -> Create Booking" is wrapped in a transaction to ensure we don't double-book a cab or assign to a ride that just completed.
- **Isolation**: SQLite handles locking. In a distributed setup (Postgres/MySQL), we would use `Row Level Locking` (`SELECT ... FOR UPDATE`) on the Cab record.

## Load Testing
A script `scripts/load_test.js` is provided (create it using instructions below if missing) to simulate concurrent users.

```javascript
/* scripts/load_test.js logic */
// Simulates 100 concurrent requests
Promise.all(requests).then(...)
```
