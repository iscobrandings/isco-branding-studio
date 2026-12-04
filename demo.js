const PRESETS = {
  corporate: {
    badge: "Corporate & Advisory Line",
    brand: "Victoria Island Corporate Advisory",
    client: "Meridian Logistics Group",
    zoneLabel: "Engagement & Document Handling",
    feeTitle: "Express Filing / Courier",
    zones: Array.of(
      { label: "Digital / Virtual Delivery (NGN 0)", fee: 0 },
      { label: "Ikoyi / VI Executive Courier (NGN 5,000)", fee: 5000 },
      { label: "Abuja / Nationwide Priority Dispatch (NGN 12,000)", fee: 12000 }
    ),
    items: Array.of(
      { name: "Company Profile & Pitch Deck Audit", price: 85000, qty: 1 },
      { name: "Annual Compliance & Tax Filing Retainer", price: 120000, qty: 1 },
      { name: "Board Contract & SLA Legal Review", price: 65000, qty: 0 },
      { name: "Executive Brand Identity Guidelines", price: 95000, qty: 0 }
    )
  },
  catering: {
    badge: "Food, Cakes & Catering Line",
    brand: "Lekki Luxe Cakes & Treats",
    client: "Amaka Obi",
    zoneLabel: "Lagos Dispatch Option",
    feeTitle: "Delivery Fee",
    zones: Array.of(
      { label: "Studio Pickup (NGN 0)", fee: 0 },
      { label: "Lekki / Victoria Island Dispatch (NGN 3,500)", fee: 3500 },
      { label: "Ikeja / Mainland Dispatch (NGN 5,000)", fee: 5000 }
    ),
    items: Array.of(
      { name: "8-Inch Vanilla & Berry Celebration Cake", price: 38000, qty: 1 },
      { name: "Box of 12 Gourmet Frosted Cupcakes", price: 16500, qty: 1 },
      { name: "Small Chops Party Platter (50 pcs)", price: 22000, qty: 0 },
      { name: "Custom Acrylic Gold Name Topper", price: 6500, qty: 0 }
    )
  },
  fashion: {
    badge: "Luxury Fashion & Beauty Line",
    brand: "Ikoyi Atelier & Luxury Hair",
    client: "Zainab Balogun",
    zoneLabel: "Delivery & Packaging Option",
    feeTitle: "Dispatch Fee",
    zones: Array.of(
      { label: "Showroom Pickup - Ikoyi (NGN 0)", fee: 0 },
      { label: "Same-Day Lagos Island Rider (NGN 4,000)", fee: 4000 },
      { label: "DHL Nationwide Express Box (NGN 8,500)", fee: 8500 }
    ),
    items: Array.of(
      { name: "Tailored Two-Piece Silk Resort Set", price: 68000, qty: 1 },
      { name: "24-Inch Raw Double-Drawn Frontal Unit", price: 185000, qty: 0 },
      { name: "Custom Express Measurement & Fitting", price: 15000, qty: 1 },
      { name: "Luxury Magnetic Gift Box Packaging", price: 7500, qty: 0 }
    )
  }
};

let currentKey = "corporate";
let catalog = Array.of();

function fmtNaira(n) { return "\u20A6" + Number(n).toLocaleString("en-NG"); }
function fmtPdf(n) { return "NGN " + Number(n).toLocaleString("en-NG"); }

function switchIndustry(key) {
  currentKey = key;
  const d = key === "corporate" ? PRESETS.corporate : (key === "catering" ? PRESETS.catering : PRESETS.fashion);
  document.getElementById("tab-corporate").className = key === "corporate" ? "tab-btn active" : "tab-btn";
  document.getElementById("tab-catering").className = key === "catering" ? "tab-btn active" : "tab-btn";
  document.getElementById("tab-fashion").className = key === "fashion" ? "tab-btn active" : "tab-btn";
  document.getElementById("industryBadge").textContent = d.badge;
  document.getElementById("demoBrand").value = d.brand;
  document.getElementById("demoClient").value = d.client;
  document.getElementById("zoneLabel").textContent = d.zoneLabel;
  document.getElementById("feeTitleText").textContent = d.feeTitle;

  const zSel = document.getElementById("deliveryZone");
  zSel.textContent = "";
  d.zones.forEach((z, idx) => {
    const opt = document.createElement("option");
    opt.value = String(z.fee);
    opt.textContent = z.label;
    if (idx === 1) opt.selected = true;
    zSel.appendChild(opt);
  });

  catalog = d.items.map(it => ({ name: it.name, price: it.price, qty: it.qty }));
  renderDemo();
}

