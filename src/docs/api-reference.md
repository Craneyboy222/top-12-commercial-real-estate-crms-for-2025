# API Reference

## Introduction
This document provides detailed information about the API endpoints, including request and response structures.

## Authentication
- **POST /api/auth/register**
  - Request: `{ "username": "string", "email": "string", "password": "string" }`
  - Response: `201 Created`

- **POST /api/auth/login**
  - Request: `{ "email": "string", "password": "string" }`
  - Response: `200 OK`

## CRMs
- **GET /api/crms**
  - Response: `200 OK` with CRM list

- **GET /api/crms/:id**
  - Response: `200 OK` with CRM details

## Reviews
- **POST /api/reviews**
  - Request: `{ "user_id": "UUID", "crm_id": "UUID", "rating": "integer", "comment": "string" }`
  - Response: `201 Created`

- **GET /api/reviews/:crm_id**
  - Response: `200 OK` with review list

## Bookmarks
- **POST /api/bookmarks**
  - Request: `{ "user_id": "UUID", "crm_id": "UUID" }`
  - Response: `201 Created`

- **GET /api/bookmarks**
  - Response: `200 OK` with bookmark list

## Error Handling
All endpoints may return the following error codes:
- `400 Bad Request`: Invalid request data.
- `401 Unauthorized`: Authentication required.
- `404 Not Found`: Resource not found.
- `500 Internal Server Error`: An unexpected error occurred.