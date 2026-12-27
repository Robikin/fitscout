const PRODUCTS = [
  {id:"shoe-northline",name:"Northline Everyday Walker",category:"Footwear",use:"walking",price:74,currency:"USD",width:"wide",sizes:["EU 40","EU 41","EU 42","EU 43","EU 44","EU 45"],features:["wide toe box","cushioned","everyday comfort"],description:"A daily walking shoe with a roomy toe box and cushioned midsole. Sample listing only.",offers:[{seller:"Demo Store A",price:74,currency:"USD",url:"https://example.com/fitscout-demo/northline-a"},{seller:"Demo Store B",price:69,currency:"USD",url:"https://example.com/fitscout-demo/northline-b"},{seller:"Demo Store C",price:79,currency:"USD",url:"https://example.com/fitscout-demo/northline-c"}]},
  {id:"shoe-strideflex",name:"StrideFlex Road 2",category:"Footwear",use:"running",price:92,currency:"USD",width:"standard",sizes:["EU 40","EU 41","EU 42","EU 43","EU 44"],features:["lightweight","neutral running","breathable"],description:"A lightweight neutral road-running shoe in standard width. Sample listing only.",offers:[{seller:"Demo Store A",price:92,currency:"USD",url:"https://example.com/fitscout-demo/strideflex-a"},{seller:"Demo Store B",price:88,currency:"USD",url:"https://example.com/fitscout-demo/strideflex-b"}]},
  {id:"shirt-oxford",name:"Form & Field Oxford",category:"Clothing",use:"shirt",price:48,currency:"USD",offers:[{seller:"Demo Store A",price:48,currency:"USD",url:"https://example.com/fitscout-demo/oxford-a"},{seller:"Demo Store B",price:44,currency:"USD",url:"https://example.com/fitscout-demo/oxford-b"}],chart:{S:{chest:96,waist:88},M:{chest:102,waist:94},L:{chest:108,waist:100},XL:{chest:116,waist:108},XXL:{chest:124,waist:116}},features:["cotton","relaxed fit","button-down"],description:"A cotton Oxford shirt. Chart values are garment measurements in centimetres, not body measurements."},
  {id:"pants-chino",name:"Daily Utility Chino",category:"Clothing",use:"trousers",price:56,currency:"USD",offers:[{seller:"Demo Store A",price:56,currency:"USD",url:"https://example.com/fitscout-demo/chino-a"},{seller:"Demo Store B",price:52,currency:"USD",url:"https://example.com/fitscout-demo/chino-b"}],sizes:["W30 L30","W32 L30","W34 L32","W36 L32"],features:["cotton blend","straight leg","belt loops"],description:"Trousers labelled by waist and inseam in inches."},
  {id:"ring-arc",name:"Arc Minimal Band",category:"Accessories",use:"ring",price:32,currency:"USD",offers:[{seller:"Demo Store A",price:32,currency:"USD",url:"https://example.com/fitscout-demo/ring-a"},{seller:"Demo Store B",price:29,currency:"USD",url:"https://example.com/fitscout-demo/ring-b"}],sizes:["US 6","US 7","US 8","US 9","US 10","US 11"],features:["stainless steel","minimal","inner circumference chart"],description:"Ring sizes use US labels; ask for the inner circumference in millimetres to verify."},
  {id:"bag-transit",name:"Transit Day Pack",category:"Accessories",use:"bag",price:65,currency:"USD",offers:[{seller:"Demo Store A",price:65,currency:"USD",url:"https://example.com/fitscout-demo/bag-a"},{seller:"Demo Store B",price:61,currency:"USD",url:"https://example.com/fitscout-demo/bag-b"}],sizes:["18 L"],features:["commuter","lightweight","water-resistant"],description:"A compact 18-litre everyday backpack. Sample listing only."}
];

