# Security Policy

## Supported Versions

Security updates are applied to the latest state of the `main` branch of `rishithsgowda13/MYSURU-MARGA`.

| Version / Branch | Supported |
| :--- | :--- |
| `main` (latest) | Yes |
| Older commits | No |

## Reporting a Vulnerability

If you discover a security vulnerability in **Mysuru Marga**, please report it responsibly:

1. **Do not** disclose secrets, credentials, or working exploit details in a public issue.
2. Open a minimal issue at [`https://github.com/rishithsgowda13/MYSURU-MARGA/issues`](https://github.com/rishithsgowda13/MYSURU-MARGA/issues) requesting a private follow-up, or reach out directly via [`https://github.com/rishithsgowda13`](https://github.com/rishithsgowda13).
3. Include a brief description of the affected area and steps to reproduce once a private channel is established.

## Implemented Security Practices

- **Environment & Secret Isolation:** `.env` and `.env.*` files are excluded via `.gitignore` (only `.env.example` is tracked). API keys are read from environment variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_GEMINI_API_KEY`) or kept server-side in `api/chat.js` (`GEMINI_API_KEY`).
- **HTTP Security Headers:** `vercel.json` configures `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-XSS-Protection`, and `Strict-Transport-Security`.
- **Sanitization & Database Access:** `dompurify` is included for DOM sanitization where HTML is handled, and Supabase Row-Level Security guidance is documented in [`SUPABASE_RLS_POLICIES.md`](./SUPABASE_RLS_POLICIES.md).

---

Maintained by **Rishith S Gowda** ([`@rishithsgowda13`](https://github.com/rishithsgowda13)).
