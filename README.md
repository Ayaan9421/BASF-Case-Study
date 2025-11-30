# BASF Book Recommendation System (Frontend)

## Overview

This is a simplified book recommendation web application built with React and TypeScript.  
It allows authenticated users to:

- Login (credentials stored in browser storage).
- Browse a list of books fetched from the Google Books public API.
- Search books dynamically by **Title** or **Author**.
- Open a detailed page for a selected book (via React Router navigation).
- Rate books from 1–5 and leave textual reviews.
- Persist reviews in client state (Redux Toolkit) for the lifespan of the session (no persistence).

This implementation follows the requirements in the BASF Frontend Case Study. :contentReference[oaicite:1]{index=1}  

## Tech Stack

- **React (TypeScript)**
- **Vite** as dev server and bundler
- **React Router v6** for route handling and navigation
- **Ant Design** as UI component library
- **Axios** as HTTP client for calling Google Books API
- **Redux Toolkit** + `react-redux` for managing reviews state

## Setup & Installation

```bash
git clone <your-repo-url>
cd basf-book-app
npm install
npm run dev
