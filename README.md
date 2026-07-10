# Sprint Board API

A REST API that backs a task-tracking board, built with NestJS, Prisma, and SQLite.

## How to run it locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Setup the database and run migrations:
   ```bash
   npx prisma db push
   ```

3. (Optional) Run database seed (you can also just create projects/tasks via API):
   ```bash
   # Add seed data script if required or just use the API
   ```

4. Start the application:
   ```bash
   npm run start:dev
   ```
   The API will be available at `http://localhost:3000`.
   Swagger API Documentation is available at `http://localhost:3000/docs`.

## How to run tests

To run the unit tests (which include the status-transition rules):
```bash
npm run test
```

## Decisions made

1. **Prisma + SQLite**: Chosen for persistence as it offers excellent developer experience, type-safety out of the box with NestJS, and SQLite allows for immediate setup without needing external database containers like Postgres or MySQL.
2. **Explicit DTO validation with class-validator**: By enabling `whitelist: true` and `forbidNonWhitelisted: true` globally, we ensure that bad inputs or unknown fields never reach the service layer, simplifying business logic and securing endpoints against over-posting.
3. **Global Exception Filter**: A centralized `AllExceptionsFilter` is used to map standard NestJS exceptions or uncaught errors into a consistent JSON envelope, which ensures predictability for API clients.

## Known incompletes
- Stretch goals like simple API-key guard, rate limiting, and soft-delete are not implemented to prioritize a complete, clean core.
- Seeding script is not provided natively, you can populate the database using the provided `.http` file.

