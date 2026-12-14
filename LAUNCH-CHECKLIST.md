# Launch checklist

This file is the central list of missing business details and launch decisions. The local site is a preview.

## Information to supply

- [ ] Confirm the business name, trading details and primary HTTPS domain.
- [ ] Supply public email, telephone, hours and any approved WhatsApp and social links.
- [ ] Confirm weekly, fortnightly, one-off and multi-dog offerings. Review wording about garden access, bins and how visits are arranged.
- [ ] Add actual towns, villages, exact postcode districts, status and local copy. Test district boundaries and partial coverage.
- [ ] Decide whether to keep enquiry-only pricing or enter verified rates and rules in pence. Never release demo mode.
- [ ] Supply genuine founder details and a cleared photo if wanted. The founder section stays hidden without the story. Review the story, local values and Biscuit’s name.
- [ ] Approve or replace the two AI-generated dog images, social graphic, logo and icon. Confirm asset rights and alt text.
- [ ] Review calculator assumptions, quote wording and every FAQ. Keep reviews, social links and blog content off until approved.

## Help and contact

- [ ] Confirm the local coverage summary and the public contact channels. Verify telephone, email, WhatsApp, opening hours and social links on a phone.
- [ ] Review FAQs on surfaces, weather, dogs, locked or unsafe access, suitable bins, missed visits, complaints and any cleaning guarantees. Confirm payment, notice, cancellation and rearrangement terms before adding specifics.
- [ ] Decide who handles each message type. Test /contact#booking and /contact#change, conditional fields, limits, validation and privacy copy.
- [ ] Add kind=contact to the same-origin enquiry handler described in CONTENT-GUIDE.md. Test storage, duplicate requests, incomplete receipts, retry, failure and routing. Keep PUBLIC_CONTACT_MESSAGES=false until approved. Enabling it requires PUBLIC_ENQUIRIES=true and PUBLIC_ENQUIRY_PATH, which also enable quotes and interest. Rebuild after changing flags.
- [ ] Verify that no preview messaging, sample contact details or test endpoints remain in a live release. Confirm actual receipt at the destination before inviting customers.

## Commercial and calculator decisions

- [ ] Approve the Regular, One-Off and Big Scoop descriptions and how initial assessment and first visits are quoted.
- [ ] Confirm the minimum viable price, frequency rates, garden supplements and workload review thresholds. Set workload.approved only after approval. The existing numbers are demonstration values.
- [ ] Confirm a process for verifying dog counts, garden areas and access, including mismatches, missed rounds and agreement before extra work. Confirm the initial reset remains independently priced if a subscription ends.
- [ ] Connect the new load and layout fields to the enquiry destination. Reassess all quotes there, including changes to the original description. Test using synthetic details.
- [ ] Approve the quiz examples, estimated ranges, recommendation thresholds and collectible card language. Check the actual sharing sheet on supported phones.

## Before accepting data

- [ ] Replace privacy and terms drafts with reviewed copy and switch their draft flags off. Cover form processing, storage, local session data, interest requests, contacts and retention.
- [ ] Implement and test the enquiry endpoint in CONTENT-GUIDE.md. Configure server-side credentials, validation, anti-spam measures, durable receipt IDs, retries, duplicate suppression and operational monitoring.
- [ ] Confirm who receives and follows up each type of enquiry. Test actual delivery to that destination with authorised test data.
- [ ] Set the same-origin path and enable online enquiries only after the endpoint and privacy information are ready.
- [ ] Test covered, unconfirmed and excluded postcodes. Check invalid input, review edits, drafts, network failure, timeout, retry, repeat taps and the confirmation screen. Check that the interest route sends only the necessary fields.
- [ ] Decide whether analytics are needed and review consent before adding any third party.

## Before release

- [ ] Run installation, type checks, unit tests, production build and QA. Inspect screenshots after changing real content. Update stock preview tests when adopting real business settings.
- [ ] Test on physical iOS and Android devices including keyboard, zoom, menu, focus, assistive technology, reduced motion, PNG downloads and the native sharing sheet over HTTPS.
- [ ] Check the live origin, HTTPS redirects, missing-page handling, caching, canonical URLs, structured data, titles, descriptions, favicon and social card.
- [ ] Set PUBLIC_SITE_URL at production build time. Confirm robots.txt permits indexing, no draft pages appear in the sitemap and the sitemap contains the correct absolute URLs.
- [ ] Confirm the production build contains no sample data, placeholder messages, private credentials or test destinations. Publish only the intended static output and the separate API.
