(function(){
  var $ = function(id){ return document.getElementById(id); };
  var P = PRODUCTS.filter(function(p){ return p.id === PRODUCT_ID; })[0];
  if (!P) return;

  // ছবি (একাধিক থাকলে gallery array থেকে, না থাকলে একটাই ছবি)
  var photos = (P.gallery && P.gallery.length) ? P.gallery : [P.img];

  document.title = P.name + " | মাওয়াদ্দাহ ফুডস";
  $("pname").textContent = P.name;
  $("pprice").textContent = "৳ " + bn(P.price);
  $("pold").textContent = "৳ " + bn(P.old);
  $("punit").textContent = P.unit;
  var discount = Math.round((1 - P.price / P.old) * 100);
  $("pbadge").textContent = discount + "% ছাড়";

  var mainImg = $("mainImg");
  mainImg.src = photos[0]; mainImg.alt = P.name;
  mainImg.onerror = function(){
    var box = mainImg.closest(".main");
    box.innerHTML = '<div class="ph-fallback"></div>';
    box.querySelector(".ph-fallback").textContent = P.name;
  };
  var thumbs = $("thumbs");
  if (photos.length > 1){
    photos.forEach(function(src, i){
      var b = document.createElement("button");
      b.type = "button";
      b.className = i === 0 ? "on" : "";
      b.innerHTML = '<img src="' + src + '" alt="">';
      b.querySelector("img").onerror = function(e){ e.target.closest("button").style.display = "none"; };
      b.onclick = function(){
        mainImg.src = src;
        thumbs.querySelectorAll("button").forEach(function(x){ x.classList.remove("on"); });
        b.classList.add("on");
      };
      thumbs.appendChild(b);
    });
  }

  var qty = 1;
  function setQty(n){
    qty = Math.max(1, Math.min(30, n));
    $("qty").textContent = bn(qty);
    calc();
  }
  $("qMinus").onclick = function(){ setQty(qty - 1); };
  $("qPlus").onclick = function(){ setQty(qty + 1); };

  var dist = $("dist"), thana = $("thana");
  Object.keys(GEO).forEach(function(d){
    var o = document.createElement("option"); o.value = o.textContent = d; dist.appendChild(o);
  });
  dist.onchange = function(){
    thana.innerHTML = "";
    var list = GEO[dist.value] || [];
    var o = document.createElement("option");
    o.value = ""; o.textContent = list.length ? "থানা বেছে নিন" : "আগে জেলা বেছে নিন";
    thana.appendChild(o);
    list.forEach(function(t){ var x = document.createElement("option"); x.value = x.textContent = t; thana.appendChild(x); });
    thana.disabled = !list.length;
  };

  document.querySelectorAll('input[name=pay]').forEach(function(r){
    r.onchange = function(){
      $("bk").hidden = document.querySelector('input[name=pay]:checked').value !== "bkash";
    };
  });
  $("bkn").textContent = SITE.bkashNumber;

  function calc(){
    var subtotal = P.price * qty;
    var totalKg = P.kg * qty;
    var delivery = deliveryFor(totalKg);
    $("sItem").textContent = P.name + " × " + bn(qty);
    $("sItemPrice").textContent = "৳ " + bn(subtotal);
    $("sDelivery").textContent = "৳ " + bn(delivery);
    $("sTotal").textContent = "৳ " + bn(subtotal + delivery);
    return { subtotal: subtotal, delivery: delivery, total: subtotal + delivery, totalKg: totalKg };
  }
  calc();

  function toEnDigits(s){ return String(s || "").replace(/[০-৯]/g, function(d){ return "০১২৩৪৫৬৭৮৯".indexOf(d); }); }
  var okPhone = function(v){ return /^(\+?88)?01[3-9]\d{8}$/.test(toEnDigits(v).replace(/[\s-]/g, "")); };

  $("f").addEventListener("submit", function(ev){
    ev.preventDefault();
    var er = $("er"); er.textContent = "";
    var pay = document.querySelector('input[name=pay]:checked').value;
    var c = calc();
    var d = {
      name: $("name").value.trim(),
      phone: toEnDigits($("phone").value).replace(/[\s-]/g, ""),
      email: $("email").value.trim(),
      district: dist.value,
      thana: thana.value,
      address: $("addr").value.trim(),
      note: $("note").value.trim(),
      payment: pay,
      bkashFrom: toEnDigits($("bkfrom") ? $("bkfrom").value : "").replace(/[\s-]/g, ""),
      trxId: $("trx") ? $("trx").value.trim() : "",
      items: [{ id: P.id, qty: qty }],
      website: $("website").value
    };
    if (!d.name) return er.textContent = "আপনার নাম দিন।";
    if (!okPhone(d.phone)) return er.textContent = "সঠিক মোবাইল নম্বর দিন (যেমন 01712345678)।";
    if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) return er.textContent = "ইমেইল ঠিকমতো লিখুন, অথবা ঘরটা খালি রাখুন।";
    if (!d.district) return er.textContent = "জেলা বেছে নিন।";
    if (!d.thana) return er.textContent = "থানা বেছে নিন।";
    if (d.address.length < 8) return er.textContent = "পূর্ণ ঠিকানা লিখুন।";
    if (pay === "bkash"){
      if (!okPhone(d.bkashFrom)) return er.textContent = "যে বিকাশ নম্বর থেকে টাকা পাঠিয়েছেন, সেটা দিন।";
      if (d.trxId.length < 6) return er.textContent = "বিকাশের TrxID দিন।";
    }
    var btn = $("btn"); btn.disabled = true; btn.textContent = "পাঠানো হচ্ছে…";
    fetch("/.netlify/functions/order", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d)
    })
    .then(function(r){ return r.json().then(function(j){ return { ok: r.ok, j: j }; }); })
    .then(function(x){
      if (!x.ok) throw new Error((x.j && x.j.error) || "fail");
      $("f").hidden = true;
      $("done").hidden = false;
      $("doneTxt").textContent = "আপনার অর্ডার নম্বর " + x.j.orderId + "। আমরা শীঘ্রই ফোনে বা WhatsApp-এ কনফার্ম করবো।";
      $("done").scrollIntoView({ behavior: "smooth" });
    })
    .catch(function(){
      er.textContent = "অর্ডার পাঠানো যায়নি। আবার চেষ্টা করুন, অথবা WhatsApp-এ অর্ডার দিন।";
      btn.disabled = false; btn.textContent = "অর্ডার কনফার্ম করুন";
    });
  });
})();
