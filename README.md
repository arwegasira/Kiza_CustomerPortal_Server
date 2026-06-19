# Project Name

Customer Web Portal Proxy Server

## Overview

This project is a Node.js proxy server that acts as an intermediary between a frontend web application and a FileMaker Server.

The frontend does not communicate directly with FileMaker. Instead, all API requests are routed through this Node.js server, which then forwards the requests to the FileMaker Server, processes the responses if needed, and returns the data back to the frontend.

**Why this proxy exists**

- Avoids CORS issues by keeping the frontend isolated from direct FileMaker requests

**High-level flow**

- The frontend sends an HTTP request to the Node.js proxy server
- The proxy server forwards the request to the FileMaker Server (e.g. via OData or Data API)
- FileMaker Server responds with data
- The proxy server returns a clean, frontend-friendly response
- This architecture creates a secure and maintainable bridge between the web application and the FileMaker backend.

## Tech Stack

- Node Js
- Express Js

## Architecture

Traditional MVC pattern

## Folder Structure

.
├── Controller
├── Error
├── index.js
├── Middleware
├── package-lock.json
├── package.json
├── README.md
├── Routes
└── Util

## Set up

1. Clone Repository

```bash
git clone git@github.com:arwegasira/Kiza_CustomerPortal_Server.git
```

2. Install Dependencies

```bash
npm install
```

3. Env Variables

```bash
fmAccount
fmPassword
fmUrl
fmDatabase
```

## Running the Project

```bash
npm start
```
