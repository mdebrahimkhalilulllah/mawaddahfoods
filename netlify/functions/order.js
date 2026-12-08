/* Telegram-এ অর্ডার পাঠায়। Token ও Chat ID Netlify-র Environment variables থেকে আসে। */
const PRODUCTS = {
  1: { name: "খাঁটি খেজুরের ফয়েল পাটালিগুড়", price: 420, kg: 1, unit: "১ কেজি" },
  2: { name: "খাঁটি খেজুরের লিকুইড ঝোলা গুড়", price: 400, kg: 1, unit: "১ কেজি" },
  3: { name: "খাঁটি খেজুরের দানাদার ঝোলাগুড়", price: 420, kg: 1, unit: "১ কেজি" },
  4: { name: "খাঁটি খেজুরের চকলেট গুড়", price: 530, kg: 1, unit: "১ কেজি" },
  5: { name: "খাঁটি খেজুরের গোল পাটালিগুড়", price: 410, kg: 1, unit: "১ কেজি" },
  6: { name: "হাঁড়ি গুড়", price: 1350, kg: 3, unit: "৩ কেজি" },
};
const DELIVERY_BASE = 90;
const DELIVERY_PER_EXTRA_KG = 20;
function deliveryFor(totalKg) {
  if (totalKg <= 0) return 0;
  return DELIVERY_BASE + (totalKg - 1) * DELIVERY_PER_EXTRA_KG;
}

const esc = (s) => String(s || "").replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const cut = (s, n) => String(s || "").slice(0, n);
const json = (code, body) => ({ statusCode: code, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return json(405, { error: "method" });
  let d;
  try { d = JSON.parse(event.body || "{}"); } catch { return json(400, { error: "bad" }); }
  if (d.website) return json(200, { orderId: "OK" }); // bot trap

  const phoneOk = (v) => /^(\+?88)?01[3-9]\d{8}$/.test(String(v || ""));
  if (!cut(d.name, 80) || !phoneOk(d.phone) || !d.district || !d.thana || cut(d.address, 300).length < 8)
    return json(400, { error: "missing" });
  if (!Array.isArray(d.items) || d.items.length !== 1) return json(400, { error: "items" });

  const it = d.items[0];
  const p = PRODUCTS[it.id];
  const q = Math.floor(Number(it.qty));
  if (!p || !(q >= 1 && q <= 30)) return json(400, { error: "items" });

  const subtotal = p.price * q;
  const totalKg = p.kg * q;
  const delivery = deliveryFor(totalKg);
  const total = subtotal + delivery;

  const pay = d.payment === "bkash" ? "বিকাশ" : "ক্যাশ অন ডেলিভারি";
  const orderId = "MF" + Date.now().toString(36).toUpperCase().slice(-6);
  let text =
    `🛒 <b>নতুন অর্ডার ${orderId}</b>\n\n` +
    `👤 ${esc(cut(d.name, 80))}\n📞 ${esc(d.phone)}\n` +
    (d.email ? `✉️ ${esc(cut(d.email, 80))}\n` : "") +
    `📍 ${esc(d.district)}, ${esc(d.thana)}\n🏠 ${esc(cut(d.address, 300))}\n\n` +
    `• ${esc(p.name)} (${p.unit}) × ${q} = ৳${subtotal}\n\n` +
    `🚚 ডেলিভারি (${totalKg} কেজি): ৳${delivery}\n` +
    `💰 <b>মোট: ৳${total}</b>\n` +
    `💳 পেমেন্ট: ${pay}`;
  if (d.payment === "bkash") text += `\n   পাঠিয়েছে: ${esc(d.bkashFrom)}\n   TrxID: ${esc(cut(d.trxId, 30))}`;
  if (d.note) text += `\n\n📝 ${esc(cut(d.note, 200))}`;

  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat } = process.env;
  if (!token || !chat) return json(500, { error: "config" });
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chat, text, parse_mode: "HTML" }),
    });
    if (!r.ok) return json(502, { error: "telegram" });
  } catch { return json(502, { error: "telegram" }); }
  return json(200, { orderId });
};
