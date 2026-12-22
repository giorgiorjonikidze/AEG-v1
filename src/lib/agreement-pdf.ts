// ── Signed Tour Agreement → PDF (server only) ────────────────────────────────
// Renders the English text, then the Georgian text (both from the same data the
// page shows), then a bilingual signature page with the signer's details, their
// drawn signature and an audit trail.
//
// Fonts: Helvetica for Latin text; Noto Sans Georgian (src/fonts, OFL)
// for Georgian letters. Each line is split into script runs so mixed text
// (Georgian words with Latin names, digits, € amounts) renders correctly.

import { readFileSync } from 'fs'
import path from 'path'
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage, type RGB } from 'pdf-lib'
import fontkit from '@pdf-lib/fontkit'
import { AGREEMENT_INTRO, COMPANY, prettyDate, type Booking, type Section } from '@/data/agreement'
import { AGREEMENT_KA, prettyDateKa } from '@/data/agreement-ka'

export type SignerRecord = {
  role: 'participant' | 'lead' | 'client'   // 'lead' = group agreement signed by the lead traveller; 'client' = signer books for others and does not travel
  name: string
  passport: string
  dob: string
  email: string
  phone: string
  emergency: string
  health: string
  hiking: string
  diet?: string
  statement: string     // English
  statementKa: string   // Georgian
  signaturePng: Uint8Array
  signedAt: string      // human readable, Tbilisi time
  signedAtIso: string
  ip: string
  userAgent: string
  version: string
  fingerprint: string   // SHA-256 of the agreement text (both languages)
}

const A4: [number, number] = [595.28, 841.89]
const M = 52                     // page margin
const W = A4[0] - M * 2          // content width
const INK = rgb(0.118, 0.11, 0.098)
const BODY = rgb(0.25, 0.23, 0.2)
const MUTED = rgb(0.45, 0.42, 0.38)
const TERRA = rgb(0.663, 0.278, 0.165)
const FOREST = rgb(0.137, 0.2, 0.165)
const LINE = rgb(0.86, 0.84, 0.8)
const FILL = rgb(0.957, 0.945, 0.922)

const FONT_DIR = path.join(process.cwd(), 'src', 'fonts')
let fontCache: { reg: Uint8Array; bold: Uint8Array } | null = null
function georgianFontBytes() {
  if (!fontCache) {
    fontCache = {
      reg: readFileSync(path.join(FONT_DIR, 'NotoSansGeorgian-Regular.ttf')),
      bold: readFileSync(path.join(FONT_DIR, 'NotoSansGeorgian-Bold.ttf')),
    }
  }
  return fontCache
}

const isGeorgian = (ch: string) => {
  const c = ch.codePointAt(0) ?? 0
  return (c >= 0x10a0 && c <= 0x10ff) || (c >= 0x1c90 && c <= 0x1cbf) || (c >= 0x2d00 && c <= 0x2d2f)
}

type Opts = { size?: number; bold?: boolean; color?: RGB; lead?: string; indent?: number; gap?: number }

