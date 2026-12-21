/**
 * Crawlers the apex robots.txt turns away. modules/sitemap-index.ts writes one
 * `Disallow: /` group per entry, and scripts/verify-shell.mjs fails the build
 * if an entry loses its group or if any group ever names a search crawler.
 *
 * Added after the Hobby CDN-request overage of 2026-11-23. Each entry costs
 * requests and sent zero visits in 30 days of referrer data, and any request
 * under a game path is billed twice: once on the shell's rewrite hop and once
 * on the game. The apex robots.txt is the only one crawlers read for the whole
 * domain, game paths included (RFC 9309 §2.3).
 *
 * - PetalBot is Huawei's crawler for Petal Search, Huawei Assistant and Petal
 *   AI Search. It was the busiest crawler, at about 1.1k apex requests a day.
 * - The SEO-tool crawlers feed third-party backlink and keyword databases.
 *   Google and Bing do not read them for rankings. AhrefsBot also feeds
 *   Ahrefs' small Yep search engine. Each tool's site-audit crawler is a
 *   separate token (AhrefsSiteAudit, SiteAuditBot, rogerbot, SEBot-WA) and
 *   stays on `*`, so audits of this site keep working.
 * - Amazonbot is Amazon's product and AI-training crawler. Alexa's search
 *   crawlers, Amzn-SearchBot and Amzn-User, are separate tokens and stay on `*`.
 * - Bytespider crawls for ByteDance's Toutiao Search and AI. It is known to
 *   ignore robots.txt, which leaves it to the firewall.
 * - meta-externalagent is Meta's AI crawler. Meta's crawler page says it
 *   crawls "for use cases such as training foundation AI models or improving
 *   products by indexing content directly". It was the busiest bot here, with
 *   33.7k shell requests in the 30 days to 2026-12-20 (3x ClaudeBot). It came
 *   in bursts: 17.3k page requests in 8 hours on 2026-11-24, the day the team
 *   was paused for the overage. Since December it renders pages in a browser,
 *   so a visit can also pull the game's fonts, scripts, replays.json and
 *   analytics beacon. It spreads over 100+ IPs, so the per-IP rate limit
 *   barely touches it, and meta.ai sent 0 referred visits. Meta documents this
 *   group as the opt-out and caches robots.txt for up to 24 hours. The
 *   firewall's crawler rule ("Challenge scrapers and disallowed crawlers")
 *   challenges the same token. Meta's other crawlers are separate tokens and
 *   stay on `*` (see below).
 *
 * Deliberately NOT listed, so they fall through to `User-agent: *`:
 * - Search crawlers: Googlebot and its variants, Bingbot (which also feeds
 *   DuckDuckGo, Yahoo and Ecosia), Applebot, DuckDuckBot, YandexBot and
 *   SeznamBot.
 * - AI search and answer fetchers: OAI-SearchBot, ChatGPT-User, PerplexityBot,
 *   Perplexity-User, Claude-SearchBot, Claude-User, DuckAssistBot,
 *   Amzn-SearchBot, Amzn-User, ExaSearchBot and KeenableBot. Also Meta's
 *   meta-webindexer (Meta AI search; Meta says allowing it "helps us cite and
 *   link to your content in Meta's AI products") and meta-externalfetcher
 *   (links a user asks Meta AI about).
 * - Meta-ExternalAds, Meta's advertising crawler (0 requests in 30 days).
 * - AI-training crawlers GPTBot, ClaudeBot and CCBot. Opting out of AI
 *   training is a content decision, not a cost one. Each crawls from a few
 *   IPs, so the firewall's per-IP rate limit ("Rate limit page routes per
 *   IP") caps their bursts.
 *   ClaudeBot is the busiest of them: about 10k requests in the 30 days to
 *   2026-12-20, and 2.2k a day since 12-18. meta-externalagent is listed above
 *   because its volume arrives from 100+ IPs.
 * - Baiduspider, a search engine that sends real volume and no referrals
 *   (~190 billed requests in the 11.5-hour log window this list was first
 *   built from). Blocking it is the owner's call.
 * - Link-preview fetchers (facebookexternalhit, Twitterbot, Discordbot,
 *   Slackbot). Blocking them breaks shared-link previews.
 *
 * robots.txt is advisory, and crawlers re-read it on their own schedule
 * (within a day for most). A scraper that ignores it is the firewall's job.
 *
 * This file may never import anything: scripts/verify-shell.mjs imports it
 * with Node's own type stripping, which does not resolve extensionless
 * relative specifiers. It is the same rule as lib/changelog.ts.
 */
export const BLOCKED_CRAWLERS: readonly string[] = [
  'PetalBot',
  // SEO tools
  'AhrefsBot',
  'SemrushBot',
  'MJ12bot',
  'DotBot',
  'BLEXBot',
  'DataForSeoBot',
  'Barkrowler',
  'SERankingBacklinksBot',
  // product, AI and non-English-search crawlers with no visitors here
  'Amazonbot',
  'Bytespider',
  // Meta's AI crawler only: facebookexternalhit (link previews) and
  // meta-webindexer (Meta AI search) stay on `*`
  'meta-externalagent',
];
