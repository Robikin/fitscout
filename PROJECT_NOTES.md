# TensorPass application project notes

## What this demonstrates
- Integrates the official TensorPass AI Connect Web Component.
- Uses the documented custom-tools interface for a static site.
- Keeps product data and fit calculations in site-owned tools, while the visitor's AI account reasons over tool results.
- Shows a practical use case: cross-store product discovery and international fit translation.

## Honest scope
This is a working front-end prototype with fictional product data and local profile storage. It is not a browser extension and does not yet search Amazon or other live marketplaces. It does not send messages or purchase items. Those integrations require platform-approved access and additional engineering.

## Before sharing with TensorPass
- [x] Add a site key for the deployed public domain.
- [x] Publish the repository and GitHub Pages demo.
- [x] Verify that AI Connect responds and successfully calls product search and fit-profile tools.
- [ ] If usage allowance permits, test shoe conversion, shirt-size recommendation and seller-message drafting.
- [ ] Capture screenshots of the working AI conversation and tool calls.
- [ ] Include GitHub username, repository and live demo links in the reply to TensorPass.

## Current limitations
- Product listings are fictional sample data; there is no live retailer search.
- Fit profiles are stored in the current browser's localStorage.
- Seller messages are generated as drafts only and are never sent.
- AI Connect availability and usage limits depend on TensorPass.
