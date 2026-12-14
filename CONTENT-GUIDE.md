# Editing scoop.

Start the development server as described in [README.md](README.md). Use a UTF-8 editor. Keep quote marks, commas and stable IDs when changing TypeScript values. Save to preview and run the checks before building. Environment changes require a server restart and a fresh production build.

## Where to edit

| File | Controls |
| --- | --- |
| `src/config/business.ts` | Name including final dot, summary, optional areaSummary, telephone, email, WhatsApp, opening hours, social links and approved reviews |
| `src/config/features.ts` | Pricing page, enquiry and contact switches, WhatsApp, reviews, calculator, postcode checks and future blog articles |
| `src/config/pages.ts` | Page titles, descriptions and navigation order |
| `src/content/enquiry.ts` | Area, pricing, preview and quote reassurance text |
| `src/content/home.ts` | Two headline lines, introduction, ticker, editorial introduction, benefits, pricing prompt, section headings and closing CTA |
| `src/config/services.ts` | Service options, visibility, descriptions, garden definitions, homepage service tickets and bin wording |
| `src/content/visit.ts` | Five illustrated chapters, booking guidance and preparation checklist |
| `src/config/coverage.ts` | Supported places, district matching and local information |
| `src/config/pricing.ts` | Mode, illustrative and actual rates, assessment limits and draft scope rules |
| `src/config/calculator.ts` | Quiz options, example weights, garden share, time units, award titles, artwork and annual thresholds |
| `src/content/about.ts` | Story, purpose, founder paragraph, local values and mascot introduction |
| `src/content/faqs.ts` | Stable fragment IDs, topics, answers, keywords, shortcuts, links and homepage highlights |
| `src/utils/faq.ts` | Synonym groups and search token matching |
| `src/content/contact.ts` | Enquiry types, optional fields, guidance, input limits, messages and reassurance |
| `src/content/closing.ts` | Closing strips by route, including headline, supporting line, artwork and destination |
| `src/content/legal.ts` | Privacy and terms titles, paragraphs and draft flags |
| `src/config/assets.ts` | Imports and alternative text for dog, garden and founder photography |
| `src/styles/tokens.css` | Brand colours, type families, borders, spacing, shadows, press timing |
| `src/assets/stickers.ts` | Vector palette, dog expressions and reusable graphics |
| `src/content/articles.ts` | Optional location, service or blog detail pages |
| `.env.example` | Public build settings. Copy to .env for development overrides |

Keep the two hero lines short. Recheck the smallest screen and footer if changing the wordmark. For a new brand, also replace the favicon and sharing image. One-off interface prompts live in the corresponding Astro page or component. Shared navigation, organisation metadata and footer live in `src/layouts/Base.astro`.

## Contact, reviews and photography

Blank contact fields are hidden. The contact page and footer use the same list of channels. The optional areaSummary links to the areas page. Use only confirmed local information. Use a readable UK phone number. Enter WhatsApp in international digits including 44 and enable `whatsapp`. For social links add objects with `label` and an HTTPS `url`. For approved reviews add `author` and `quote` pairs and enable `reviews`. Only use quotes with permission.

The two PNG originals in `src/assets/` are AI-generated brand images. They do not depict customers, founders or actual visits. The retriever needs a transparent background and a square crop with the chest meeting the lower edge. The garden image works best in landscape. Astro generates responsive AVIF files. To add a founder image, import a local file in assets.ts and change `founders` from null to an object containing `src` and descriptive `alt`. Add the founder text separately. Replace `public/share.jpg` with a 1200 by 630 branded preview when updating the hero. The favicon is `public/icon.svg`. Fontsource packages include their licences and serve fonts locally.

## Help centre

Maintain each answer once in src/content/faqs.ts. Keep the ID stable for links such as /faqs#where-poo-goes. Use the topic keys in that file. Empty topics are omitted. Edit highlights for the homepage and shortcuts for the quick links. The optional show condition controls visibility when services change. Keep shared collection and access wording in src/config/services.ts. Review draft rules in src/config/pricing.ts before changing prices or promising extra work.

Search runs in the browser and does not record queries. Synonyms share a search term. A result must match each significant word across the question, answer, topic or keywords. Escape clears the search. Enter focuses the first match or the empty-state reset. Use Reset filters to clear the topic too.

## Services and pricing

Set each service’s `enabled` boolean. Keep at least one frequency available. The multi-dog link sets two dogs initially and lets the customer choose frequency. The pricing switch controls page visibility. Leave it on to show the enquiry configurator.

- `enquiry` shows a personal quote prompt. This is the default.
- `demo` uses the labelled, fictional values in `demo` for local testing.
- `live` requires your own `live` object with the same fields. Enter whole pence, including zero for any free supplement. An absent or invalid rate falls back to an enquiry.

For eligible visits the price is the higher of the minimum and the frequency base plus the extra dog and garden supplements. Supply minimum in pence. Live prices also require workload.approved to be true. Leave it false until the owner confirms the figures and scope terms.

The draft rules flag more than six dogs or more than 42 dog-days per maintenance round for review. Dog-days are the number of dogs multiplied by the days between visits. These are provisional commercial limits. Unknown or complex access and additional areas also require review. A one-off estimate requires a recent or light build-up. A recurring estimate refers to future maintenance only. Existing or missed work needs separate assessment. The Big Scoop is a request for this assessment, not a guaranteed price or an automatic charge.

