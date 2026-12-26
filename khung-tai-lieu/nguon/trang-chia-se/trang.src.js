import qrcode from "qrcode-generator";
const K = window.KHUNG, { esc, ic, bao, lop } = K, doc = document, goc = doc.getElementById("trang"), CID = goc.dataset.cid;
const st = doc.createElement("style");
st.textContent = `#trang{min-height:100vh}.t-dau{display:flex;align-items:center;gap:10px 14px;flex-wrap:wrap;background:#fff;border-bottom:1px solid var(--vien);padding:8px 16px;min-height:52px}.t-dau b.ten{font-size:18px;font-weight:700}.t-dau .ai{margin-left:auto;color:var(--mo);font-size:15px;overflow-wrap:anywhere}
.t-than{max-width:1080px;margin:0 auto;padding:20px 16px 60px}.t-than h1{font-size:24px;font-weight:700;line-height:1.3}.t-vao{max-width:520px;margin:0 auto;padding:9vh 20px;display:grid;gap:14px}.t-vao h1{font-size:28px;font-weight:700;line-height:1.25}.t-gg{min-height:44px}.t-vao a{color:var(--c2)}
.t-tao textarea{width:100%;min-height:110px;border:2px solid var(--c);border-radius:10px;padding:12px;font-size:16px;margin:8px 0 10px}.t-hang{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.t-ds{display:grid;gap:10px;margin-top:12px}.t-tl{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;padding:13px 16px}.t-tl>div:first-child{flex:1 1 300px;min-width:0}.t-tl b{display:block;font-weight:650;overflow-wrap:anywhere}.t-tl small{color:var(--mo);font-size:15px}
.t-tab{display:flex;flex-wrap:wrap;gap:8px;margin-top:22px;align-items:center}.t-tab h2{font-size:19px;font-weight:650;margin-right:auto}.t-tab [aria-pressed=true]{background:var(--n);border-color:var(--v0);color:var(--c2)}
.t-bar{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;background:#fff;border-bottom:1px solid var(--vien2);padding:8px 16px}.t-bar .tt{color:var(--mo);font-size:15px;margin-right:auto}.t-td{height:8px;border-radius:4px;background:#e2e4ea;overflow:hidden}.t-td i{display:block;height:100%;background:var(--c);width:0;transition:width .2s}
.t-link{display:flex;gap:8px}.t-link input{flex:1;min-width:0}.t-qr{width:190px;height:190px;justify-self:center;image-rendering:pixelated}.t-xoa{color:#b3261e}a.nut{text-decoration:none}.t-dau2{margin-top:0}.t-dau2 h1{margin-right:auto}.t-loc{margin-top:14px}.t-h2{font-size:18px;font-weight:650;margin:22px 0 0}.t-nut{display:flex;flex-wrap:wrap;gap:8px}.t-tl small{display:block}.t-tt{margin-top:2px}.t-tt.gap{color:#8a4b00;font-weight:600}.t-tt.ngung{color:#b3261e;font-weight:600}.t-tt.tot{color:#19693a}.t-tao h2{font-size:20px;font-weight:650;margin-right:auto}.t-tao p{margin:12px 0 0}.t-tao p b{display:inline}.t-tao .t-hang{margin-top:8px}.t-cuoi{padding-top:8px}.t-luat{font-size:15px}.t-than .t-chan{margin-top:26px;max-width:72ch}#tim-tl{width:100%;margin-top:18px;border:1px solid var(--vien2);border-radius:10px;padding:10px 14px;font-size:16px;background:#fff}.lop>*{grid-template-columns:minmax(0,1fr)}.t-link .nut{flex:none}
@media(max-width:640px){.t-dau{flex-wrap:nowrap}.t-dau b.ten{font-size:16px;flex:none}.t-dau .ai{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}.t-dau .nut{flex:none}.t-bar{padding:8px 12px}.t-bar .tt{order:9;width:100%;margin:0;font-size:14px}.t-bar .nut{padding-inline:10px}.t-bar [data-n=nha]{margin-right:auto}.t-bar [data-n=nha]:not(:only-child){font-size:0;gap:0}.t-bar [data-n=nha] svg{margin:0}.t-bar [data-n=nha]::after{content:"Thư viện";font-size:16px;margin-left:6px}}`;
doc.head.appendChild(st); doc.documentElement.lang = "vi"; doc.body.style.margin = 0; doc.documentElement.dataset.mau = "cam";
let toi = null, dang = null, het = false, tab = "toi", hen = 0;

