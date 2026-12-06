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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->
- The signature character (Eternal Phoenix) is one master artwork: <Keeper> (hero/origin/closing), <PhoenixCompanion> (travels between data-phoenix sections) and <FlightJourney> (sideways 5D chapter) all live in src/components/keeper and share LivePhoenix (transparent wing-beat video; Safari/touch devices get the same loop as an animated image, with a still glide image before detection and as video poster) — one character for every appearance.
- All site copy lives in src/content/site.ts; division/industry/service pages are $slug templates reading it, and the sitemap is generated from it — add an entry, never a new page file.
- Every indexable route builds its head with pageHead() from src/lib/seo.ts (title, description, canonical, social tags, breadcrumb + JSON-LD) so SEO stays consistent.
- Homepage services use the split-screen <SplitServices> (src/components/site): copy from site.ts divisions, display titles mapped per slug inside the component, art from PROOF in src/components/site/proof.ts.
- The homepage companion is scroll-scrubbed: keeper/journey.ts maps measured section geometry to one edge resting place per data-phoenix key (STOPS) and interpolates between them, merging into the hero, 5D and closing birds via hidden stops — so it always moves with the reader, never needs a reserved page margin, and unknown keys are ignored instead of sending it off-screen. Edge clearance accounts for the full 150%-wide flying artwork plus glow, not just the perched body, to prevent clipped feathers.
