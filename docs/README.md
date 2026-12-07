# HMAP frontend reference

For setup, environment variables, and test commands, see the [frontend README](../README.md). For the system architecture and the component repositories, see the [HMAP integration repository](https://github.com/genesis-morales/hmap-management#readme).

## Academic reference

These original documents are in Spanish. Use the API's generated OpenAPI document for the current endpoint contract. [HMAP API reference](https://github.com/genesis-morales/hmap-api#readme)

- [API design notes](reference/api-contrato.md)
- [User stories](reference/hu.md)
- [Functional and non-functional requirements](reference/requerimientos.md)

## Frontend conventions

- [Routes](../src/app/router.tsx) connect the public, guest, reception, and administration screens. [RequireAuth](../src/features/auth/components/RequireAuth/RequireAuth.tsx) applies frontend role guards.
- The [shared API client](../src/shared/api/client.ts) attaches the JWT and provides `applyApiError()` for mapping validation errors to form fields.
- The [shared modal components](../src/shared/components/Modal/) include `ConfirmModal` for confirmations and `FormModal` for editing records.