function renderDemo() {
  const brandVal = document.getElementById("demoBrand").value.trim() || "Your Brand Name";
  document.getElementById("previewHeader").textContent = brandVal;

  const listEl = document.getElementById("catalogList");
  listEl.textContent = "";
  catalog.forEach((item) => {
    const row = document.createElement("div");
    row.className = "item-row";

    const info = document.createElement("div");
    const title = document.createElement("strong");
    title.style.display = "block";
    title.style.fontSize = "0.95rem";
    title.textContent = item.name;
    const price = document.createElement("span");
    price.style.color = "var(--emerald)";
    price.style.fontSize = "0.86rem";
    price.style.fontWeight = "700";
    price.textContent = fmtNaira(item.price);
    info.appendChild(title);
    info.appendChild(price);

    const ctrls = document.createElement("div");
    ctrls.className = "qty-controls";

    const minusBtn = document.createElement("button");
    minusBtn.type = "button";
    minusBtn.className = "qty-btn";
    minusBtn.textContent = "-";
    minusBtn.onclick = () => { if (item.qty > 0) { item.qty -= 1; renderDemo(); } };

    const qtyLbl = document.createElement("strong");
    qtyLbl.style.minWidth = "18px";
    qtyLbl.style.textAlign = "center";
    qtyLbl.textContent = String(item.qty);

    const plusBtn = document.createElement("button");
    plusBtn.type = "button";
    plusBtn.className = "qty-btn";
    plusBtn.textContent = "+";
    plusBtn.onclick = () => { item.qty += 1; renderDemo(); };

    ctrls.appendChild(minusBtn);
    ctrls.appendChild(qtyLbl);
    ctrls.appendChild(plusBtn);
    row.appendChild(info);
    row.appendChild(ctrls);
    listEl.appendChild(row);
  });

  const selEl = document.getElementById("selectedItemsList");
  selEl.textContent = "";
  let sub = 0;
  catalog.forEach((item) => {
    if (item.qty > 0) {
      const tot = item.price * item.qty;
      sub += tot;
      const line = document.createElement("div");
      line.className = "summary-line";
      const leftSpan = document.createElement("span");
      leftSpan.textContent = item.qty + "x " + item.name;
      const rightStrong = document.createElement("strong");
      rightStrong.style.color = "var(--text-main)";
      rightStrong.textContent = fmtNaira(tot);
      line.appendChild(leftSpan);
      line.appendChild(rightStrong);
      selEl.appendChild(line);
    }
  });
  if (sub === 0) {
    const emptyP = document.createElement("p");
    emptyP.style.fontSize = "0.88rem";
    emptyP.textContent = "Tap + on any service or item to preview total.";
    selEl.appendChild(emptyP);
  }

  const fee = Number(document.getElementById("deliveryZone").value || 0);
  document.getElementById("subTotalText").textContent = fmtNaira(sub);
  document.getElementById("deliveryText").textContent = fmtNaira(fee);
  document.getElementById("grandTotalText").textContent = fmtNaira(sub + fee);
}
function escPdf(s) {
  return String(s).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function downloadQuotePdf() {
  const brand = document.getElementById("demoBrand").value.trim() || "Isco Client Brand";
  const client = document.getElementById("demoClient").value.trim() || "Valued Client";
  const zSel = document.getElementById("deliveryZone");
  const zLabel = zSel.options.item(zSel.selectedIndex).text;
  const fee = Number(zSel.value || 0);

  let sub = 0;
  const activeItems = catalog.filter(i => i.qty > 0);
  if (activeItems.length === 0) { alert("Please select at least 1 item first."); return; }

  const dt = new Date().toLocaleDateString("en-GB");
  let stream =
    "BT /F2 17 Tf 50 770 Td (" + escPdf(brand.toUpperCase()) + ") Tj ET\n" +
    "BT /F1 10 Tf 50 752 Td (OFFICIAL PROFORMA QUOTE | Date: " + escPdf(dt) + ") Tj ET\n" +
    "0.83 0.68 0.21 rg 50 740 512 2 re f\n" +
    "0 0 0 rg BT /F1 11 Tf 50 718 Td (Prepared For: " + escPdf(client) + ") Tj ET\n" +
    "BT /F1 10 Tf 50 702 Td (Option: " + escPdf(zLabel) + ") Tj ET\n" +
    "0.93 0.95 0.97 rg 50 670 512 22 re f\n" +
    "0 0 0 rg BT /F2 10 Tf 58 677 Td (QTY   DESCRIPTION) Tj ET\n" +
    "BT /F2 10 Tf 455 677 Td (AMOUNT) Tj ET\n";

  let y = 650;
  activeItems.forEach((item) => {
    const tot = item.qty * item.price;
    sub += tot;
    stream += "BT /F1 10 Tf 58 " + y + " Td (" + escPdf(item.qty + "x     " + item.name) + ") Tj ET\n";
    stream += "BT /F1 10 Tf 455 " + y + " Td (" + escPdf(fmtPdf(tot)) + ") Tj ET\n";
    y -= 22;
  });

  y -= 10;
  stream += "0.8 0.8 0.8 rg 50 " + y + " 512 1 re f\n";
  y -= 20;
  stream += "0 0 0 rg BT /F1 10 Tf 340 " + y + " Td (Subtotal: " + escPdf(fmtPdf(sub)) + ") Tj ET\n";
  y -= 18;
  stream += "BT /F1 10 Tf 340 " + y + " Td (Logistics/Fee: " + escPdf(fmtPdf(fee)) + ") Tj ET\n";
  y -= 22;
  stream += "BT /F2 12 Tf 340 " + y + " Td (TOTAL DUE: " + escPdf(fmtPdf(sub + fee)) + ") Tj ET\n";
  y -= 42;
  stream += "0.35 0.40 0.48 rg BT /F1 9 Tf 50 " + y + " Td (Generated via Isco Branding Studio Smart Quote Engine - Lagos, Nigeria) Tj ET\n";

  const lb = String.fromCharCode(91);
  const rb = String.fromCharCode(93);
  const o1 = "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n";
  const o2 = "2 0 obj << /Type /Pages /Kids " + lb + "3 0 R" + rb + " /Count 1 >> endobj\n";
  const o3 = "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox " + lb + "0 0 612 820" + rb + " /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >> endobj\n";
  const o4 = "4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\n";
  const o5 = "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj\n";
  const o6 = "6 0 obj << /Length " + stream.length + " >> stream\n" + stream + "endstream endobj\n";

  const hdr = "%PDF-1.4\n";
  const p1 = hdr.length;
  const p2 = p1 + o1.length;
  const p3 = p2 + o2.length;
  const p4 = p3 + o3.length;
  const p5 = p4 + o4.length;
  const p6 = p5 + o5.length;
  const body = hdr + o1 + o2 + o3 + o4 + o5 + o6;
  const xrefPos = body.length;

  const pad = (n) => String(n).padStart(10, "0") + " 00000 n \n";
  const xref = "xref\n0 7\n0000000000 65535 f \n" + pad(p1) + pad(p2) + pad(p3) + pad(p4) + pad(p5) + pad(p6);
  const trailer = "trailer << /Size 7 /Root 1 0 R >>\nstartxref\n" + xrefPos + "\n%%EOF";

  const blob = new Blob(Array.of(body + xref + trailer), { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = brand.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-quote.pdf";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function logStudioLead(payload) {
  try {
    fetch("https://script.google.com/macros/s/AKfycbwO_Saj8zJT6ri_DWwBbZNm9Ff3-IRTBd_qn5tbUhf_-IMaAdP3RwltRpDKF6r0jSWoqg/exec", {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
  } catch (e) {}
}

function sendWhatsAppQuote() {
  const brand = document.getElementById("demoBrand").value.trim() || "My Business";
  const client = document.getElementById("demoClient").value.trim() || "Client";
  const zSel = document.getElementById("deliveryZone");
  const zLabel = zSel.options.item(zSel.selectedIndex).text;
  const fee = Number(zSel.value || 0);
  const badge = currentKey === "corporate" ? PRESETS.corporate.badge : (currentKey === "catering" ? PRESETS.catering.badge : PRESETS.fashion.badge);

  let sub = 0;
  let msg = "Hello! I just tested the Isco Branding Studio Smart Quote Demo (" + badge + ") for *" + brand + "*:\n\n";
  catalog.forEach((item) => {
    if (item.qty > 0) {
      const tot = item.qty * item.price;
      sub += tot;
      msg += "- " + item.qty + "x " + item.name + " - " + fmtNaira(tot) + "\n";
    }
  });
  if (sub === 0) { alert("Please select at least 1 item first."); return; }
  const totalStr = fmtNaira(sub + fee);
  msg += "\nClient: " + client + "\nOption: " + zLabel + "\n*Total: " + totalStr + "*\n\nI want a Smart Quote & Auto-PDF Bio-Link built for my organization!";

  logStudioLead({
    source: "Live Demo (WhatsApp Click)",
    business: brand,
    client: client,
    category: badge,
    amount: totalStr,
    summary: msg
  });

  setTimeout(function() {
    window.location.href = "https://wa.me/2349157679631?text=" + encodeURIComponent(msg);
  }, 250);
}

document.getElementById("tab-corporate").onclick = () => switchIndustry("corporate");
document.getElementById("tab-catering").onclick = () => switchIndustry("catering");
document.getElementById("tab-fashion").onclick = () => switchIndustry("fashion");
document.getElementById("demoBrand").oninput = renderDemo;
document.getElementById("deliveryZone").onchange = renderDemo;
document.getElementById("downloadPdfBtn").onclick = downloadQuotePdf;
document.getElementById("sendWaBtn").onclick = sendWhatsAppQuote;

switchIndustry("corporate");



