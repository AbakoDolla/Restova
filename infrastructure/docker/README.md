# Docker infrastructure

Local service definitions live in the root `docker-compose.yml`. Production images should be built from immutable commits, run as a non-root user, and receive secrets from the deployment environment rather than from image layers.