const SIZE_MAP = {
  "EU": { "38": {US_M:"5.5-6",US_W:"7-7.5",UK:"5-5.5",JP:"24"}, "39":{US_M:"6.5-7",US_W:"8-8.5",UK:"6-6.5",JP:"24.5"}, "40":{US_M:"7-7.5",US_W:"8.5-9",UK:"6.5-7",JP:"25"}, "41":{US_M:"8-8.5",US_W:"9.5-10",UK:"7-7.5",JP:"26"}, "42":{US_M:"8.5-9",US_W:"10-10.5",UK:"8-8.5",JP:"26.5"}, "43":{US_M:"9.5-10",US_W:"11-11.5",UK:"9-9.5",JP:"27.5"}, "44":{US_M:"10-10.5",US_W:"12-12.5",UK:"9.5-10",JP:"28"}, "45":{US_M:"11-11.5",US_W:"13-13.5",UK:"10.5-11",JP:"29"} },
  "US_M": {"7":{EU:"40",UK:"6-6.5",JP:"25"}, "8":{EU:"41-42",UK:"7-7.5",JP:"26"}, "9":{EU:"42-43",UK:"8-8.5",JP:"27"}, "9.5":{EU:"43",UK:"9",JP:"27.5"}, "10":{EU:"43-44",UK:"9-9.5",JP:"28"}, "11":{EU:"45",UK:"10-10.5",JP:"29"}},
  "US_W": {"7":{EU:"37-38",UK:"4.5-5",JP:"24"}, "8":{EU:"38-39",UK:"5.5-6",JP:"25"}, "9":{EU:"39-40",UK:"6.5-7",JP:"26"}, "10":{EU:"41-42",UK:"7.5-8",JP:"27"}, "11":{EU:"42-43",UK:"8.5-9",JP:"28"}},
  "UK": {"6":{EU:"39-40",US_M:"7",US_W:"8.5",JP:"25"}, "7":{EU:"41",US_M:"8",US_W:"9.5",JP:"26"}, "8":{EU:"42",US_M:"9",US_W:"10.5",JP:"27"}, "9":{EU:"43",US_M:"10",US_W:"11.5",JP:"27.5"}, "10":{EU:"44-45",US_M:"11",US_W:"12.5",JP:"28.5"}},
  "JP": {"25":{EU:"40",US_M:"7-7.5",US_W:"8.5-9",UK:"6.5-7"}, "26":{EU:"41",US_M:"8-8.5",US_W:"9.5-10",UK:"7-7.5"}, "27":{EU:"42-43",US_M:"9",US_W:"10.5-11",UK:"8-8.5"}, "27.5":{EU:"43",US_M:"9.5-10",US_W:"11-11.5",UK:"9"}, "28":{EU:"44",US_M:"10-10.5",US_W:"12",UK:"9.5-10"}}
};

const PROFILE_KEY = "fitscout_profile_v1";
const byId = (id) => document.getElementById(id);
const readProfile = () => {
  try { return JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}"); }
  catch { return {}; }
};
const profileFields = ["profileName","fitPreference","chest","waist","hip","inseam","shoeSystem","shoeSize","footWidth","shoeUse"];

function currentProfile() {
  const p = {};
  for (const id of profileFields) {
    const el = byId(id);
    if (!el) continue;
    p[id] = el.value.trim();
  }
  return p;
}
function profileSummary() {
  const p = readProfile();
  const labels = {chest:"chest cm",waist:"waist cm",hip:"hip cm",inseam:"inseam cm"};
  const values = [];
  if (p.shoeSize) values.push(`shoe size ${p.shoeSize} ${p.shoeSystem || "unspecified system"}`);
  if (p.footWidth && p.footWidth !== "unknown") values.push(`${p.footWidth} feet`);
  if (p.fitPreference) values.push(`${p.fitPreference} clothing fit`);
  for (const [key,label] of Object.entries(labels)) if (p[key]) values.push(`${label}: ${p[key]}`);
  if (p.shoeUse) values.push(`shoe use: ${p.shoeUse}`);
  return values.length ? values.join("; ") : "No fit profile saved yet.";
}
function hydrateProfile() {
  const p = readProfile();
  for (const id of profileFields) if (p[id] !== undefined && byId(id)) byId(id).value = p[id];
  if (Object.keys(p).length) byId("profileStatus").textContent = "Profile loaded from this browser";
}
function saveProfile() {
  const p = currentProfile();
  localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
  byId("profileStatus").textContent = "Saved in this browser ✓";
}
function clearProfile() {
  localStorage.removeItem(PROFILE_KEY);
  for (const id of profileFields) if (byId(id)) byId(id).value = "";
  byId("fitPreference").value = "regular";
  byId("shoeSystem").value = "EU";
  byId("footWidth").value = "unknown";
  byId("shoeUse").value = "everyday";
  byId("profileStatus").textContent = "Profile cleared";
}

function normalizeSystem(system) {
  const aliases = {"US":"US_M","US MEN":"US_M","US MEN'S":"US_M","US WOMEN":"US_W","US WOMEN'S":"US_W","JAPAN":"JP","CM":"JP","JAPANESE":"JP"};
  const s = String(system || "").trim().toUpperCase();
  return aliases[s] || s;
}
function convertShoeSize(size, fromSystem) {
  const from = normalizeSystem(fromSystem);
  const raw = String(size).trim().replace(/^(EU|US|UK|JP|CM)\s*/i,"");
  const table = SIZE_MAP[from];
  if (!table) return {error:`Unsupported source system: ${fromSystem}. Use EU, US_M, US_W, UK or JP.`};
  const match = table[raw];
  if (!match) return {error:`No sample conversion is available for ${raw} ${from}. Try a nearby standard size or check the brand's own size chart.`};
  return {input:{size:raw,system:from},approximateEquivalents:match,warning:"Approximate adult shoe-size conversion only. Brands, lasts, gender sizing and regional standards vary. JP values are approximate foot-length centimetres; verify the retailer's own chart and product fit."};
}

