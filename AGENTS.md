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

- Shared testimonials use a native carousel of existing review excerpts; do not imply live Google synchronization or third-party verification without a connected provider.

- Keep `.env` tracked: it holds only publishable Supabase values and builds (Vercel included) read it; all other env files are gitignored and private keys live only in host settings.
