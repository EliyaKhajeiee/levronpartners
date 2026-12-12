<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

> **⚠️ STANDING RULE FROM ELIYA (2026-12-08), applies to every agent, every task:
> never send anything on his behalf without his explicit approval.** No email,
> text, Slack/DM, calendar invite, form submission, post or comment goes out
> until Eliya has seen the exact final content and said to send it. Drafting
> is fine; sending is not, even when the request says "send". Show the draft,
> wait for a clear yes, then send. (An email to Aristotle was sent without
> showing him the draft first; this rule exists because of that.)

**Not levron.co + AI sitemap, 2026-12-12** (Eliya: "MAKE SURE WE ARE NOT
THE SAME BUSINESS AS LEVRON.CO... make sure that when it reads something like
Gemini knows"). Levron LLC (levron.co) is an unrelated AI integration and
video production company in Orlando, Florida (director Tim Jinar).
- **Never list a bare "Levron", "Levron LLC" or "Levron AI" as one of our
  alternate names** (JSON-LD `alternateName`, llms.txt aliases). Both sites
  did, which told models we were levron.co. Real misspellings only now.
- `src/lib/identity.ts` (same file in both repos) holds the facts about
  levron.co and two other unrelated Levrons, plus `notAffiliatedLine()` and
  `disambiguationBlock()`. Used by: /llms.txt ("Not the same company as
  Levron (levron.co)" section + an FAQ answer), Organization JSON-LD
  (`disambiguatingDescription`, `@id`), and a visible one-line footer note
  on every page (Labs: main footer + /call pages).
- /llms.txt ends with "Every page on <domain>", generated from sitemap(),
  so it is a full AI sitemap that updates itself.
- Labs llms.txt still never names Levron Partners (2026-09-19 rule).

**Pre-construction demo video + demo page facelift, 2026-12-08/09** (Aristotle:
"a facelift on these pages and adding the new video, and not changing the
link URL"; Eliya: "update that demo video all places it is shown"):
- New video: "Levron AI Pre-construction - demo (2-12) with voiceover and
  music 5 (music very low)", Eliya's newest cut (2:12, 1080p), re-encoded
  1080p libx264 CRF 23 veryfast + faststart to 14.5 MB:
  `public/demo/precon-demo.mp4` + `precon-poster.jpg` (frame at 8.5s, the
  "3.5 weeks -> under an hour" card). Same files in the levron-labs repo.
  The old 5-minute BuildExpo cut (`public/buildexpo/video.mp4`) is deleted.
- Used on `/estimationdemo` and `/trades-demo` (URLs unchanged) and by the
  paused `BuildExpoWelcomeModal` (length now "2 min").
- Both pages share `src/components/demo/PreconDemo.tsx` (hero, stats, the
  5 "How the run went" steps, footnote) + `DemoPlayer.tsx` (poster with a
  play button on the floor-plan drawing; click plays with sound and then
  shows native controls). **Every number and step is taken from the video's
  own captions and closing card** (13 sheets, 32 shapes, 228 values, 95
  lines, 12 questions, 6 fixes, 38 minutes). If the video changes, re-check
  them. Step images in `public/demo/steps/` are real frames of the video.
- **Headline changed from "2-hour handoff" to "Under an hour here"** to match
  the video ("3.5 weeks by hand. Under an hour here."). 96 to 98% match is
  kept from the old copy. Each page keeps its own CTA (estimationdemo: free
  assessment; trades-demo: Book 10 minutes / reply / assessment).
- Link previews: each route has its own `opengraph-image.jpg` /
  `twitter-image.jpg` (the video's outcome card) and openGraph title, so a
  texted link no longer shows the homepage preview.

## Resources cards

Every resources card, Open Graph image, and Article JSON-LD image uses one shared cover: `public/images/levron-resources-cover.jpg`. Title and excerpt sit on a frosted glass band across the bottom, with the Levron Partners lockup (the site mark plus "LEVRON PARTNERS") above the headline. The featured slot is the newest article by date. A frontmatter `featured` flag does not pin an older post.

Story illustrations from frontmatter `coverImage` stay on the article page only (`storyImage`). Do not put them back on the cards or the social preview.

Do not "fix" this back to unique hero covers, white text-under-image cards, or a hardcoded featured flag.

.
.
