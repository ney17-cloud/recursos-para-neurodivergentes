<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Product and category content lives only in `src/data/catalog.ts`; UI reads from it so new products need no component changes.
- Waitlist, suggestions and click tracking insert into Lovable Cloud tables via `src/lib/leads.ts`; tables are insert-only for visitors (no public reads) to protect emails.
- Product pages are `/recursos/$slug`; payments are not integrated yet — add a provider later and gate by `status === "available"`.
- Uploaded brand logos are referenced through Lovable Assets JSON pointers; the favicon stays a real ICO file so browser icon requests work directly.

- Render regular and launch prices through the shared ProductPrice component, sourced only from the catalog, so listing and detail prices remain consistent.
- Use the shared site-shell utility for wide landing-page sections; keep long prose constrained within it for comfortable reading.
- Waitlist signups are also POSTed (no-cors, JSON {recurso, correo}) to the owner Google Apps Script via `src/lib/apps-script.ts`; the Cloud insert stays as the backup copy.
- AI catalog recommendations run in a validated server function through Lovable AI Gateway; match returned slugs back to the catalog and never persist visitor descriptions.
