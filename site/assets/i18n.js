// Interface text for each language. Product text lives in products.json.
window.UI = {
  en: { label: "English", buy: "Buy on the official Atomy site", details: "Details", all: "All products", notFound: "Product not found.", join: "Become a member", note: "You'll be taken to Atomy's official website to order." },
  ko: { label: "한국어", buy: "애터미 공식몰에서 구매하기", details: "상세 정보", all: "전체 제품", notFound: "제품을 찾을 수 없습니다.", join: "회원 가입하기", note: "주문은 애터미 공식 웹사이트에서 진행됩니다." },
  zh: { label: "中文", buy: "在艾多美官网购买", details: "详细信息", all: "全部产品", notFound: "未找到该产品。", join: "注册会员", note: "您将前往艾多美官方网站下单。" },
  es: { label: "Español", buy: "Comprar en el sitio oficial de Atomy", details: "Detalles", all: "Todos los productos", notFound: "Producto no encontrado.", join: "Hazte miembro", note: "Serás dirigido al sitio oficial de Atomy para hacer tu pedido." },
  ja: { label: "日本語", buy: "アトミ公式サイトで購入", details: "詳細", all: "すべての商品", notFound: "商品が見つかりません。", join: "会員登録", note: "ご注文はアトミ公式サイトで行います。" }
};

// Pick a language: ?lang= in the URL, then the saved choice, then the phone's language.
window.pickLang = function (available) {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  const saved = localStorage.getItem("lang");
  const device = (navigator.language || "en").slice(0, 2).toLowerCase();
  for (const c of [fromUrl, saved, device, "en"]) {
    if (c && available.includes(c)) return c;
  }
  return available[0];
};

window.langBar = function (el, available, current, onPick) {
  el.innerHTML = "";
  for (const code of available) {
    const b = document.createElement("button");
    b.textContent = (UI[code] || {}).label || code;
    b.className = code === current ? "active" : "";
    b.onclick = () => { localStorage.setItem("lang", code); onPick(code); };
    el.appendChild(b);
  }
};

window.loadProducts = async function (base) {
  const r = await fetch(base + "products.json", { cache: "no-cache" });
  return r.json();
};

window.t = function (field, lang) {
  if (!field) return "";
  return field[lang] ?? field.en ?? "";
};
