# Book Management

Search books from the Google Books API and view their details.
Built with React 19, Redux Toolkit, React Router, Vite and Tailwind.

Live: https://book-management-lyart-nine.vercel.app

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run test:run   # unit tests (Vitest)
npm run test:e2e   # end-to-end tests (Playwright)
```

Set `VITE_BOOKS_API_KEY` in `.env` (see `.env.example`); without a key, Google's shared quota often runs out.

## Lighthouse

Lighthouse 13.9.0 on the production build, 2026-12-18. Mobile / desktop.

Before:

| Category         | Home      | Book detail |
|------------------|:---------:|:-----------:|
| Performance      | 100 / 100 | 94 / 97     |
| Accessibility    | 100 / 100 | 100 / 100   |
| Best Practices   | 100 / 100 | 100 / 100   |
| SEO              | 82 / 82   | 83 / 83     |
| Agentic Browsing | 50 / 50   | 50 / 50     |

After:

| Category         | Home      | Book detail |
|------------------|:---------:|:-----------:|
| Performance      | 100 / 100 | 94 / 97     |
| Accessibility    | 100 / 100 | 100 / 100   |
| Best Practices   | 100 / 100 | 100 / 100   |
| SEO              | 100 / 100 | 100 / 100   |
| Agentic Browsing | 100 / 100 | 100 / 100   |