export async function renderAgreementPdf(b: Booking, en: Section[], ka: Section[], s: SignerRecord): Promise<Uint8Array> {
  const doc = await PDFDocument.create()
  doc.registerFontkit(fontkit)
  doc.setTitle(`Tour Agreement ${b.ref} - ${s.name}`)
  doc.setAuthor(COMPANY.legalName)
  doc.setSubject(b.tour)
  doc.setCreator('adventureexpertsgeorgia.com')
  const latin = await doc.embedFont(StandardFonts.Helvetica)
  const latinBold = await doc.embedFont(StandardFonts.HelveticaBold)
  const kaBytes = georgianFontBytes()
  const geo = await doc.embedFont(kaBytes.reg)
  const geoBold = await doc.embedFont(kaBytes.bold)

  // Characters neither font can draw are replaced, never crash the render.
  // Accented letters Helvetica lacks (e.g. Lithuanian Č, Ė, Ų) lose the accent,
  // as in a passport's machine-readable line (ČEPAS -> CEPAS); anything else is '?'.
  const charCache = new Map<string, string>()
  const canDraw = (s: string) => { try { latin.encodeText(s); return true } catch { return false } }
  const clean = (t: string) => Array.from(
    t.replace(/[‘’]/g, "'").replace(/→/g, '-').replace(/№/g, 'N').replace(/\s+/g, ' '),
  ).map(ch => {
    if (isGeorgian(ch)) return ch
    let out = charCache.get(ch)
    if (out === undefined) {
      const bare = ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      out = canDraw(ch) ? ch : bare && canDraw(bare) ? bare : '?'
      charCache.set(ch, out)
    }
    return out
  }).join('')

  // Split text into runs of one script so each run uses a font that has its glyphs.
  function runs(t: string): { t: string; ka: boolean }[] {
    const out: { t: string; ka: boolean }[] = []
    const chars = Array.from(t)
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i]
      // A space before a Georgian word uses the Georgian font's (wider) space.
      const k = isGeorgian(ch) || (ch === ' ' && i + 1 < chars.length && isGeorgian(chars[i + 1]))
      const last = out[out.length - 1]
      if (last && last.ka === k) last.t += ch
      else out.push({ t: ch, ka: k })
    }
    return out
  }
  const fontFor = (ka: boolean, bold: boolean): PDFFont => (ka ? (bold ? geoBold : geo) : (bold ? latinBold : latin))
  // Noto Georgian's space is narrow next to Latin text: widen a leading space a little.
  const lead = (r: { t: string; ka: boolean }, size: number) => (r.ka && r.t.startsWith(' ') ? size * 0.12 : 0)
  const tw = (t: string, size: number, bold = false) =>
    runs(t).reduce((w, r) => w + lead(r, size) + fontFor(r.ka, bold).widthOfTextAtSize(r.t, size), 0)
  function dt(p: PDFPage, t: string, x: number, y: number, size: number, bold = false, color: RGB = BODY): number {
    for (const r of runs(t)) {
      const f = fontFor(r.ka, bold)
      x += lead(r, size)
      p.drawText(r.t, { x, y, size, font: f, color })
      x += f.widthOfTextAtSize(r.t, size)
    }
    return x
  }

  let page: PDFPage = doc.addPage(A4)
  let y = A4[1] - M

  const newPage = () => { page = doc.addPage(A4); y = A4[1] - M }
  const ensure = (h: number) => { if (y - h < M + 24) newPage() }

  function wrap(text: string, size: number, width: number, bold = false): string[] {
    const words = clean(text).split(' ')
    const lines: string[] = []
    let line = ''
    for (const w of words) {
      const t = line ? `${line} ${w}` : w
      if (tw(t, size, bold) <= width) { line = t; continue }
      if (line) lines.push(line)
      // A single word wider than the line (long passport/email): hard-break it.
      let rest = w
      while (tw(rest, size, bold) > width) {
        let i = rest.length
        while (i > 1 && tw(rest.slice(0, i), size, bold) > width) i--
        lines.push(rest.slice(0, i)); rest = rest.slice(i)
      }
      line = rest
    }
    if (line) lines.push(line)
    return lines.length ? lines : ['']
  }

  function para(text: string, o: Opts = {}) {
    const size = o.size ?? 9.6, lh = size * 1.5, indent = o.indent ?? 0
    const color = o.color ?? BODY
    // A bold lead-in is wrapped as bold (wider) so lines never overflow.
    const lines = wrap(o.lead ? `${o.lead} ${text}`.trim() : text, size, W - indent, !!o.lead || !!o.bold)
    let leadLeft = o.lead ? clean(o.lead) : ''
    for (const ln of lines) {
      ensure(lh)
      y -= lh
      const x = M + indent
      if (leadLeft) {
        const whole = ln.startsWith(leadLeft)
        const head = whole ? leadLeft : ln
        const nx = dt(page, head, x, y, size, true, INK)
        const rest = ln.slice(head.length)
        leadLeft = whole ? '' : leadLeft.slice(head.length).trimStart()
        if (rest) dt(page, rest, nx, y, size, false, color)
      } else {
        dt(page, ln, x, y, size, !!o.bold, color)
      }
    }
    y -= o.gap ?? 5
  }

  function table(rows: string[][], head?: string[], frac?: number[]) {
    const cols = (head ?? rows[0]).length
    const widths = frac ? frac.map(f => W * f) : cols === 2 ? [W * 0.36, W * 0.64] : cols === 3 ? [W * 0.34, W * 0.33, W * 0.33] : [W * 0.22, W * 0.38, W * 0.2, W * 0.2]
    const size = 9, lh = size * 1.45, pad = 5
    const drawRow = (cells: string[], isHead: boolean) => {
      const sz = isHead ? 8 : size
      const wrapped = cells.map((c, i) => wrap(c, sz, widths[i] - pad * 2, isHead || i === 0))
      const h = Math.max(...wrapped.map(l => l.length)) * lh + pad * 2
      ensure(h)
      if (isHead) page.drawRectangle({ x: M, y: y - h, width: W, height: h, color: FILL })
      let x = M
      wrapped.forEach((lines, i) => {
        lines.forEach((ln, j) => dt(page, ln, x + pad, y - pad - (j + 1) * lh + 3, sz, isHead || i === 0, isHead ? MUTED : i === 0 ? INK : BODY))
        x += widths[i]
      })
      y -= h
      page.drawLine({ start: { x: M, y }, end: { x: M + W, y }, thickness: 0.5, color: LINE })
    }
    ensure(lh * 2)
    page.drawLine({ start: { x: M, y }, end: { x: M + W, y }, thickness: 0.5, color: LINE })
    if (head) drawRow(head, true)
    for (const r of rows) drawRow(r, false)
    y -= 8
  }

  function sections(list: Section[]) {
    for (const sec of list) {
      ensure(80)  // keep a heading together with the start of its section
      y -= 10
      dt(page, clean(`${sec.n}. ${sec.title}`), M, y - 12, 12.5, true, INK)
      y -= 20
      for (const blk of sec.blocks) {
        if (blk.kind === 'p') para(blk.text, { lead: blk.bold })
        else if (blk.kind === 'list') {
          blk.items.forEach((it, i) => {
            const mark = blk.ordered ? `${i + 1}.` : '-'
            const size = 9.6, lh = size * 1.5
            wrap(it, size, W - 18).forEach((ln, j) => {
              ensure(lh); y -= lh
              if (j === 0) dt(page, mark, M + 2, y, size, true, TERRA)
              dt(page, ln, M + 18, y, size)
            })
            y -= 2
          })
          y -= 4
        } else table(blk.rows, blk.head, blk.widths)
      }
    }
  }

  const brand = () => { dt(page, 'ADVENTURE EXPERTS GEORGIA', M, y - 9, 8.5, true, TERRA); y -= 34 }

  // ── English version ──
  brand()
  dt(page, 'Tour Agreement', M, y, 22, true, INK)
  y -= 18
  para(b.tour, { size: 11.5, bold: true, color: FOREST, gap: 2 })
  para(`Agreement ref. ${b.ref}  ·  ${prettyDate(b.start)} to ${prettyDate(b.end)}  ·  Signed electronically on ${s.signedAt}`, { size: 8.8, color: MUTED, gap: 10 })
  para(`${s.role === 'client' ? AGREEMENT_INTRO.payer : s.role === 'lead' ? AGREEMENT_INTRO.group : AGREEMENT_INTRO.individual} This copy is signed by ${s.name}${s.role === 'lead' ? ' (lead traveller)' : s.role === 'client' ? ' (client)' : ''}.`, { gap: 4 })
  para('The Georgian version of this Agreement follows the English version. ხელშეკრულების ქართული ვერსია მოცემულია ინგლისური ვერსიის შემდეგ.', { size: 9, color: MUTED, gap: 8 })
  sections(en)

  // ── Georgian version ──
  newPage()
  brand()
  dt(page, AGREEMENT_KA.title, M, y, 20, true, INK)
  y -= 18
  para(b.tour, { size: 11.5, bold: true, color: FOREST, gap: 2 })
  para(`ხელშეკრულების № ${b.ref}  ·  ${prettyDateKa(b.start)} - ${prettyDateKa(b.end)}`, { size: 8.8, color: MUTED, gap: 10 })
  para(`${s.role === 'client' ? AGREEMENT_KA.introPayer : s.role === 'lead' ? AGREEMENT_KA.introGroup : AGREEMENT_KA.intro} ამ ასლს ხელს აწერს ${s.name}${s.role === 'lead' ? ' (ჯგუფის ლიდერი)' : s.role === 'client' ? ' (კლიენტი)' : ''}.`, { gap: 8 })
  sections(ka)

  // ── Signature page (bilingual) ──
  newPage()
  brand()
  dt(page, s.role === 'client' ? 'Signature - client' : s.role === 'lead' ? 'Signature - lead traveller' : 'Signature - participant', M, y, 17, true, INK)
  y -= 16
  dt(page, s.role === 'client' ? 'ხელმოწერა - კლიენტი' : s.role === 'lead' ? 'ხელმოწერა - ჯგუფის ლიდერი' : 'ხელმოწერა - მონაწილე', M, y, 12, true, FOREST)
  y -= 8
  para(`Tour Agreement ${b.ref} - ${b.tour}`, { size: 9.5, color: MUTED, gap: 10 })
  para(s.statement, { size: 9.6, gap: 4 })
  para(s.statementKa, { size: 9.6, gap: 10 })

  const rows: string[][] = [
    ['Full name / სახელი, გვარი', s.name],
    ['Passport No. / პასპორტის №', s.passport],
    ['Date of birth / დაბადების თარიღი', prettyDate(s.dob)],
    ['Email / ელფოსტა', s.email],
    ['Phone / ტელეფონი', s.phone],
    ...(s.emergency ? [['Emergency contact / საგანგებო კონტაქტი', s.emergency]] : []),
    ...(s.health ? [['Health conditions / ჯანმრთელობა', s.health]] : []),
    ...(s.hiking ? [['Hiking ability / ლაშქრობის უნარი', s.hiking]] : []),
    ...(s.diet ? [['Allergies, diet / ალერგია, კვება', s.diet]] : []),
  ]
  table(rows)

  // Signature image, fitted into a 240 x 80 box.
  const img = await doc.embedPng(s.signaturePng)
  const scale = Math.min(240 / img.width, 80 / img.height)
  const sw = img.width * scale, sh = img.height * scale
  ensure(sh + 70)
  y -= 8
  dt(page, 'Signature / ხელმოწერა', M, y - 9, 8.5, true, MUTED)
  y -= 14
  page.drawImage(img, { x: M, y: y - sh, width: sw, height: sh })
  y -= sh + 4
  page.drawLine({ start: { x: M, y }, end: { x: M + 280, y }, thickness: 0.8, color: INK })
  y -= 13
  dt(page, clean(`${s.name}  ·  ${s.signedAt}`), M, y, 9)
  y -= 20

  dt(page, 'For the Company / კომპანიის სახელით', M, y - 9, 8.5, true, MUTED)
  y -= 14
  para(`${COMPANY.legalName}, ID ${COMPANY.companyId}${COMPANY.director ? `, represented by ${COMPANY.director} (Director)` : ''}. The Company offered this Agreement through the personal signing link for booking ${b.ref} and accepts it on receipt of this signed copy (10.3).`, { size: 9.2, gap: 4 })
  para(`${COMPANY.legalNameKa}, ს/კ ${COMPANY.companyId}${COMPANY.directorKa ? `, წარმომადგენელი: ${COMPANY.directorKa} (დირექტორი)` : ''}. კომპანია ამ ხელშეკრულებას სთავაზობს ჯავშნის ${b.ref} პირადი ხელმოწერის ბმულით და იღებს მას ხელმოწერილი ასლის მიღებისას (10.3).`, { size: 9.2, gap: 10 })

  // Audit trail.
  if (y - 80 < M) newPage()  // the audit box may use the space down to the footer line
  page.drawRectangle({ x: M, y: y - 76, width: W, height: 76, color: FILL })
  const audit = [
    ['Electronic signature record / ელექტრონული ხელმოწერის ჩანაწერი', ''],
    ['Signed at', `${s.signedAt} (${s.signedAtIso})`],
    ['Agreement version', s.version],
    ['Text fingerprint (SHA-256)', s.fingerprint],
    ['IP address', s.ip],
    ['Device', s.userAgent.slice(0, 110)],
  ]
  let ay = y - 13
  for (const [k, v] of audit) {
    dt(page, clean(k), M + 10, ay, 7.6, true, v ? MUTED : INK)
    if (v) dt(page, wrap(v, 7.6, W - 150)[0], M + 140, ay, 7.6)
    ay -= 11
  }
  y -= 84

  // ── Footers ──
  const pages = doc.getPages()
  pages.forEach((p, i) => {
    const t = clean(`${COMPANY.legalName}  ·  Tour Agreement ${b.ref}  ·  ${s.name}  ·  Page ${i + 1} of ${pages.length}`)
    p.drawLine({ start: { x: M, y: M - 6 }, end: { x: M + W, y: M - 6 }, thickness: 0.4, color: LINE })
    dt(p, t, M, M - 18, 7.4, false, MUTED)
  })

  return doc.save()
}
