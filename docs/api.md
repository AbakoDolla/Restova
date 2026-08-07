# API conventions

The API is versioned under `/api` and is organized by backend module. JSON responses use explicit DTOs, request payloads are validated with Nest validation pipes, and authentication is carried in the bearer token.

Planned resource groups:

- `/auth` — login, refresh and logout
- `/restaurants`, `/users`, `/tables`, `/products`
- `/orders`, `/kitchen`, `/inventory`
- `/payments`, `/customers`, `/analytics`, `/notifications`

Socket.io namespaces will publish order lifecycle and kitchen synchronization events after authorization verifies the restaurant scope.