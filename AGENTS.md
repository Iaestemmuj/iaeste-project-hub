<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Sign-in goes through `src/services/authService.ts` only (`login`, `logout`, `getCurrentUser`, `onAuthChange`); pages and components never call a provider. Why: the mock provider will be replaced by the owner's existing Firebase project via `setAuthAdapter()`.
- Offers are read and written through `src/services/offersService.ts` only; the seed is `src/data/offers.ts`. Why: the local adapter will be replaced by Firestore via `setOffersAdapter()`.
- Do not use Lovable Cloud or Supabase for sign-in or data. Why: the owner's accounts already live in Firebase; config comes from `VITE_FIREBASE_*` env vars read in `src/lib/firebase.ts`, never hard-coded.
- Routing is TanStack Router (fixed by the stack, React Router is not available); logged-in pages live under `src/routes/_authenticated/` and are guarded by `ProtectedRoute`.
- Animation uses `framer-motion`; background blobs and loaders are CSS transforms only (no filter blur on moving elements). Why: the portal must stay smooth on phones.