Confirm the number of dogs, the exact areas, access and condition with the customer before agreeing work. If the description changes, pause and agree any revised scope and cost. An initial reset must be priced independently of how many future visits the customer keeps. No cancellation penalty has been introduced. Enforce these checks in the actual quoting system. Browser selections alone cannot verify the garden or finalise a charge. Adapt the formula in `src/utils/pricing.ts` if the actual business rules differ. Test the three frequencies and all size combinations. The homepage uses one dog and a small garden for its price preview. Review descriptive copy, FAQs and metadata whenever the offering changes.

## Postcode coverage

Add an object to `locations` per place. Set `name`, `kind` (town or village), `districts` (an array of outward codes), `status`, `intro` and `details`. Districts must be complete outward codes, without wildcards. A district must be fully supported before using `covered`. Use `confirm` for partial coverage and `outside` for explicitly excluded districts. Conflicting entries resolve to confirmation. Leave `exhaustive` false until the list is complete. True treats unlisted districts as outside when the list is non-empty.

The checker validates UK postcode format and matches the exact outward code. It cannot establish whether a particular house or postcode exists. No address lookup service is connected. If the coverage feature is off, the quote still asks for a postcode and skips matching.

## Enquiry integration

Implement a same-origin POST handler such as `/api/enquiries` on your chosen host. Store service credentials only on that server. Review the privacy information first. Set `PUBLIC_ENQUIRY_PATH` to the path and `PUBLIC_ENQUIRIES=true` only once the handler works.

`src/integrations/enquiries.ts` sends JSON with a `kind` of `quote` or `interest`, an `answers` object of strings and an `Idempotency-Key` header. Quotes include postcode, dogs, names, garden, access, bin, load, layout, condition, service, customer, email, tel, preferred and extra. Interest requests include only postcode and interest (the email address). Both include an empty website honeypot.

1. Validate field types, lengths, coverage and supported values on the server. Check origin, enforce rate limits, reject populated honeypots and protect the endpoint from abuse.
2. Deduplicate requests by key. Store or durably queue the enquiry before acknowledging it. Return the same receipt for retries of a stored request.
3. Return a 2xx JSON response such as `{"accepted":true,"id":"unique-receipt"}`. Errors, redirects, timeouts, missing IDs and negative acknowledgements keep the form open. Test notification failures and recovery in the actual destination.
4. Document data handling, access and retention. Never log contact details in analytics. The browser saves only dogs, garden size, bin choice and frequency as a tab draft. Passing a postcode from the checker uses a separate session value consumed on opening the quote page.

A 15-second request timeout allows retry with the same key until answers change. Any provider-specific API belongs behind the handler. A static build alone cannot receive enquiries.

## Contact messages

The static Astro build uses the same POST adapter for messages, quotes and interest. It does not include a receiving server. On Vercel, supply the same-origin handler separately, for example as a function on the site at /api/enquiries. Keep provider credentials and delivery logic there. A public build variable must never contain a secret.

1. Implement kind=contact alongside quote and interest. Validate the type against src/content/contact.ts. The answers contain customer (80 characters), email (254), type, message (1,500) and the empty website honeypot. Regular and one-off questions can include postcode (10, normalised when present). Booking and change requests can include reference (60). The visible optional field can be blank. Hidden conditional fields are omitted. Do not interpret a message as a booking, cancellation or service change.
2. Use the same receipt, validation, idempotency and retry contract described above. Confirm a durable receipt before responding. A failed delivery keeps the entries in memory on the current page. No contact draft or analytics payload is stored. A retry of unchanged answers uses the same key.
3. After approval and isolated testing, configure PUBLIC_ENQUIRY_PATH with the same-origin path and set PUBLIC_ENQUIRIES=true and PUBLIC_CONTACT_MESSAGES=true in the intended build environment. Rebuild. The first switch also controls quote and interest intake. Leave the second false to accept those while keeping messages in preview. Missing switches or an invalid path keep contact in preview. To switch off intake, also disable acceptance at the handler.
4. Check /contact#booking and /contact#change. Verify receipt, delivery to the right person and error recovery with authorised sample details. Contact channels and opening hours can be configured independently.

## Calculator, analytics and future pages

The calculator uses user estimates and the defaults in calculator.ts. Size controls the example grams unless overridden. Annual totals, average months and conversions are defined in `src/utils/calculator.ts`. Certificate generation and sharing use local browser APIs. The calculator passes the dog count and applicable service and initial assessment selections to the quote form. It never sets prices. Names stay on the device. The estimate in src/utils/garden.ts applies garden share to production and shows a configurable weight range. The usual cleaning interval and actual uncollected days are separate views, never summed. Blank backlog means unknown. The five illustrated card tiers use annual garden kilograms and must be ordered from zero upwards. Use the size average for mixed households. Adjust assumptions, quiz options and awards in src/config/calculator.ts. Review the explanatory text on the calculator page if changing the options.

Event names live in `src/integrations/analytics.ts`. The window event `scoop:event` carries only `detail.name`. No external collector or analytics script is enabled. Avoid sending page query strings or form fields to analytics.

For a substantive new page add an article with `section` set to areas, services or blog, a unique lower-case URL slug, title, description and a paragraphs array. The route template creates /areas/[location], /services/[service] or /blog/[article] with metadata, a footer link and a sitemap entry. Blog articles also require the blog flag. Keep the list empty until real content is ready.