function searchProducts({query="",category="",maxPrice=null,requiredFeatures=[]}={}) {
  const q = String(query || "").toLowerCase();
  const features = Array.isArray(requiredFeatures) ? requiredFeatures.map(x=>String(x).toLowerCase()) : [];
  return PRODUCTS.filter(p => {
    const text = [p.name,p.category,p.use,p.description,...p.features,...(p.sizes||[])].join(" ").toLowerCase();
    return (!q || q.split(/\s+/).filter(Boolean).some(word => text.includes(word))) &&
      (!category || p.category.toLowerCase() === String(category).toLowerCase()) &&
      (maxPrice === null || maxPrice === undefined || p.price <= Number(maxPrice)) &&
      features.every(f => text.includes(f));
  }).map(p => ({...p,offers:rankOffers(p.offers || []),bestOffer:rankOffers(p.offers || [])[0] || null,priceDataMode:"SIMULATED_DEMO"}));
}

function rankOffers(offers) {
  return [...offers].sort((a,b)=>Number(a.price)-Number(b.price));
}

async function compareProductPrices({productId="",productName=""}={}) {
  const product = PRODUCTS.find(p => (productId && p.id === productId) || (productName && p.name.toLowerCase() === String(productName).toLowerCase()));
  if (!product) return {error:"Product not found. Search the catalogue first and use the exact product ID or name returned."};
  const demoOffers = rankOffers(product.offers || []).map(offer=>({...offer,source:"SIMULATED DEMO DATA",isLive:false}));
  let live = {connected:false,offers:[],note:"No live price provider is configured. These are simulated sample offers, not purchasable listings."};
  const endpoint = window.FITSCOUT_PRICE_API_URL;
  if (endpoint) {
    try {
      const base = String(endpoint).replace(/\/$/,"");
      const response = await fetch(`${base}/offers?productId=${encodeURIComponent(product.id)}`,{headers:{Accept:"application/json"}});
      if (!response.ok) throw new Error(`Price service returned ${response.status}`);
      const payload = await response.json();
      const offers = Array.isArray(payload.offers) ? payload.offers : [];
      live = {connected:true,offers:rankOffers(offers.filter(o=>Number.isFinite(Number(o.price)) && o.url && o.seller).map(o=>({...o,price:Number(o.price),isLive:true,source:o.source || "LIVE PROVIDER"}))),note:"Live provider results. Verify seller, exact variant, shipping, taxes and availability before purchase."};
    } catch (error) {
      live = {connected:false,offers:[],note:`Live price service could not be reached (${error.message}). Showing simulated offers instead.`};
    }
  }
  return {product:{id:product.id,name:product.name},livePriceSearch:live.connected,liveOffers:live.offers,demoOffers,bestDemoOffer:demoOffers[0] || null,disclaimer:live.note};
}

function recommendSizeForShirt(chestCm, waistCm, fitPreference="regular") {
  const shirt = PRODUCTS.find(p=>p.id==="shirt-oxford");
  const ease = fitPreference === "slim" ? 2 : fitPreference === "relaxed" ? 10 : fitPreference === "oversized" ? 16 : 6;
  const targetChest = Number(chestCm) + ease;
  const targetWaist = waistCm ? Number(waistCm) + ease : null;
  const candidates = Object.entries(shirt.chart).map(([size,measurements]) => {
    const chestOk = measurements.chest >= targetChest;
    const waistOk = !targetWaist || measurements.waist >= targetWaist;
    const chestDiff = measurements.chest - targetChest;
    const waistDiff = targetWaist ? measurements.waist - targetWaist : 0;
    return {size,garmentMeasurementsCm:measurements,chestOk,waistOk,score:Math.abs(chestDiff)+Math.abs(waistDiff)};
  }).sort((a,b)=>a.score-b.score);
  const chosen = candidates.find(c=>c.chestOk && c.waistOk);
  return {
    recommendation: chosen ? chosen.size : "No confident match in the sample chart",
    targetGarmentChestCm: targetChest,
    targetGarmentWaistCm: targetWaist,
    candidates: candidates.slice(0,3),
    caveat:"This is a simplified demonstration. Ease allowance, fabric stretch, cut and personal fit preference vary. Compare garment measurements with a similar item you own."
  };
}

function createSellerMessage({productName,question="",targetPrice=null,context=""}={}) {
  const lines = [`Hello! I'm interested in the ${productName || "item"} and had a quick question.`];
  if (question) lines.push(String(question));
  if (targetPrice !== null && targetPrice !== undefined && targetPrice !== "") lines.push(`Would you consider ${targetPrice} as a price?`);
  if (context) lines.push(String(context));
  lines.push("Thank you!");
  return {
    draft:lines.join("\n\n"),
    status:"Draft only — no message has been sent.",
    nextStep:"Review and send this message yourself through the seller's official messaging channel. This demo does not connect to marketplace accounts."
  };
}

