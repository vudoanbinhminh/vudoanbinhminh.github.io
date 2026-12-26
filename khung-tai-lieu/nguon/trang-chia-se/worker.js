const MB = 1048576, TRAN_TL = 10 * MB, TRAN_KHO = 8192 * MB, TRAN_JSON = 700 * 1024, TRAN_TEP = 3 * MB, MOI_NGAY = 40;
const bam = async (s) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", typeof s == "string" ? new TextEncoder().encode(s) : s))].map((x) => x.toString(16).padStart(2, "0")).join("");
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const b64 = (u) => btoa(String.fromCharCode(...new Uint8Array(u))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const tu64 = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const chuoi = (s) => new TextDecoder().decode(tu64(s));
class Loi extends Error { constructor(ma, loi) { super(loi); this.ma = ma } }
const CHUNG = { "x-content-type-options": "nosniff", "referrer-policy": "strict-origin-when-cross-origin", "strict-transport-security": "max-age=31536000" };
const json = (d, ma = 200, h = {}) => new Response(JSON.stringify(d), { status: ma, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...CHUNG, ...h } });

/* danh sach email tu Google Sheet */
function chuanEmail(e) {
  e = String(e || "").trim().toLowerCase(); const i = e.lastIndexOf("@"); if (i < 1) return "";
  let a = e.slice(0, i), b = e.slice(i + 1); if (b == "googlemail.com") b = "gmail.com"; if (b == "gmail.com") a = a.split("+")[0].replace(/\./g, ""); return a + "@" + b;
}
function docCsv(t) {
  const r = [[]]; let o = "", q = false;
  for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c == '"') { if (t[i + 1] == '"') { o += c; i++ } else q = false } else o += c } else if (c == '"') q = true; else if (c == ",") { r.at(-1).push(o); o = "" } else if (c == "\n") { r.at(-1).push(o); o = ""; r.push([]) } else if (c != "\r") o += c }
  r.at(-1).push(o); return r;
}
const bo = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").trim();
function lapDanhSach(csv) {
  const h = docCsv(csv), i = h.findIndex((r) => r.some((c) => bo(c) == "email")); if (i < 0) throw new Error("Sheet không có cột Email");
  const cot = h[i].map(bo), e = cot.indexOf("email"), q = cot.indexOf("quyen"), t = cot.indexOf("ten"), d = {};
  for (const r of h.slice(i + 1)) { const m = chuanEmail(r[e]); if (!m || d[m]?.quyen == "khoa") continue; const x = bo(r[q]); d[m] = { quyen: x == "quan tri" ? "qt" : x == "khoa" ? "khoa" : "dang", ten: (r[t] || "").trim() } }
  return d;
}
let nhoDs = null;
async function danhSach(env) {
  if (nhoDs && Date.now() - nhoDs.luc < 6e4) return nhoDs.ds;
  try {
    const r = await fetch(`${env.GOC_SHEET || "https://docs.google.com"}/spreadsheets/d/${env.SHEET_ID}/export?format=csv&t=${Date.now()}`, { signal: AbortSignal.timeout(8000) }), t = await r.text();
    if (!r.ok || !/csv/.test(r.headers.get("content-type") || "")) throw new Error("Sheet trả về " + r.status);
    const ds = lapDanhSach(t); nhoDs = { luc: Date.now(), ds };
    await env.DB.prepare("INSERT INTO cau_hinh(khoa,gia_tri,luc) VALUES('ds',?1,?2) ON CONFLICT(khoa) DO UPDATE SET gia_tri=?1,luc=?2 WHERE gia_tri<>?1 OR luc<?2-3600000").bind(JSON.stringify(ds), Date.now()).run();
    return ds;
  } catch (e) { /* Google loi: dung ban luu toi da 24 gio */
    console.error("danh sach", e.message); const l = await env.DB.prepare("SELECT gia_tri,luc FROM cau_hinh WHERE khoa='ds'").first();
    if (l && Date.now() - l.luc < 864e5) { nhoDs = { luc: Date.now(), ds: JSON.parse(l.gia_tri) }; return nhoDs.ds }
    throw new Loi(503, "Chưa đọc được danh sách email trên Google Sheet. Thử lại sau ít phút.");
  }
}

