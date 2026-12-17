// Interface text for each language. Product text lives in products.json.
window.UI = {
  en: { label: "English", buy: "Buy on the official Atomy site", us: "Atomy USA", kr: "Atomy Korea", sponsor: "Sponsor number", copy: "Copy", copied: "Copied!", signup: "Sign up on Atomy", joinHow: "Enter this number when Atomy asks for a sponsor.", details: "Details", all: "All products", notFound: "Product not found.", join: "Become a member", note: "You'll be taken to Atomy's official website to order." },
  ko: { label: "한국어", buy: "애터미 공식몰에서 구매하기", us: "애터미 미국", kr: "애터미 한국", sponsor: "후원자 회원번호", copy: "복사", copied: "복사됨!", signup: "애터미 회원가입", joinHow: "가입 시 후원자 번호를 묻는 곳에 이 번호를 입력하세요.", details: "상세 정보", all: "전체 제품", notFound: "제품을 찾을 수 없습니다.", join: "회원 가입하기", note: "주문은 애터미 공식 웹사이트에서 진행됩니다." },
  zh: { label: "中文", buy: "在艾多美官网购买", us: "艾多美美国", kr: "艾多美韩国", sponsor: "推荐人会员号", copy: "复制", copied: "已复制！", signup: "注册艾多美会员", joinHow: "注册时在推荐人一栏输入此号码。", details: "详细信息", all: "全部产品", notFound: "未找到该产品。", join: "注册会员", note: "您将前往艾多美官方网站下单。" },
  es: { label: "Español", buy: "Comprar en el sitio oficial de Atomy", us: "Atomy EE. UU.", kr: "Atomy Corea", sponsor: "Número de patrocinador", copy: "Copiar", copied: "¡Copiado!", signup: "Registrarse en Atomy", joinHow: "Ingresa este número cuando Atomy pida un patrocinador.", details: "Detalles", all: "Todos los productos", notFound: "Producto no encontrado.", join: "Hazte miembro", note: "Serás dirigido al sitio oficial de Atomy para hacer tu pedido." },
  ja: { label: "日本語", buy: "アトミ公式サイトで購入", us: "アトミ米国", kr: "アトミ韓国", sponsor: "スポンサー番号", copy: "コピー", copied: "コピーしました", signup: "アトミに会員登録", joinHow: "登録時にスポンサー番号を求められたら、この番号を入力してください。", details: "詳細", all: "すべての商品", notFound: "商品が見つかりません。", join: "会員登録", note: "ご注文はアトミ公式サイトで行います。" }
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
