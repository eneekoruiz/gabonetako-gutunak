# Gabonetako Gutunak (Christmas Letters)

A Basque-language web app for registering, logging in, and writing Christmas letters.

## What it does

- user authentication with password hashing
- session-based login state
- letter creation and history
- server-rendered pages with EJS

## Stack

- Node.js
- Express
- MongoDB
- EJS

## Architecture

Express middleware and routes receive requests and delegate letter and account operations to controllers. Mongoose models persist data in MongoDB, EJS renders server-side pages, and session middleware protects authenticated flows.

## Links

- DeepWiki: https://deepwiki.com/eneekoruiz/gabonetako-gutunak
