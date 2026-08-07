# Backend modules

Each module is an explicit bounded context. A module should expose application use cases through controllers, keep orchestration in services, and access persistence through focused repositories. Cross-module dependencies must be intentional and one-directional.

Current contexts:

`auth`, `users`, `restaurants`, `tables`, `products`, `orders`, `kitchen`, `inventory`, `payments`, `customers`, `analytics`, `notifications`.