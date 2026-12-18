# Book Management

Search books from the Google Books API and view their details.
Built with React 19, Redux Toolkit, React Router, Vite and Tailwind.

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

Lighthouse 13.9.0 on the production build (`vite preview`), 2026-12-18. Scores are mobile / desktop.

| Category         | Home      | Book detail |
|------------------|:---------:|:-----------:|
| Performance      | 100 / 100 | 94 / 97     |
| Accessibility    | 100 / 100 | 100 / 100   |
| Best Practices   | 100 / 100 | 100 / 100   |
| SEO              | 82 / 82   | 83 / 83     |

Mobile LCP: home 0.8 s, book detail 3.1 s (the cover image only starts loading after the API call returns). TBT 0–10 ms, CLS 0 on both.