/* dang nhap Google */
let nhoKhoa = null;
async function khoaGoogle(kid, env) {
  if (!nhoKhoa || Date.now() - nhoKhoa.luc > 36e5 || (!nhoKhoa.k[kid] && Date.now() - nhoKhoa.luc > 6e4)) { const k = {}; for (const x of (await (await fetch(env.JWKS || "https://www.googleapis.com/oauth2/v3/certs")).json()).keys) k[x.kid] = x; nhoKhoa = { luc: Date.now(), k } }
  return nhoKhoa.k[kid];
}
async function xacMinh(t, env) {
  const p = String(t || "").split("."), hong = () => new Loi(401, "Phiếu đăng nhập không hợp lệ hoặc đã hết hạn. Đăng nhập lại.");
  let h, d; try { h = JSON.parse(chuoi(p[0])); d = JSON.parse(chuoi(p[1])); tu64(p[2]) } catch { throw hong() }
  const j = h.alg == "RS256" && await khoaGoogle(h.kid, env); if (!j) throw hong();
  const k = await crypto.subtle.importKey("jwk", { kty: "RSA", n: j.n, e: j.e }, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  const dung = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", k, tu64(p[2]), new TextEncoder().encode(p[0] + "." + p[1]));
  if (!dung || d.aud !== env.CLIENT_ID || !["accounts.google.com", "https://accounts.google.com"].includes(d.iss) || !(d.exp > Date.now() / 1000 - 60) || d.email_verified !== true) throw hong();
  if (!/@(gmail|googlemail)\.com$/i.test(d.email) && !d.hd) throw new Loi(403, "Chỉ nhận tài khoản Gmail hoặc Google Workspace.");
  return d;
}
const khoaKy = (env) => crypto.subtle.importKey("raw", new TextEncoder().encode(env.KHOA_PHIEN), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
async function taoPhien(env, d) { const a = b64(new TextEncoder().encode(JSON.stringify({ e: chuanEmail(d.email), m: d.email, t: d.name || "", h: Date.now() + 30 * 864e5 }))); return a + "." + b64(await crypto.subtle.sign("HMAC", await khoaKy(env), new TextEncoder().encode(a))) }
async function nguoi(req, env, can = true) {
  const c = /(?:^|;\s*)__Host-tl=([\w-]+)\.([\w-]+)/.exec(req.headers.get("cookie") || "");
  if (c && await crypto.subtle.verify("HMAC", await khoaKy(env), tu64(c[2]), new TextEncoder().encode(c[1]))) {
    const p = JSON.parse(chuoi(c[1])); if (p.h > Date.now()) { const x = (await danhSach(env))[p.e]; if (x && x.quyen != "khoa") return { email: p.e, mail: p.m, ten: x.ten || p.t, qt: x.quyen == "qt" }; if (can) throw new Loi(403, "Email này không còn trong danh sách được đăng.") }
  }
  if (can) throw new Loi(401, "Cần đăng nhập.");
  return null;
}
const COOKIE = "__Host-tl=%; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=";

/* lam sach du lieu: chi giu khoa biet truoc */
function lamSach(d, id) {
  if (!d || typeof d != "object") throw new Loi(400, "Dữ liệu trống.");
  const S = (x, n = 2000) => x == null || typeof x == "object" ? undefined : String(x).slice(0, n), M = (x, n) => (Array.isArray(x) ? x : []).slice(0, n), http = (x) => /^https:\/\/[^\s"'<>]+$/.test(x || "") ? String(x).slice(0, 600) : undefined;
  const tep = (x) => typeof x == "string" && x.startsWith(`/t/${id}/`) && /^\/t\/[a-z0-9]+\/[0-9a-f]{32}\.(webp|jpg|png|gif|mp3|m4a|wav|ogg)$/.test(x) ? x : undefined;
  const cap = (x) => M(x, 200).map((t) => M(t, 2).map((y) => S(y) || "")).filter((t) => t[0]), kho = (o, n) => { const r = {}; for (const [k, v] of Object.entries(o && typeof o == "object" ? o : {}).slice(0, n)) if (tep(v)) r[k.slice(0, 200)] = v; return r };
  const man = (m) => m && { ten: S(m.ten, 120), menu: M(m.menu, 30).map((x) => S(x, 120) || ""), nd: M(m.nd, 40).map((x) => S(x, 500) || "") };
  const buoc = (s) => ({ lam: S(s?.lam, 12), ngan: S(s?.ngan, 80), viec: S(s?.viec) || "", thay: S(s?.thay), meo: S(s?.meo), luuY: S(s?.luuY), chep: S(s?.chep, 8000), video: http(s?.video), anh: S(s?.anh, 200), goc: S(s?.goc, 200), vung: Array.isArray(s?.vung) && s.vung.length == 4 && s.vung.every((n) => Number.isFinite(n)) ? s.vung : undefined, mh: s?.mh ? man(s.mh) : undefined });
  const o = {
    ten: S(d.ten, 200) || "Tài liệu hướng dẫn", phanMem: S(d.phanMem, 80), moTa: S(d.moTa, 500), tacGia: S(d.tacGia, 120), mauSac: S(d.mauSac, 10), ghiChu: S(d.ghiChu), capNhat: S(d.capNhat, 40), logo: tep(d.logo), bia: tep(d.bia),
    vai: M(d.vai, 30).map((v) => ({ id: S(v?.id, 60), ten: S(v?.ten, 80), moTa: S(v?.moTa, 200) })), chang: M(d.chang, 30).map((c) => S(c, 120) || ""), tuDien: cap(d.tuDien), anhs: kho(d.anhs, 400), tiengs: kho(d.tiengs, 1000),
    bai: M(d.bai, 80).map((b) => ({ ten: S(b?.ten, 200), ngan: S(b?.ngan, 80), chang: parseInt(b?.chang) || 1, vai: M(b?.vai, 30).map((x) => S(x, 60)), dung: S(b?.dung, 500), phut: S(b?.phut, 10), phu: b?.phu ? true : undefined, ketQua: S(b?.ketQua), loi: cap(b?.loi), buoc: M(b?.buoc, 80).map(buoc) }))
  };
  if (d.phatAm && typeof d.phatAm == "object") o.phatAm = Object.fromEntries(Object.entries(d.phatAm).slice(0, 100).map(([k, v]) => [k.slice(0, 60), S(v, 200) || ""]));
  if (!o.bai.some((b) => b.buoc.length)) throw new Loi(400, "Tài liệu chưa có bước nào.");
  return o;
}
const DUOI = { webp: "image/webp", jpg: "image/jpeg", png: "image/png", gif: "image/gif", mp3: "audio/mpeg", m4a: "audio/mp4", wav: "audio/wav", ogg: "audio/ogg" };
function loaiTep(u) {
  const c = (i, n) => String.fromCharCode(...u.slice(i, i + n)), r = c(0, 4) == "RIFF" && c(8, 4);
  return r == "WEBP" ? "webp" : r == "WAVE" ? "wav" : u[0] == 0xff && u[1] == 0xd8 ? "jpg" : c(1, 3) == "PNG" ? "png" : c(0, 4) == "GIF8" ? "gif" : c(0, 3) == "ID3" || (u[0] == 0xff && (u[1] & 0xe0) == 0xe0) ? "mp3" : c(4, 4) == "ftyp" ? "m4a" : c(0, 4) == "OggS" ? "ogg" : null;
}
const maMoi = () => [...crypto.getRandomValues(new Uint8Array(8))].map((x) => "abcdefghjkmnpqrstuvwxyz23456789"[x % 31]).join("");
async function cuaToi(env, id, n) { const t = await env.DB.prepare("SELECT * FROM tai_lieu WHERE id=?").bind(id).first(); if (!t) throw new Loi(404, "Không có tài liệu này."); if (t.email != n.email && !n.qt) throw new Loi(403, "Tài liệu này của người khác."); return t }
async function donKho(env, dau, giu) { let c, tong = 0; do { const l = await env.KHO.list({ prefix: dau, cursor: c }), xoa = []; for (const o of l.objects) if (giu?.has(o.key)) tong += o.size; else xoa.push(o.key); if (xoa.length) await env.KHO.delete(xoa); c = l.truncated ? l.cursor : null } while (c); return tong }

/* luat giu chia se: 6 thang gan nhat phai co it nhat 10 nguoi xem khac nhau */
const NGUOI_TOI_THIEU = 10, SO_THANG = 6;
const lui = (l, n) => { const d = new Date(l), g = d.getUTCDate(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() - n); d.setUTCDate(Math.min(g, new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate())); return +d };
async function ghiKhach(req, env, d) {
  const id = String(d.id || ""), t = /^[a-z0-9]{8}$/.test(id) && await env.DB.prepare("SELECT email FROM tai_lieu WHERE id=? AND phien_ban>0 AND ngung=0").bind(id).first(); if (!t || /bot|crawl|spider|externalhit/i.test(req.headers.get("user-agent") || "")) return;
  try { const n = await nguoi(req, env, false); if (n && n.email == t.email) return } catch { }
  const k = (await bam(env.KHOA_PHIEN + id + (/^[a-z0-9]{20,40}$/.test(d.k || "") ? d.k : (req.headers.get("cf-connecting-ip") || "") + (req.headers.get("user-agent") || "")))).slice(0, 20), l = Date.now();
  await env.DB.prepare("INSERT INTO khach(tl,k,luc) VALUES(?1,?2,?3) ON CONFLICT(tl,k) DO UPDATE SET luc=?3 WHERE luc<?3-86400000").bind(id, k, l).run();
}
/* chay moi dem: tai lieu it nguoi xem thi ngung chia se, chi giu ma */
async function donDep(env, bayGio = Date.now()) {
  const moc = lui(bayGio, SO_THANG), ds = (await env.DB.prepare("SELECT id,ngung FROM tai_lieu t WHERE phien_ban>0 AND ((ngung=0 AND chia_tu>0 AND chia_tu<=?1 AND (SELECT COUNT(*) FROM khach k WHERE k.tl=t.id AND k.luc>?1)<?2) OR (ngung>0 AND kich_thuoc>?3)) ORDER BY chia_tu LIMIT 40").bind(moc, NGUOI_TOI_THIEU, TRAN_JSON).all()).results;
  for (const t of ds) {
    if (!t.ngung) await env.DB.prepare("UPDATE tai_lieu SET ngung=? WHERE id=?").bind(bayGio, t.id).run();
    const o = await env.KHO.get(`tl/${t.id}.json`); let dai = 0; if (o) { const d = JSON.parse(await o.text()); d.anhs = {}; d.tiengs = {}; delete d.logo; delete d.bia; const s = JSON.stringify(d).replace(/</g, "\\u003c"); dai = s.length; await env.KHO.put(`tl/${t.id}.json`, s, { httpMetadata: { contentType: "application/json" } }) }
    await donKho(env, `tep/${t.id}/`); await env.DB.prepare("UPDATE tai_lieu SET kich_thuoc=? WHERE id=?").bind(dai, t.id).run(); console.log("ngung chia se", t.id);
  }
  await env.DB.prepare("DELETE FROM khach WHERE luc<=?1 OR tl NOT IN (SELECT id FROM tai_lieu)").bind(moc).run(); return ds.map((t) => t.id);
}

async function api(req, env, u) {
  const m = req.method, p = u.pathname.slice(5).split("/");
  if (m != "GET" && req.headers.get("origin") !== u.origin) throw new Loi(403, "Yêu cầu không đến từ trang này.");
  const than = async (n = 1e4) => { const t = await req.text(); if (t.length > n) throw new Loi(413, "Nội dung quá lớn."); try { return JSON.parse(t) } catch { throw new Loi(400, "Dữ liệu gửi lên bị lỗi.") } };
  if (p[0] == "dang-nhap" && m == "POST") {
    const d = await xacMinh((await than()).phieu, env), x = (await danhSach(env))[chuanEmail(d.email)];
    if (!x || x.quyen == "khoa") throw new Loi(403, `Email ${d.email} chưa có trong danh sách được đăng. Nhờ người quản trị thêm vào.`);
    return json({ mail: d.email, ten: x.ten || d.name, qt: x.quyen == "qt" }, 200, { "set-cookie": COOKIE.replace("%", await taoPhien(env, d)) + 30 * 86400 });
  }
  if (p[0] == "dang-xuat" && m == "POST") return json({ ok: 1 }, 200, { "set-cookie": COOKIE.replace("%", "") + 0 });
  if (p[0] == "toi") { const n = await nguoi(req, env, false); return json(n ? { mail: n.mail, ten: n.ten, qt: n.qt, sheet: n.qt ? `https://docs.google.com/spreadsheets/d/${env.SHEET_ID}/edit` : undefined } : {}) }
  if (p[0] == "bao-cao" && m == "POST") {
    const d = await than(), l = Date.now(), ip = (await bam(env.KHOA_PHIEN + (req.headers.get("cf-connecting-ip") || ""))).slice(0, 16);
    if ((await env.DB.prepare("SELECT COUNT(*) n FROM bao_cao WHERE ip=? AND luc>?").bind(ip, l - 864e5).first()).n >= 5) throw new Loi(429, "Bạn đã báo nhiều lần hôm nay.");
    if (!await env.DB.prepare("SELECT 1 FROM tai_lieu WHERE id=?").bind(String(d.id)).first()) throw new Loi(404, "Không có tài liệu này.");
    await env.DB.prepare("INSERT INTO bao_cao(tl,ly_do,luc,ip) VALUES(?,?,?,?)").bind(String(d.id), String(d.lyDo || "").slice(0, 1000), l, ip).run(); return json({ ok: 1 });
  }
  if (p[0] == "xem" && m == "POST") { await ghiKhach(req, env, await than(500)); return json({ ok: 1 }) }
  const n = await nguoi(req, env);
  if (p[0] == "bao-cao") { if (!n.qt) throw new Loi(403, "Chỉ quản trị xem được."); if (m == "DELETE") { await env.DB.prepare("DELETE FROM bao_cao WHERE so=?").bind(+p[1]).run(); return json({ ok: 1 }) } return json((await env.DB.prepare("SELECT b.so,b.tl,b.ly_do,b.luc,t.ten,t.mail FROM bao_cao b LEFT JOIN tai_lieu t ON t.id=b.tl ORDER BY b.luc DESC LIMIT 200").all()).results) }
  if (p[0] == "tai-lieu" && !p[1]) {
    if (m == "GET") { const q = `SELECT id,ten,mail,tao,sua,so_bai,so_buoc,kich_thuoc,luot_xem,phien_ban,chia_tu,ngung,(SELECT COUNT(*) FROM khach k WHERE k.tl=t.id AND k.luc>${lui(Date.now(), SO_THANG)}) nguoi FROM tai_lieu t`; return json((await (u.searchParams.get("het") && n.qt ? env.DB.prepare(q + " ORDER BY sua DESC LIMIT 1000") : env.DB.prepare(q + " WHERE email=? ORDER BY sua DESC LIMIT 500").bind(n.email)).all()).results) }
    if (m == "POST") {
      const l = Date.now(), ten = String((await than()).ten || "Tài liệu").slice(0, 200), k = await env.DB.prepare("SELECT COALESCE(SUM(kich_thuoc),0) tong, COALESCE(SUM(email=?1 AND tao>?2),0) hom FROM tai_lieu").bind(n.email, l - 864e5).first();
      if (k.tong > TRAN_KHO) throw new Loi(507, "Kho đã gần đầy. Báo người quản trị."); if (k.hom >= MOI_NGAY) throw new Loi(429, `Mỗi ngày tạo tối đa ${MOI_NGAY} tài liệu.`);
      const id = maMoi(); await env.DB.prepare("INSERT INTO tai_lieu(id,email,mail,ten,tao,sua) VALUES(?,?,?,?,?,?)").bind(id, n.email, n.mail, ten, l, l).run(); return json({ id });
    }
  }
  if (p[0] == "tai-lieu" && p[1]) {
    const t = await cuaToi(env, p[1], n), id = t.id, khoa = `tl/${id}.json`;
    if (m == "GET") { const o = await env.KHO.get(khoa); if (!o) throw new Loi(404, "Tài liệu này chưa chia sẻ xong."); return json({ duLieu: JSON.parse(await o.text()), phienBan: t.phien_ban, ngung: t.ngung || undefined }) }
    if (m == "DELETE") { await donKho(env, `tep/${id}/`); await env.KHO.delete(khoa); await env.DB.batch([env.DB.prepare("DELETE FROM tai_lieu WHERE id=?").bind(id), env.DB.prepare("DELETE FROM bao_cao WHERE tl=?").bind(id), env.DB.prepare("DELETE FROM khach WHERE tl=?").bind(id)]); return json({ ok: 1 }) }
    if (m == "PUT") {
      const g = await than(TRAN_JSON), d = lamSach(g.duLieu, id), s = JSON.stringify(d).replace(/</g, "\\u003c");
      const r = await env.DB.prepare("UPDATE tai_lieu SET phien_ban=phien_ban+1,chia_tu=CASE WHEN ngung>0 OR chia_tu=0 THEN ?1 ELSE chia_tu END,ngung=0,sua=?1,ten=?,mo_ta=?,so_bai=?,so_buoc=? WHERE id=? AND (phien_ban=? OR ?)").bind(Date.now(), d.ten, d.moTa || "", d.bai.length, d.bai.reduce((a, b) => a + b.buoc.length, 0), id, +g.phienBan || 0, g.deLen ? 1 : 0).run();
      if (!r.meta.changes) throw new Loi(409, "Tài liệu vừa được cập nhật ở nơi khác.");
      await env.KHO.put(khoa, s, { httpMetadata: { contentType: "application/json" } });
      const giu = new Set([...Object.values(d.anhs), ...Object.values(d.tiengs), d.logo, d.bia].filter(Boolean).map((x) => "tep" + x.slice(2))), tong = await donKho(env, `tep/${id}/`, giu);
      await env.DB.prepare("UPDATE tai_lieu SET kich_thuoc=? WHERE id=?").bind(tong + s.length, id).run(); return json({ id, phienBan: t.phien_ban + 1 });
    }
    if (m == "POST" && p[2] == "tep") {
      const nang = () => new Loi(413, "Mỗi ảnh hoặc đoạn giọng đọc tối đa 3 MB."); if (+req.headers.get("content-length") > TRAN_TEP) throw nang();
      const a = await req.arrayBuffer(), k = loaiTep(new Uint8Array(a, 0, Math.min(16, a.byteLength))); if (a.byteLength > TRAN_TEP) throw nang(); if (!k) throw new Loi(415, "Chỉ nhận ảnh JPG, PNG, WebP, GIF và âm thanh MP3, M4A, WAV, OGG.");
      const ten = (await bam(a)).slice(0, 32) + "." + k, key = `tep/${id}/${ten}`;
      if (!await env.KHO.head(key)) { const r = await env.DB.prepare("UPDATE tai_lieu SET kich_thuoc=kich_thuoc+?1 WHERE id=?2 AND kich_thuoc+?1<=?3").bind(a.byteLength, id, TRAN_TL).run(); if (!r.meta.changes) throw new Loi(413, "Tài liệu vượt 10 MB. Bớt ảnh hoặc giọng đọc."); await env.KHO.put(key, a, { httpMetadata: { contentType: DUOI[k] } }) }
      return json({ duong: `/t/${id}/${ten}` });
    }
  }
  throw new Loi(404, "Không có chức năng này.");
}

const NGUON = "https://vudoanbinhminh.id.vn";
let nhoBan = null;
async function banGiaoDien(env) { if (!nhoBan || Date.now() - nhoBan.luc > 6e4) nhoBan = { luc: Date.now(), v: (await env.DB.prepare("SELECT gia_tri FROM cau_hinh WHERE khoa='giao_dien'").first())?.gia_tri || "1" }; return nhoBan.v }
function trang(env, { ten, moTa, than, ma = 200, khung = false, url, sua }) {
  const N = env.NGUON || NGUON, G = "https://accounts.google.com/gsi/", csp = `default-src 'none'; script-src ${N}/khung-tai-lieu/ ${G}client${sua ? " 'wasm-unsafe-eval'" : ""}; ${sua ? "worker-src blob:; font-src data:; " : ""}style-src 'unsafe-inline' ${G}style; img-src 'self' data: blob: https:; media-src 'self' data: blob:; connect-src 'self' ${N} ${G}${sua ? " data: blob:" : ""}; frame-src ${G}; base-uri 'none'; form-action 'none'; frame-ancestors ${khung ? "*" : "'none'"}`;
  return new Response(`<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(ten)}</title><meta name="robots" content="noindex,nofollow"><meta property="og:title" content="${esc(ten)}"><meta property="og:description" content="${esc(moTa || "Tài liệu hướng dẫn có thể tương tác")}">${url ? `<meta property="og:url" content="${esc(url)}">` : ""}<link rel="icon" href="${NGUON}/favicon.svg"></head><body>${than}</body></html>`, { status: ma, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache", "x-robots-tag": "noindex, nofollow", "content-security-policy": csp, ...CHUNG } });
}
const VAN = (h) => `<main style="max-width:720px;margin:0 auto;padding:48px 20px;font:17px/1.6 system-ui,'Segoe UI',Roboto,sans-serif;color:#111827">${h}</main>`;
const RIENG_TU = VAN(`<h1>Quyền riêng tư</h1><p>Trang này giúp tạo và chia sẻ tài liệu hướng dẫn tương tác, do <a href="${NGUON}">Vũ Đoàn Bình Minh</a> vận hành.</p><h2>Trang lưu gì</h2><ul><li>Email và tên trên tài khoản Google khi bạn đăng nhập, chỉ để biết bạn có quyền đăng và tài liệu nào là của bạn. Trang không đọc thư, Drive hay danh bạ.</li><li>Tài liệu, ảnh, giọng đọc bạn chia sẻ, số lượt xem và số người xem. Để đếm người xem, trang đặt một mã ngẫu nhiên trong trình duyệt, máy chủ chỉ giữ bản mã hóa một chiều của mã đó trong 6 tháng.</li><li>File Word, Excel, PDF, PowerPoint bạn chọn để lấy ảnh được đọc ngay trên máy bạn, không gửi lên máy chủ. Chỉ ảnh bạn đồng ý dùng mới được tải lên khi chia sẻ.</li><li>Mã hóa một chiều của địa chỉ mạng khi có người báo vi phạm, để chặn báo tràn lan.</li></ul><h2>Ai xem được</h2><p>Ai có đường dẫn đều xem được tài liệu đã chia sẻ. Đừng đưa họ tên thật, số căn cước, hồ sơ người bệnh, học sinh vào tài liệu.</p><h2>Xóa dữ liệu</h2><p>Bạn tự xóa tài liệu trong thư viện lúc nào cũng được, xóa là mất hẳn. Tài liệu có dưới 10 người xem khác nhau trong 6 tháng sẽ tự ngừng chia sẻ: ảnh và giọng đọc bị xóa, chỉ giữ lại mã để bạn mở lại khi cần.</p><p>Trang dùng một cookie đăng nhập, không dùng cookie quảng cáo. Dữ liệu nằm trên Cloudflare.</p><p><a href="/">Về trang chính</a></p>`);
export default {
  async fetch(req, env, ctx) {
    const u = new URL(req.url), d = u.pathname;
    try {
      if (d.startsWith("/api/")) return await api(req, env, u);
      if (req.method != "GET" && req.method != "HEAD") return new Response("", { status: 405 });
      if (d == "/robots.txt") return new Response("User-agent: *\nDisallow: /\n");
      if (d == "/quyen-rieng-tu") return trang(env, { ten: "Quyền riêng tư - Tài liệu tương tác", than: RIENG_TU });
      const t = /^\/t\/([a-z0-9]+)\/([0-9a-f]{32})\.([a-z0-9]+)$/.exec(d);
      if (t && DUOI[t[3]]) {
        const o = await env.KHO.get("tep" + d.slice(2), { range: req.headers }); if (!o) return new Response("", { status: 404 });
        const h = new Headers({ "content-type": DUOI[t[3]], "cache-control": "public, max-age=31536000, immutable", "content-security-policy": "default-src 'none'; sandbox", "access-control-allow-origin": "*", "accept-ranges": "bytes", etag: o.httpEtag, ...CHUNG });
        if (!req.headers.get("range") || !o.range) return new Response(o.body, { headers: h });
        const a = o.range.offset ?? o.size - o.range.suffix, l = o.range.length ?? o.size - a; h.set("content-range", `bytes ${a}-${a + l - 1}/${o.size}`); return new Response(o.body, { status: 206, headers: h });
      }
      const v = await banGiaoDien(env), js = (f) => `<script src="${env.NGUON || NGUON}/khung-tai-lieu/${f}?v=${esc(v)}" crossorigin="anonymous"></script>`;
      if (d == "/") return trang(env, { sua: true, ten: "Tài liệu tương tác", moTa: "Tạo, sửa và chia sẻ tài liệu hướng dẫn có thể bấm thử", than: `<div id="trang" data-cid="${esc(env.CLIENT_ID)}">Đang mở</div>${js("1.js")}${js("trang.js")}` });
      const id = /^\/([a-z0-9]{8})\/?$/.exec(d)?.[1], x = id && await env.DB.prepare("SELECT ten,mo_ta,ngung FROM tai_lieu WHERE id=? AND phien_ban>0").bind(id).first(), o = x && !x.ngung && await env.KHO.get(`tl/${id}.json`);
      if (x?.ngung) return trang(env, { ten: "Tài liệu đã ngừng chia sẻ", ma: 410, than: VAN("<h1>Tài liệu đã ngừng chia sẻ</h1><p>Tài liệu này ít người xem trong 6 tháng nên hệ thống tự ngừng chia sẻ. Nhờ người đã gửi đường dẫn mở lại, đường dẫn cũ sẽ dùng tiếp được.</p>") });
      if (!o) return trang(env, { ten: "Không thấy tài liệu", ma: 404, than: VAN("<h1>Không thấy tài liệu</h1><p>Đường dẫn sai hoặc tài liệu đã bị xóa.</p>") });
      if (req.method == "GET" && !/bot|crawl|spider|externalhit/i.test(req.headers.get("user-agent") || "")) ctx.waitUntil(env.DB.prepare("UPDATE tai_lieu SET luot_xem=luot_xem+1 WHERE id=?").bind(id).run());
      return trang(env, { ten: x.ten, moTa: x.mo_ta, url: u.origin + "/" + id, khung: true, than: `<div id="khung" data-xem="${id}">Đang mở tài liệu</div><script id="du-lieu" type="application/json">${await o.text()}</script>${js("1.js")}` });
    } catch (e) {
      if (!(e instanceof Loi)) console.error(e.stack || e);
      return d.startsWith("/api/") ? json({ loi: e instanceof Loi ? e.message : "Máy chủ gặp lỗi. Thử lại sau ít phút." }, e.ma || 500) : trang(env, { ten: "Lỗi", ma: e.ma || 500, than: VAN("<h1>Trang đang gặp lỗi</h1><p>Tải lại sau ít phút.</p>") });
    }
  },
  async scheduled(ev, env, ctx) { ctx.waitUntil(donDep(env)) }
};
