/* ===== এখানে বদলালে পুরো সাইটে বদলে যাবে ===== */
var SITE = {
  phone: "01309156652",
  whatsapp: "8801309156652",      // আন্তর্জাতিক ফরম্যাটে, + ছাড়া
  bkashNumber: "01309156652",
  facebookPage: "https://www.facebook.com/share/1CRL8ydc4V/?mibextid=wwXIfr",
  creatorName: "MD Ebrahim Khalilullah",
  creatorFacebook: "https://www.facebook.com/share/1FkpJYR2nL/?mibextid=wwXIfr",
  // ডেলিভারি চার্জ = base + (মোট কেজি - 1) * perExtraKg, ন্যূনতম base
  deliveryBase: 90,
  deliveryPerExtraKg: 20
};

var PRODUCTS = [
  { id: 1, name: "খাঁটি খেজুরের ফয়েল পাটালিগুড়", price: 420, old: 530, kg: 1, unit: "১ কেজি", img: "images/1.jpg" },
  { id: 2, name: "খাঁটি খেজুরের লিকুইড ঝোলা গুড়", price: 400, old: 510, kg: 1, unit: "১ কেজি", img: "images/2.jpg" },
  { id: 3, name: "খাঁটি খেজুরের দানাদার ঝোলাগুড়", price: 420, old: 530, kg: 1, unit: "১ কেজি", img: "images/3.jpg" },
  { id: 4, name: "খাঁটি খেজুরের চকলেট গুড়", price: 530, old: 640, kg: 1, unit: "১ কেজি", img: "images/4.jpg" },
  { id: 5, name: "খাঁটি খেজুরের গোল পাটালিগুড়", price: 410, old: 520, kg: 1, unit: "১ কেজি", img: "images/5.jpg" },
  { id: 6, name: "হাঁড়ি গুড়", price: 1350, old: 1550, kg: 3, unit: "৩ কেজি", img: "images/6.jpg" }
];

function bn(n){ return Number(n).toLocaleString("bn-BD"); }
function deliveryFor(totalKg){
  if (totalKg <= 0) return 0;
  return SITE.deliveryBase + (totalKg - 1) * SITE.deliveryPerExtraKg;
}
