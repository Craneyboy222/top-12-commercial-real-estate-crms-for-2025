# API Endpoints Documentation

## Overview
This document provides a detailed overview of the API endpoints available in the Enterprise CRM Application.

## Endpoints

### CRMs
- **GET /api/crms**: Retrieve a list of all CRMs.
- **GET /api/crms/:id**: Retrieve details of a specific CRM.

### Reviews
- **POST /api/reviews**: Submit a review for a CRM.
- **GET /api/reviews/:crm_id**: Retrieve all reviews for a specific CRM.

### Bookmarks
- **POST /api/bookmarks**: Add a CRM to bookmarks.
- **GET /api/bookmarks**: Retrieve user's bookmarked CRMs.

### Authentication
- **POST /api/auth/register**: Register a new user.
- **POST /api/auth/login**: Authenticate a user.
- **GET /api/user**: Retrieve authenticated user's details.