/* nhap luu tren may, khong mat khi tai lai trang */
const kho = new Promise((x) => { try { const r = indexedDB.open("tailieu", 1); r.onupgradeneeded = () => r.result.createObjectStore("nhap", { keyPath: "id" }); r.onsuccess = () => x(r.result); r.onerror = () => x(null) } catch { x(null) } });
const nho = {}, idb = async (kieu, f) => { const d = await kho; if (!d) return null; return new Promise((x) => { const r = f(d.transaction("nhap", kieu).objectStore("nhap")); r.onsuccess = () => x(r.result); r.onerror = () => x(null) }) };
const layNhap = async (id) => (await idb("readonly", (s) => s.get(id))) || nho[id], xoaNhap = (id) => { delete nho[id]; return idb("readwrite", (s) => s.delete(id)) }, dsNhap = async () => (await idb("readonly", (s) => s.getAll())) || Object.values(nho);
const luuNhap = async (n) => { nho[n.id] = n; await idb("readwrite", (s) => s.put(n)) };

async function goi(duong, kieu = "GET", than, nhiPhan) {
  for (let lan = 0; ; lan++) {
    let r; try { r = await fetch("/api/" + duong, { method: kieu, body: nhiPhan ? than : than && JSON.stringify(than) }) } catch { if (lan < 2 && (kieu == "GET" || nhiPhan)) { await new Promise((x) => setTimeout(x, 900 * (lan + 1))); continue } throw { loi: "Mất kết nối mạng. Kiểm tra rồi thử lại." } }
    if (r.status >= 500 && r.status != 507 && lan < 2 && (kieu == "GET" || nhiPhan)) { await new Promise((x) => setTimeout(x, 900 * (lan + 1))); continue }
    let d = {}; try { d = await r.json() } catch { } if (!r.ok) throw { ma: r.status, loi: d.loi || "Máy chủ gặp lỗi." }; return d;
  }
}
const ngay = (n) => new Date(n).toLocaleString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }), co = (n) => n > 1048576 ? (n / 1048576).toFixed(1).replace(".", ",") + " MB" : Math.max(1, Math.round(n / 1024)) + " KB";

/* dang nhap Google */
let gsi; const napGsi = () => gsi ||= new Promise((x, l) => { const s = doc.createElement("script"); s.src = "https://accounts.google.com/gsi/client"; s.onload = x; s.onerror = () => { gsi = null; l() }; doc.head.appendChild(s) });
async function nutGoogle(o, xong) {
  const bl = o.querySelector(".t-loi"), noi = (t) => { bl.textContent = t; bl.hidden = !t };
  try {
    await napGsi(); google.accounts.id.initialize({ client_id: CID, ux_mode: "popup", callback: async (r) => { noi("Đang kiểm tra quyền đăng."); try { const n = await goi("dang-nhap", "POST", { phieu: r.credential }); toi = await goi("toi"); if (!toi.mail) toi = n; noi(""); xong() } catch (e) { noi(e.loi) } } });
    google.accounts.id.renderButton(o.querySelector(".t-gg"), { theme: "filled_blue", size: "large", text: "signin_with", shape: "rectangular", locale: "vi", width: 280 });
  } catch { noi("Chưa tải được nút đăng nhập Google. Kiểm tra mạng, hoặc mở trang bằng Chrome, Edge.") }
}
function veVao() {
  K.dong(); goc.innerHTML = `<main class="t-vao"><h1>Tạo và chia sẻ tài liệu có thể bấm thử</h1><p>Dán mã trợ lý OneAI đưa, bấm thử, sửa, rồi gửi một đường dẫn cho mọi người.</p><p>Đăng nhập bằng Gmail đã được thêm vào danh sách.</p><p><a class="phu" href="https://vudoanbinhminh.id.vn/khung-tai-lieu/huong-dan/" target="_blank" rel="noopener">Xem hướng dẫn có hình</a></p>${/zalo|fban|fbav|instagram/i.test(navigator.userAgent) ? '<p class="hop luu">Google không cho đăng nhập trong ứng dụng này. Chọn mở bằng Chrome hoặc Safari.</p>' : ""}<div class="t-gg"></div><p class="hop luu t-loi" role="status" hidden></p><p class="dan"><a href="/quyen-rieng-tu">Quyền riêng tư</a></p></main>`;
  nutGoogle(goc, () => dinhTuyen());
}
const canVao = () => new Promise((x) => { const d = lop('<h2>Đăng nhập lại</h2><p>Phiên đăng nhập đã hết. Tài liệu đang sửa vẫn còn nguyên.</p><div class="t-gg"></div><p class="hop luu t-loi" role="status" hidden></p><div class="hang"><button class="nut" data-dong>Để sau</button></div>'); nutGoogle(d, () => { d.remove(); x(true) }); new MutationObserver((_, m) => { if (!d.isConnected) { m.disconnect(); x(false) } }).observe(d.parentNode, { childList: true }) });
async function goiVao(...a) { try { return await goi(...a) } catch (e) { if (e.ma == 401 && await canVao()) return goi(...a); throw e } }

