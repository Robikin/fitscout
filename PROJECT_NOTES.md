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
- [x] Add simulated multi-seller offer comparisons and a dedicated `compare_product_prices` tool.
- [x] Add a backend adapter contract for future live price-provider results, keeping live and simulated offers separate.
- [ ] Select and connect a permitted live product-price provider; no live provider credentials or backend are configured yet.
- [ ] If usage allowance permits, test shoe conversion, shirt-size recommendation and seller-message drafting.
- [ ] Capture screenshots of the working AI conversation and tool calls.
- [ ] Include GitHub username, repository and live demo links in the reply to TensorPass.

## Current limitations
- Product listings and seller offers are fictional sample data; `example.com` URLs are placeholders, not purchase links.
- A live-price adapter is implemented but inactive until a secure backend and permitted retailer/product-data provider are configured.
- Fit profiles are stored in the current browser's localStorage.
- Seller messages are generated as drafts only and are never sent.
- AI Connect availability and usage limits depend on TensorPass.