const tools = {
  async listTools() {
    return [
      {name:"search_products",description:"Search the FitScout demonstration product catalogue by natural-language keywords, category, price ceiling and features. Results include simulated seller offers; never describe these as live prices.",inputSchema:{type:"object",properties:{query:{type:"string",description:"Keywords such as wide walking shoes, Oxford shirt, ring or backpack."},category:{type:"string",description:"Optional category: Footwear, Clothing or Accessories."},maxPrice:{type:"number",description:"Maximum price in USD."},requiredFeatures:{type:"array",items:{type:"string"},description:"Features every result must contain, such as wide toe box."}}}},
      {name:"compare_product_prices",description:"Compare seller offers for a product returned by search_products, sorting by lowest price and returning offer URLs. Label sample offers as simulated. If a live price API is configured, report those separately and never mix them with demo offers.",inputSchema:{type:"object",properties:{productId:{type:"string"},productName:{type:"string"}}}},
      {name:"get_fit_profile",description:"Read the current visitor's saved fit profile from this browser. Use it to personalize sizing and product recommendations. If no profile exists, ask only for essential missing measurements.",inputSchema:{type:"object",properties:{},additionalProperties:false}},
      {name:"convert_shoe_size",description:"Translate an adult shoe size between EU, US men's, US women's, UK and approximate Japanese/CM sizing. Explain that brand charts vary.",inputSchema:{type:"object",properties:{size:{type:"string",description:"Size value, e.g. 43."},fromSystem:{type:"string",description:"EU, US_M, US_W, UK or JP."}},required:["size","fromSystem"]}},
      {name:"recommend_shirt_size",description:"Recommend a size from the sample shirt chart using body chest and optional waist measurements in cm plus fit preference. The chart contains garment measurements.",inputSchema:{type:"object",properties:{chestCm:{type:"number"},waistCm:{type:"number"},fitPreference:{type:"string",enum:["slim","regular","relaxed","oversized"]}},required:["chestCm"]}},
      {name:"draft_seller_message",description:"Draft a seller question or price request for the user to review. This tool does not send messages and must never be described as live negotiation.",inputSchema:{type:"object",properties:{productName:{type:"string"},question:{type:"string"},targetPrice:{type:"string"},context:{type:"string"}},required:["productName"]}}
    ];
  },
  async callTool(name,args={}) {
    let result;
    if (name === "search_products") result = searchProducts(args);
    else if (name === "compare_product_prices") result = await compareProductPrices(args);
    else if (name === "get_fit_profile") result = profileSummary();
    else if (name === "convert_shoe_size") result = convertShoeSize(args.size,args.fromSystem);
    else if (name === "recommend_shirt_size") result = recommendSizeForShirt(args.chestCm,args.waistCm,args.fitPreference);
    else if (name === "draft_seller_message") result = createSellerMessage(args);
    else throw new Error(`Unknown FitScout tool: ${name}`);
    return JSON.stringify(result);
  }
};

function attachTools() {
  const chat = byId("fitscout-chat");
  if (!chat) return;
  chat.tools = tools;
  const keyNote = byId("keyNote");
  const script = document.querySelector('script[src*="aiconnect-elements"]');
  const hasKey = script && script.dataset.siteKey && !script.dataset.siteKey.includes("YOUR_TENSORPASS");
  if (hasKey && keyNote) keyNote.innerHTML = "<b>AI Connect is configured.</b> Open this page in a browser with AI Wallet or an eligible TensorPass sign-in to test the assistant. The catalogue tools run locally in this demo.";
}
function init() {
  hydrateProfile();
  byId("saveProfile").addEventListener("click",saveProfile);
  byId("clearProfile").addEventListener("click",clearProfile);
  document.querySelectorAll("[data-prompt]").forEach(button => {
    button.addEventListener("click", () => {
      const chat = byId("fitscout-chat");
      const prompt = button.dataset.prompt;
      if (chat && typeof chat.send === "function") chat.send(prompt);
      else {
        const input = chat?.shadowRoot?.querySelector("textarea, input");
        if (input) { input.value = prompt; input.dispatchEvent(new Event("input",{bubbles:true})); }
        else alert("Use the AI chat box to send this prompt: " + prompt);
      }
    });
  });
  attachTools();
  // The custom element may upgrade after DOMContentLoaded; assign tools again once defined.
  if (window.customElements?.whenDefined) customElements.whenDefined("aiconnect-chat").then(attachTools).catch(()=>{});
}
document.addEventListener("DOMContentLoaded",init);