/* thu vien */
const LUAT = "Tài liệu có dưới 10 người xem khác nhau trong 6 tháng sẽ tự ngừng chia sẻ. Hệ thống chỉ giữ lại mã, còn ảnh và giọng đọc bị xóa. Lúc nào cũng mở lại được, đường dẫn cũ dùng tiếp.";
const them6 = (l) => { const d = new Date(l); d.setMonth(d.getMonth() + 6); return +d };
function tinhTrang(t) {
  if (!t.phien_ban) return ["", "Chưa chia sẻ xong"]; if (t.ngung) return ["ngung", `Đã ngừng chia sẻ từ ${ngay(t.ngung).split(" ").pop()}, chỉ còn mã`];
  const con = Math.ceil((them6(t.chia_tu || t.tao) - Date.now()) / 864e5), n = t.nguoi || 0; if (n >= 10) return ["tot", `${n} người xem trong 6 tháng`];
  return [con <= 30 ? "gap" : "", `${n}/10 người xem, ${con <= 0 ? "sắp ngừng chia sẻ" : con <= 60 ? `còn ${con} ngày` : `còn ${Math.floor(con / 30)} tháng`}`];
}
const oTao = () => `<section class="o-the khoi t-tao" id="tao"><div class="t-hang"><h2><label for="ma">Tạo tài liệu mới</label></h2><button class="nut t-dong" data-n="dong-tao">Đóng</button></div><p><b>1.</b> Dán cả khối mã trợ lý đưa. Chưa có mã thì <a class="phu" href="${esc(K.troLy())}" target="_blank" rel="noopener">mở trợ lý trên OneAI</a>. Làm lần đầu thì <a class="phu" href="https://vudoanbinhminh.id.vn/khung-tai-lieu/huong-dan/#2.1/3" target="_blank" rel="noopener">xem hướng dẫn có hình</a>.</p><textarea id="ma" placeholder="Dán mã vào đây"></textarea><p><b>2.</b> Tài liệu gốc có ảnh thì chọn luôn, được chọn nhiều file, ảnh sẽ tự vào đúng bước. File được đọc ngay trên máy này, không gửi đi đâu.</p><div class="t-hang"><button class="nut" data-n="goc">Chọn file Word, Excel, PDF, PowerPoint</button><span class="dan" id="ten-goc">Không bắt buộc</span></div><div class="t-hang t-cuoi"><button class="nut chinh" data-n="mo">Mở và bấm thử</button><button class="nut" data-n="file">Mở file .html có sẵn</button></div><p class="dan t-luat">${LUAT}</p></section>`;
let fGoc = null, dsNay = [];
function moTao(cuon) { let o = goc.querySelector("#cho-tao"); if (!o) return; if (!o.firstChild) { fGoc = null; o.innerHTML = oTao() } const b = goc.querySelector('[data-n="tao"]'); if (b) b.hidden = true; const t = o.querySelector("#ma"); if (cuon) { o.scrollIntoView({ block: "start" }); t.focus({ preventScroll: true }) } }
function bo(t) { return String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d") }
function theTl(t) {
  const [k, c] = tinhTrang(t), i = esc(t.id), dl = `data-i="${i}" data-ten="${esc(t.ten)}"`;
  return `<article class="o-the t-tl"><div><b>${esc(t.ten)}</b><small>${t.so_bai ? `${t.so_bai} bài, ${t.so_buoc} bước. ` : ""}Sửa ${ngay(t.sua)}${tab == "het" ? ". " + esc(t.mail) : ""}</small><small class="t-tt ${k}">${c}</small></div><div class="t-nut">${!t.phien_ban ? "" : t.ngung ? `<button class="nut chinh" data-n="mo-lai" ${dl}>Mở lại</button><button class="nut" data-n="chep-ma" ${dl}>Sao chép mã</button>` : `<button class="nut chinh" data-n="chep-link" ${dl}>Sao chép link</button><a class="nut" href="/${i}" target="_blank">Xem</a><button class="nut" data-n="sua" ${dl}>Sửa</button><button class="nut" data-n="link" ${dl}>Mã QR</button>`}<button class="nut t-xoa" data-n="xoa" ${dl}>Xóa</button></div></article>`;
}
function veDs() { const e = goc.querySelector("#ds"), q = bo(goc.querySelector("#tim-tl")?.value || "").trim(); if (!e) return; const l = q ? dsNay.filter((t) => bo(t.ten + " " + (t.mail || "")).includes(q)) : dsNay; e.innerHTML = l.length ? l.map(theTl).join("") : `<p class="dan">${dsNay.length ? "Không có tài liệu nào khớp." : "Thư viện đang trống. Tạo tài liệu đầu tiên ở phía trên."}</p>` }
async function veNha() {
  dang = null; K.dong(); clearInterval(hen); goc.dataset.v = "nha"; doc.title = "Thư viện tài liệu"; const muonTao = location.hash == "#tao";
  goc.innerHTML = `<header class="t-dau"><b class="ten">Thư viện tài liệu</b><span class="ai">${esc(toi.ten || toi.mail)}${toi.qt ? " (quản trị)" : ""}</span><button class="nut" data-n="ra">Đăng xuất</button></header><main class="t-than"><div class="t-tab t-dau2"><h1>${tab == "bc" ? "Báo vi phạm" : tab == "het" ? "Tất cả tài liệu" : "Tài liệu của tôi"}</h1><button class="nut chinh" data-n="tao">Tạo tài liệu mới</button></div><div id="cho-tao"></div>${toi.qt ? `<div class="t-tab t-loc"><button class="nut" data-n="tab" data-t="toi" aria-pressed="${tab == "toi"}">Của tôi</button><button class="nut" data-n="tab" data-t="het" aria-pressed="${tab == "het"}">Tất cả</button><button class="nut" data-n="tab" data-t="bc" aria-pressed="${tab == "bc"}">Báo vi phạm<span id="so-bc"></span></button><a class="nut" href="${esc(toi.sheet || "#")}" target="_blank" rel="noopener">Danh sách email</a></div>` : ""}<div id="nhap"></div><input id="tim-tl" type="search" placeholder="Tìm theo tên tài liệu" aria-label="Tìm theo tên tài liệu" hidden><div class="t-ds" id="ds"><p class="dan">Đang tải danh sách</p></div><p class="dan t-luat t-chan">${LUAT}</p></main>`;
  if (muonTao) moTao(true); goc.querySelector("#tim-tl").oninput = veDs;
  const nh = (await dsNhap()).sort((a, b) => b.luc - a.luc), o = goc.querySelector("#nhap"); if (goc.dataset.v != "nha" || !o) return;
  if (nh.length) o.innerHTML = `<h2 class="t-h2">Đang sửa dở trên máy này</h2><div class="t-ds">${nh.map((n) => `<article class="o-the t-tl"><div><b>${esc(n.duLieu.ten)}</b><small>Lưu lúc ${ngay(n.luc)}${n.moi ? ", chưa chia sẻ" : ", có thay đổi chưa cập nhật"}</small></div><div class="t-nut"><button class="nut chinh" data-n="sua-nhap" data-i="${esc(n.id)}">Sửa tiếp</button><button class="nut t-xoa" data-n="bo-nhap" data-i="${esc(n.id)}">Bỏ</button></div></article>`).join("")}</div><h2 class="t-h2">Đã chia sẻ</h2>`;
  try {
    if (toi.qt) goi("bao-cao").then((b) => { const e = goc.querySelector("#so-bc"); if (e && b.length) e.textContent = ` (${b.length})` }).catch(() => { });
    const l = await goi(tab == "bc" ? "bao-cao" : "tai-lieu" + (tab == "het" ? "?het=1" : "")), e = goc.querySelector("#ds"); if (!e) return;
    if (tab == "bc") { e.innerHTML = l.length ? l.map((b) => `<article class="o-the t-tl"><div><b>${esc(b.ten || "Tài liệu đã xóa")}</b><small>${esc(b.mail || "")}, báo lúc ${ngay(b.luc)}</small><p>${esc(b.ly_do)}</p></div><div class="t-nut"><a class="nut" href="/${esc(b.tl)}" target="_blank">Xem</a><button class="nut" data-n="xong-bc" data-i="${b.so}">Bỏ qua</button><button class="nut t-xoa" data-n="xoa" data-i="${esc(b.tl)}" data-ten="${esc(b.ten || "")}">Xóa tài liệu</button></div></article>`).join("") : '<p class="dan">Chưa có báo cáo nào.</p>'; return }
    dsNay = l; goc.querySelector("#tim-tl").hidden = l.length < 6; if (!l.length && !nh.length && tab == "toi") moTao(); veDs();
  } catch (e) { if (e.ma == 401 || e.ma == 403) { toi = null; veVao(); if (e.ma == 403) bao(e.loi); return } const x = goc.querySelector("#ds"); if (x) x.innerHTML = `<p class="hop luu">${esc(e.loi)}</p>` }
}

/* man hinh sua */
async function moSua(n, sua) {
  dang = n; goc.dataset.v = "sua"; if (!location.hash.startsWith("#sua/")) history.pushState(0, "", "#sua/" + n.id); else history.replaceState(0, "", "#sua/" + n.id);
  goc.innerHTML = `<div class="t-bar"><button class="nut" data-n="nha">${ic("trai")}Thư viện</button><span class="tt" role="status"></span>${n.moi ? "" : '<button class="nut" data-n="link-nay">Đường dẫn</button>'}<button class="nut chinh" data-n="chia">${ic("chia")}${n.moi ? "Chia sẻ" : n.ngung ? "Chia sẻ lại" : "Cập nhật bản chia sẻ"}</button></div><div id="khung"></div>`;
  if (!n.duLieu.tacGia && n.moi && toi.ten) n.duLieu.tacGia = toi.ten;
  K.mo(n.duLieu, goc.querySelector("#khung"), { khongHash: true, chiaSe: false, sua }); if (n.chuaLuu) K.daDoi(true); noiTt();
  clearInterval(hen); hen = setInterval(tuLuu, 3000);
}
const noiTt = (t) => { const e = goc.querySelector(".t-bar .tt"); if (e) e.textContent = t || (dang.moi ? "Bản nháp, chỉ mình bạn thấy. Bấm thử, sửa xong thì chia sẻ." : dang.ngung ? "Tài liệu đang ngừng chia sẻ. Thêm lại ảnh nếu cần rồi nhấn Chia sẻ lại." : dang.chuaLuu ? "Có thay đổi chưa cập nhật, đã lưu tạm trên máy này." : "Mọi người đang xem đúng bản này.") };
async function tuLuu() { if (!dang || !K.daDoi()) return; K.daDoi(false); dang.chuaLuu = 1; dang.luc = Date.now(); dang.duLieu = K.lay(); await luuNhap(JSON.parse(JSON.stringify(dang))); noiTt() }
async function taoMoi(t, tep) { let d; try { d = typeof t == "string" ? K.doc(t) : t; K.kiem(d) } catch (e) { return bao("Chưa đọc được: " + e.message + ". Nhờ trợ lý “in lại dữ liệu cho đúng JSON”.") } delete d.khoa; const n = { id: "moi" + Date.now().toString(36), moi: 1, luc: Date.now(), phienBan: 0, duLieu: d }; await luuNhap(n); await moSua(n); if (tep) K.layAnh(tep) }
async function suaTaiLieu(id) {
  const nh = await layNhap(id); if (nh?.moi) return moSua(nh);
  let r; try { r = await goi("tai-lieu/" + id) } catch (e) { if (nh) { bao(e.loi + " Mở bản lưu trên máy."); return moSua(nh, true) } bao(e.loi); history.replaceState(0, "", "/"); return veNha() }
  if (!nh) return moSua({ id, phienBan: r.phienBan, ngung: r.ngung, luc: Date.now(), duLieu: r.duLieu }, true);
  if (nh.phienBan == r.phienBan) return moSua(nh, true);
  const d = lop(`<h2>Có hai bản khác nhau</h2><p>Máy này còn bản sửa dở lúc ${ngay(nh.luc)}, nhưng tài liệu đã được cập nhật ở nơi khác sau đó.</p><div class="hang"><button class="nut" data-a>Dùng bản sửa dở</button><button class="nut chinh" data-b>Dùng bản mới nhất</button></div>`);
  d.querySelector("[data-a]").onclick = () => { d.remove(); nh.phienBan = r.phienBan; moSua(nh, true) }; d.querySelector("[data-b]").onclick = async () => { d.remove(); await xoaNhap(id); moSua({ id, phienBan: r.phienBan, luc: Date.now(), duLieu: r.duLieu }, true) };
}

/* chia se: tai anh, giong doc len truoc, noi dung sau; dut giua chung thi bam lai la chay tiep */
const nhiPhan = (u) => { const i = u.indexOf(","), b = atob(u.slice(i + 1)), a = new Uint8Array(b.length); for (let k = 0; k < b.length; k++) a[k] = b.charCodeAt(k); return new Blob([a]) };
function hopChia() {
  const D = K.lay(), s = JSON.stringify({ ...D, anhs: 0, tiengs: 0, logo: 0, bia: 0 }), cb = (s.match(/\[cần bổ sung/g) || []).length, dung = new Set(); let thieu = 0; D.bai.forEach((b) => b.buoc.forEach((x) => { if (x.anh != null) { dung.add(String(x.anh).trim()); if (!D.anhs[String(x.anh).trim()]) thieu++ } }));
  const d = lop(`<h2>${dang.moi ? "Chia sẻ tài liệu" : "Cập nhật bản chia sẻ"}</h2>${cb ? `<p class="hop luu">Còn ${cb} chỗ ghi [cần bổ sung].</p>` : ""}${thieu ? `<p class="hop luu">${thieu} bước chưa có ảnh thật, đang dùng hình mô phỏng.</p>` : ""}<p>Ai có đường dẫn đều xem được, không cần đăng nhập. Xem lại ảnh và chữ, <strong>không để lộ họ tên thật, số căn cước, hồ sơ người bệnh, học sinh</strong>.</p><p class="dan">${LUAT}</p><div class="t-td" hidden><i></i></div><p class="dan" role="status"></p><div class="hang"><button class="nut" data-dong>Để sau</button><button class="nut chinh" data-ok>${dang.moi ? "Chia sẻ" : "Cập nhật"}</button></div>`), noi = d.querySelector("[role=status]"), n = d.querySelector("[data-ok]");
  n.onclick = async () => { n.disabled = true; try { const id = await dayLen(dung, (a, b, t) => { d.querySelector(".t-td").hidden = !b; if (b) d.querySelector(".t-td i").style.width = a / b * 100 + "%"; noi.textContent = t }); d.remove(); hopLink(id, K.lay().ten) } catch (e) { if (e.ma == 409) { d.remove(); return hopTrung() } noi.textContent = e.loi || "Chưa chia sẻ được. Bấm lại để chạy tiếp."; if (!e.loi) console.error(e); n.disabled = false; n.textContent = "Thử lại" } };
}
async function dayLen(dung, tien, deLen) {
  const D = K.lay(), gio = new Date(), n = dang; D.capNhat = ngay(gio);
  tien(0, 0, "Đang chuẩn bị."); if (n.moi && !n.may) { n.may = (await goiVao("tai-lieu", "POST", { ten: D.ten })).id; await luuNhap(JSON.parse(JSON.stringify({ ...n, duLieu: D }))) }
  const id = n.may || n.id, v = []; for (const k of Object.keys(D.anhs)) { if (!dung.has(k)) delete D.anhs[k]; else if (/^data:/.test(D.anhs[k])) v.push([D.anhs, k]) } for (const k of Object.keys(D.tiengs)) if (/^data:/.test(D.tiengs[k])) v.push([D.tiengs, k]); for (const k of ["logo", "bia"]) if (/^data:/.test(D[k] || "")) v.push([D, k]);
  let xong = 0; const tong = v.length, chay = async () => { while (v.length) { const [o, k] = v.shift(); try { o[k] = (await goiVao(`tai-lieu/${id}/tep`, "POST", nhiPhan(o[k]), true)).duong } catch (e) { v.length = 0; throw e } tien(++xong, tong, `Đang tải ảnh và giọng đọc ${xong}/${tong}.`) } }; if (tong) { tien(0, tong, `Đang tải ảnh và giọng đọc 0/${tong}.`); await chay().then(() => 0) }
  tien(1, 1, "Đang lưu nội dung."); const r = await goiVao("tai-lieu/" + id, "PUT", { duLieu: D, phienBan: n.phienBan, deLen: deLen || undefined });
  await xoaNhap(n.id); const moi = n.moi; Object.assign(n, { id, phienBan: r.phienBan, duLieu: D }); const lai = n.ngung; delete n.ngung; delete n.moi; delete n.may; delete n.chuaLuu; K.daDoi(false); history.replaceState(0, "", "#sua/" + id);
  if (lai) goc.querySelector('[data-n="chia"]').innerHTML = ic("chia") + "Cập nhật bản chia sẻ"; if (moi) { goc.querySelector('[data-n="chia"]').innerHTML = ic("chia") + "Cập nhật bản chia sẻ"; goc.querySelector(".t-bar .tt").insertAdjacentHTML("afterend", '<button class="nut" data-n="link-nay">Đường dẫn</button>') } noiTt(); return id;
}
function hopTrung() { const d = lop('<h2>Tài liệu vừa được cập nhật ở nơi khác</h2><p>Ghi đè thì bản kia mất. Mở bản mới nhất thì phần đang sửa ở đây mất.</p><div class="hang"><button class="nut" data-dong>Để sau</button><button class="nut" data-m>Mở bản mới nhất</button><button class="nut chinh" data-g>Ghi đè</button></div>'); d.querySelector("[data-m]").onclick = async () => { d.remove(); const id = dang.id; await xoaNhap(id); suaTaiLieu(id) }; d.querySelector("[data-g]").onclick = async (e) => { e.target.disabled = true; const D = K.lay(), s = new Set(); D.bai.forEach((b) => b.buoc.forEach((x) => x.anh != null && s.add(String(x.anh).trim()))); try { const id = await dayLen(s, () => { }, true); d.remove(); hopLink(id, D.ten) } catch (x) { e.target.disabled = false; bao(x.loi || "Chưa ghi được.") } } }
function hopLink(id, ten) {
  const l = location.origin + "/" + id, q = qrcode(0, "M"); q.addData(l); q.make(); const a = q.createDataURL(8, 16);
  const d = lop(`<h2>Đường dẫn chia sẻ</h2><p>${esc(ten)}</p><div class="t-link"><input readonly aria-label="Đường dẫn" value="${esc(l)}"><button class="nut chinh" data-c>Sao chép</button></div><img class="t-qr" alt="Mã QR mở tài liệu" src="${a}"><p class="dan">Lần sau cập nhật, đường dẫn và mã QR này vẫn dùng được.</p><div class="hang"><a class="nut" style="text-decoration:none" download="ma-qr-${id}.gif" href="${a}">Tải mã QR</a><a class="nut" style="text-decoration:none" href="/${id}" target="_blank">Mở xem</a><button class="nut" data-dong>Xong</button></div>`); d.querySelector("[data-c]").onclick = () => K.chep(l); d.querySelector("input").onclick = (e) => e.target.select();
}
const N = {
  mo: () => { const t = goc.querySelector("#ma").value.trim(); t ? taoMoi(t, fGoc) : bao("Dán mã trợ lý đưa vào ô số 1 trước đã.") }, tao: () => moTao(true), "dong-tao": () => { goc.querySelector("#cho-tao").innerHTML = ""; goc.querySelector('[data-n="tao"]').hidden = false; if (location.hash) history.replaceState(0, "", "/") }, goc: () => K.chonFile(".docx,.docm,.xlsx,.xlsm,.pdf,.pptx,.pptm,.doc,.xls,.ppt", true, (f) => { if (f[0]) { fGoc = f; const e = goc.querySelector("#ten-goc"); if (e) e.textContent = "Đã chọn " + f.map((x) => x.name).join(", ") } }),
  "chep-link": (n) => K.chep(location.origin + "/" + n.dataset.i), "mo-lai": async (n) => { await suaTaiLieu(n.dataset.i); bao("Thêm lại ảnh nếu cần, rồi nhấn Chia sẻ lại.") }, "chep-ma": async (n) => { const r = await goi("tai-lieu/" + n.dataset.i); K.chep(K.maNguon({ ...r.duLieu, anhs: undefined, tiengs: undefined, logo: undefined, bia: undefined })) }, file: () => K.chonFile(".html,.htm,.json,.txt", false, (f) => f[0] && K.docFile(f[0], "readAsText").then((t) => taoMoi(t, fGoc))),
  ra: async () => { try { await goi("dang-xuat", "POST", {}) } catch { } try { google.accounts.id.disableAutoSelect() } catch { } toi = null; history.replaceState(0, "", "/"); veVao() }, tab: (n) => { tab = n.dataset.t; veNha() }, sua: (n) => suaTaiLieu(n.dataset.i), "sua-nhap": (n) => suaTaiLieu(n.dataset.i),
  "bo-nhap": (n) => hoi("Bỏ bản sửa dở này?", "Phần chưa chia sẻ sẽ mất hẳn.", "Bỏ", async () => { await xoaNhap(n.dataset.i); veNha() }), xoa: (n) => hoi("Xóa tài liệu?", `“${esc(n.dataset.ten)}” sẽ mất hẳn, đường dẫn đã gửi không mở được nữa.`, "Xóa", async () => { await goi("tai-lieu/" + n.dataset.i, "DELETE"); await xoaNhap(n.dataset.i); bao("Đã xóa."); veNha() }),
  "xong-bc": async (n) => { await goi("bao-cao/" + n.dataset.i, "DELETE"); veNha() }, link: (n) => hopLink(n.dataset.i, n.dataset.ten), "link-nay": () => hopLink(dang.id, K.lay().ten), nha: async () => { await tuLuu(); history.pushState(0, "", "/"); veNha() }, chia: async () => { await tuLuu(); hopChia() }
};
function hoi(t, m, nut, f) { const d = lop(`<h2>${t}</h2><p>${m}</p><div class="hang"><button class="nut" data-dong>Không</button><button class="nut chinh" data-ok>${nut}</button></div>`); d.querySelector("[data-ok]").onclick = async (e) => { e.target.disabled = true; try { await f(); d.remove() } catch (x) { e.target.disabled = false; bao(x.loi || "Chưa làm được. Thử lại.") } } }
goc.addEventListener("click", (e) => { const n = e.target.closest("[data-n]"); if (n && N[n.dataset.n]) Promise.resolve(N[n.dataset.n](n)).catch((x) => bao(x.loi || "Có lỗi. Thử lại.")) });
/* dan ma o bat ky dau trong thu vien la mo luon */
addEventListener("paste", (e) => { if (goc.dataset.v != "nha" || !toi || /INPUT|TEXTAREA/.test(e.target.tagName) || doc.querySelector(".lop")) return; const t = e.clipboardData?.getData("text") || ""; if (/"bai"\s*:/.test(t)) { e.preventDefault(); moTao(true); goc.querySelector("#ma").value = t; bao("Đã nhận mã. Chọn tài liệu gốc nếu có ảnh, rồi nhấn Mở và bấm thử.") } });
addEventListener("popstate", async () => { await tuLuu(); dinhTuyen() }); addEventListener("pagehide", () => { tuLuu() });

/* nhan tai lieu tu nut Chia se cua file mo o noi khac */
let nhan = null;
if (location.hash == "#nhan" && window.opener) { nhan = new Promise((x) => { const h = setTimeout(() => x(null), 25e3); addEventListener("message", (e) => { if (e.source != window.opener || !e.data) return; if (e.data.tl == "hoi") return window.opener.postMessage({ tl: "san-sang" }, "*"); if (e.data.tl == "du-lieu" && e.data.duLieu) { clearTimeout(h); x(e.data.duLieu) } }) }); window.opener.postMessage({ tl: "san-sang" }, "*") }
async function dinhTuyen() {
  if (!toi) return veVao(); const h = /^#sua\/([a-z0-9]+)$/.exec(location.hash); if (h) return suaTaiLieu(h[1]); if (location.hash && location.hash != "#tao") history.replaceState(0, "", "/"); veNha();
}
(async () => {
  if (nhan) { goc.innerHTML = '<main class="t-vao"><h1>Đang nhận tài liệu</h1></main>'; const d = await nhan; if (d) { try { K.kiem(d); const n = { id: "moi" + Date.now().toString(36), moi: 1, luc: Date.now(), phienBan: 0, duLieu: d }; await luuNhap(n); history.replaceState(0, "", "#sua/" + n.id) } catch { bao("Tài liệu nhận được bị lỗi.") } } else { bao("Chưa nhận được tài liệu. Dán mã hoặc chọn file để mở."); history.replaceState(0, "", "/") } }
  try { const t = await goi("toi"); if (t.mail) toi = t } catch (e) { bao(e.loi) } dinhTuyen();
})();
