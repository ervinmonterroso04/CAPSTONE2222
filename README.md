# Forkful — Frontend

React + React Router frontend for Forkful, a recipe sharing app. Built from the course
frontend template. It talks to the [Forkful backend](https://github.com/ervinmonterroso04/capback).

## MVP features

- **F1 — Accounts:** sign up, log in (username or email), log out, and a one-click demo login.
- **F2 — Recipes:** browse the newest recipes (12 per page), view a recipe, and create, edit
  or delete your own recipes with dynamic ingredient and step rows.

## Routes

| Route | Page | Access |
| --- | --- | --- |
| `/` | Home: newest recipes, paginated with `?page=` | Public |
| `/login` | Log in + Demo user button | Public |
| `/register` | Sign up | Public |
| `/recipes/new` | New recipe form | Logged in |
| `/recipes/:id` | Recipe detail (Edit/Delete for the author) | Public |
| `/recipes/:id/edit` | Edit recipe form | Author only |
| `/users/:id` | Profile and that user's recipes | Public |
| `*` | 404 | Public |

## Setup

1. Start the backend first (see its README).
2. `npm install`
3. Copy `example.env` to `.env` and point `VITE_API` at the backend (default `http://localhost:3000`).
4. `npm run dev` and open http://localhost:5173

## Project layout

```
src/
  api.js                 fetch helper (JSON + Bearer token)
  auth/                  AuthContext, Login, Register, RequireAuth
  components/            RecipeCard, Pagination, useApi hook
  layout/                Layout, Navbar, NotFound
  recipes/               Home, RecipeDetail, RecipeForm, format helpers
  users/                 Profile
```
