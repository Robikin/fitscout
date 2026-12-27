# FitScout — Universal Fit Shopping Assistant

A portfolio prototype demonstrating **TensorPass AI Connect** in a cross-store shopping assistant concept.

FitScout helps a shopper describe what they need, reuse a locally saved fit profile, translate international shoe sizes, compare sample product listings and draft questions for sellers.

> **Important:** This is a concept/demo, not a live shopping service. Product data is fictional sample data. It does not access Amazon or other retailer accounts, scrape live listings, send seller messages or place orders.

## Why this project uses AI Connect

FitScout uses TensorPass's documented Web Components integration:

- Loads `@tensorpass/aiconnect-elements` from jsDelivr.
- Renders the official `<aiconnect-chat>` component.
- Supplies the component with a custom `tools` object implementing `listTools()` and `callTool()`, a documented option for static sites that do not expose an MCP server.
- Gives the visitor's AI model tools for product search, fit-profile lookup, shoe-size conversion, shirt-size recommendations and seller-message drafting.

The model runs through the visitor's AI account / AI Wallet flow provided by TensorPass AI Connect. FitScout does not embed a separate provider API key.

## Features

1. **Natural-language shopping** — search the demonstration catalogue by use case, keywords, category, features and maximum price.
2. **Universal Fit Profile** — save clothing measurements, shoe sizing system, shoe size, foot width and fit preferences in browser `localStorage`.
3. **International shoe-size translation** — approximate EU, US men's, US women's, UK and Japanese/CM conversions, with explicit caveats.
4. **Measurement-aware clothing sizing** — compare body measurements against the sample shirt's garment-measurement chart, with a simple ease allowance.
5. **Seller-message drafts** — create a question or price-request draft for the shopper to review and send manually. No live seller messaging is performed.
6. **Seller price comparison demo** — each sample product has multiple simulated seller offers, sorted from lowest to highest, with clearly marked example.com demonstration URLs. A dedicated `compare_product_prices` tool returns the lowest sample offer first.
7. **Live price provider adapter** — the comparison tool can call a separately hosted backend when `window.FITSCOUT_PRICE_API_URL` is configured. The backend must return `{ offers: [{ seller, price, currency, url, source }] }`. Live offers are kept separate from simulated offers.
8. **Privacy-first demo profile** — measurements stay in the current browser; there is no profile backend.

## Run locally

Requirements: Node.js is not needed for this static version.

1. Download or clone this repository.
2. Open `index.html` in a browser, or serve the folder with a local static server.
3. For example, with Python installed:

   ```bash
   python -m http.server 8000
   ```

4. Visit `http://localhost:8000`.

The fit-profile form and sample catalogue are usable immediately. The AI Connect chat needs a site key.

## Configure TensorPass AI Connect

1. Register your public site domain in [TensorPass — Your sites](https://plan.tensorpass.app/sites).
2. Create a site key for that domain.
3. Put the public key in the AI Connect script's `data-site-key` attribute in `index.html`.
4. Deploy the page to the registered domain and open it in a browser.
5. Test the AI chat using a TensorPass-supported session or access method.

This repository's deployed demo uses the public domain `robikin.github.io`. The site key is public by design and is embedded in the page. Do not put private API keys, passwords or other secrets in browser code. AI availability and free usage limits are controlled by TensorPass.

## Try these prompts

- “Find wide-fit walking shoes under $80 and compare seller prices. Show me the cheapest offer first.”
- “I wear EU 43. What is the approximate UK, US men's and Japanese equivalent?”
- “Use my fit profile to find the best shoe match.”
- “My chest is 104 cm and I prefer a relaxed fit. What size does the sample shirt chart suggest?”
- “Draft a message asking whether the seller would accept $65 for the Northline Everyday Walker.”

## Tool reference

| Tool | Purpose |
|---|---|
| `search_products` | Search fictional sample listings and return simulated seller offers |
| `compare_product_prices` | Sort sample seller offers by price; optionally retrieve live offers from a configured backend |
| `get_fit_profile` | Read the saved local fit profile |
| `convert_shoe_size` | Approximate international shoe conversion |
| `recommend_shirt_size` | Match measurements to a sample garment chart |
| `draft_seller_message` | Draft, but never send, a seller message |

## Known limitations and next steps

- The shoe-size tables are deliberately approximate and need to be checked against reliable, brand-specific size charts before real-world use.
- A production version would need authorized retailer APIs or permitted browser integrations, normalized product attributes, brand-specific fit data and clear source links.
- Real seller messaging would require platform permission, authenticated user accounts, explicit approval before sending and a record of the seller's reply.
- A production fit profile should include export, edit and delete controls, encryption where appropriate, clear consent and a way to avoid sharing measurements with sellers.
- A production MCP-backed version could move these tools to a server and expose them through Streamable HTTP MCP. This demo uses TensorPass's documented in-page custom-tools interface to keep the prototype easy to run.

## Project status

Portfolio prototype. The AI Connect component, deployed site key and documented custom-tools interface are included. Live AI availability depends on TensorPass session eligibility and usage limits.
