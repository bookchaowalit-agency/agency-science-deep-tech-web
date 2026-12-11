# Science & Deep Tech — Lab notebook for commercialization

## Visual authority

เว็บนี้เป็น public showcase แบบ static สำหรับ Science & Deep Tech และใช้ visual world เฉพาะของ vertical นี้: lab paper / cobalt / signal green

## First viewport

หน้าแรกเริ่มด้วย promise ที่อธิบายการตัดสินใจที่ช่วยได้ ต่อด้วย thesis, working artifact, buyer/offer/status signal และ CTA ไปยัง scope ที่มีจริง


## Identity (round 2, 2026-12-11)

Own mark, header, nav, button, heading style and hero drawing, so the site no longer shares the agency number box, nav, button and the repeated heading style.

- **Paper**: warm notebook paper `#f6f5ea` with a dot grid (the square grid read like the technology blueprint); panel `#e9ebd8`, muted `#4a6470` (5.73:1 on the page, 5.18:1 on the panel). Table below updated.
- **Mark**: an Erlenmeyer flask with a lime sample inside an orbit, `components/site-mark.tsx` (also service pages, footer).
- **Nav**: taped page tabs (p.02 / p.06 / →), slightly tilted (flat with reduced motion). **Button**: dark label tape with a lime tape corner.
- **Headings**: the problem heading is swiped with a lime highlighter; the other entry headings get a wavy hand-drawn underline.
- **Hero artifact (Fig. 1)**: `components/lab-sketch.tsx`, larger — orbit model (TECH), a molecule chain (IP), a flask, and a plot whose points with error bars run into a dashed "unknowns" band (MARKET). No data or result is shown.

## Signature artifact

A research-to-market trace with its unknowns still visible.

Artifact ใช้ geometry ที่อธิบายภาษาของ vertical นี้และทำหน้าที่เป็น evidence loom: buyer → problem → offer → readiness

## Page structure

หน้าแรกเป็นหน้าสมุดบันทึกแล็บ (lab notebook): พื้นกระดาษกราฟ มีคอลัมน์ขอบซ้ายที่มีเส้นขอบสีเขียวและเลข ENTRY ทุกส่วนเขียนเป็น entry ต่อกันลงมา (`app/page.tsx`, CSS `.nb-*` ใน `app/globals.css`)

- หัวหน้า (page head): buyer / offer / สถานะ เป็นช่องฟอร์มขีดเส้นใต้ แทนแถว signal 3 ช่อง
- ENTRY 00 Objective (`#top`): promise (h1), thesis, CTA, ลิงก์ service page และ artifact เป็นรูปที่แปะเทปไว้ (Fig. 1 + caption)
- ENTRY 01 Hypothesis: problem เขียนเป็นตัว serif ใหญ่บนเส้นบรรทัดจุด
- ENTRY 02 Method (`#offer`): offer, offerDetail และ scope เป็นรายการ Step 1–4
- ENTRY 03 Apparatus: asset แยกเป็นป้ายอุปกรณ์ A1–A3
- ENTRY 04 Notes: fit เป็นโน้ตแปะสีเขียวอ่อน
- ENTRY 05 Procedure (`#flow`): FlowDiagram
- ENTRY 06 Sign-off (`#readiness`): readiness เป็นกล่องลงนามท้ายหน้า มีลิงก์ portfolio หนึ่งลิงก์
- จอแคบ: คอลัมน์ขอบกลายเป็นแถวป้าย ENTRY เหนือเนื้อหา เส้นขอบเขียวย้ายไปด้านซ้ายของแต่ละ entry

## Boundaries

สถานะ commercial คือ target / P3; URL นี้เป็น showcase เท่านั้น ไม่ใช่หลักฐานว่ามีลูกค้า agency, ไม่รับข้อมูลลูกค้า, ไม่ใช่คำแนะนำ regulated และไม่เปลี่ยนงาน freelance/client เดิมให้เป็น agency traction

## Quality floor

ใช้ design floor 1.0.0 ตาม [ADR-0007](https://github.com/bookchaowalit/architecture-docs/blob/main/docs/architecture/decisions/ADR-0007-central-design-floor-and-tokens.md) (WCAG 2.2 AA): Noto Sans Thai/Noto Serif Thai, ข้อความไทยไม่ใช้ letter-spacing ติดลบ, line-height ของ body ไทย ≥ 1.6 และ heading ≥ 1.3, visible focus, skip link, target ≥ 24px, ไม่มี horizontal scroll ที่ 320/375/390/768/1440 และ reduced-motion ตรวจด้วย `design-floor.json` + `check.mjs` ส่วนแถวที่ต้องตรวจด้วยคนต้อง sign off ใน ux-review

Content policy ยังอยู่ที่นี่ ไม่ได้อยู่ใน floor: ห้ามเติม client claims, testimonials, pricing, credentials, lead form หรือ backend โดยไม่มี approval และ evidence

## Tokens

Vendored `app/design-floor/tokens.css` (header `css-vars` 1.0.0, แก้ไม่ได้) ค่าของ visual world นี้อยู่ใน `app/app-theme.css`:

| Token | ค่า | หมายเหตุ |
|---|---|---|
| `--color-bg` | `#f6f5ea` | พื้นหลัง (`--bg`) |
| `--color-surface` | `#e9ebd8` | panel (`--panel`) |
| `--color-fg` | `#102d40` | ตัวอักษรหลัก (`--ink`) 13.03:1 บนพื้นหลัง |
| `--color-fg-muted` | `#4a6470` | ตัวอักษรรอง (`--muted`) 5.73:1 บนพื้นหลัง, 5.18:1 บน panel |
| `--color-accent` | `#83b936` | สีเน้น (`--accent`) |
| `--color-accent-fg` | `#102d40` | ตัวอักษรบนพื้นสีเน้น 6.09:1 (ยังไม่มีหน้าไหนใช้) |
| `--color-border` | `#a9c2c4` | เส้น (`--line`) |
| `--color-focus` | `#102d40` | focus ring ใช้ `--ink` ตาม ux-floor.css, 13.03:1 บนพื้นหลัง (เกณฑ์ ≥ 3:1) |
| `--font-sans` / `--font-serif` | Noto Sans Thai / Noto Serif Thai ผ่าน `next/font/local` | |
| `--font-mono` | SFMono / Consolas / Liberation Mono / monospace ของระบบ แล้วต่อด้วย Noto Sans Thai | ตัวไทยในป้าย mono ใช้ Noto เมื่อ monospace ของระบบไม่มีตัวไทย ซึ่งเป็นกรณีปกติ |

Dark mode: ไม่มี (visual world นี้มีธีมเดียว) Waivers: ไม่มี
