'use client'
// Winter page: lessons & prices (#act-lessons), how booking works (#act-how),
// the booking configurator (#act-book) and the mobile booking bar.
// Request-to-book only: the form emails us via /api/enquiry, which re-validates
// the booking and recalculates the price server-side.

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { submitEnquiry } from '@/lib/enquiry'
import { hasCountryCode, PHONE_COUNTRY_CODE_ERROR } from '@/lib/phone'
import {
  SERVICES, DURATIONS, PRIVATE_TIERS, PRIVATE_PRICES, KIDS_GROUP, KIDS_PRIVATE, BEGINNER_GROUP, LEVELS, LESSON_HOURS,
  MAX_LESSON_DAYS, EXTRAS, WINTER_IMAGES, TERMS_PATH, TERMS_VERSION, BOOKING_TERMS, SEASON, MIN_PRICE, PRIVATE_RULES, formatMoney, DISPLAY_CURRENCIES,
  type ServiceId, type DurationId, type Discipline, type LevelId, type ExtraId, type Mornings, type DisplayCurrency,
} from '@/data/winter'
import {
  quote, validateWinterBooking, maxPeople, allowedDurations, ageRange, isPrivate, hasLessonDays, prettyDate, tbilisiToday,
  slotStarts, slotLabel, slotsOverlap, seasonWindow, addDays,
  type WinterBooking, type WinterErrors,
} from '@/lib/winter-booking'

const css = `
  .wl-pkgs{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:18px;}
  .wl-tables-side{display:flex;flex-direction:column;gap:20px;}
  .wl-pkg{background:#fff;border:1px solid #ECE8DE;border-radius:14px;padding:22px 20px 20px;display:flex;flex-direction:column;gap:10px;box-shadow:0 1px 3px rgba(30,28,25,.05);transition:transform .3s ease,box-shadow .3s ease;}
  .wl-pkg:hover{transform:translateY(-4px);box-shadow:0 18px 40px -18px rgba(30,28,25,.28);}
  .wl-pkg-photo{position:relative;aspect-ratio:4/3;margin:-22px -20px 6px;background:#E6E0D3;}
  .wl-pkg-photo img{object-fit:cover;}
  .wl-pkg{overflow:hidden;}
  .wl-pkg-ico{width:40px;height:40px;border-radius:10px;background:#2E4034;display:flex;align-items:center;justify-content:center;}
  .wl-pkg-eyebrow{font-size:13px;letter-spacing:1.6px;text-transform:uppercase;color:#A8A296;font-weight:600;}
  .wl-pkg-name{font-family:var(--font-spectral),serif;font-size:23px;font-weight:500;color:#1E1C19;margin:0;line-height:1.2;}
  .wl-pkg-desc{font-size:16px;line-height:1.55;color:#6b6459;margin:0;}
  .wl-pkg-list{list-style:none;margin:2px 0 0;padding:0;display:flex;flex-direction:column;gap:6px;}
  .wl-pkg-list li{display:flex;gap:8px;font-size:15.5px;color:#4a463f;line-height:1.4;}
  .wl-pkg-foot{margin-top:auto;padding-top:14px;border-top:1px solid #F1EDE3;display:flex;flex-direction:column;gap:12px;}
  .wl-pkg-price{font-size:14.5px;color:#8C8576;line-height:1.3;}
  .wl-pkg-price strong{font-family:var(--font-spectral),serif;font-size:23px;color:#1E1C19;font-weight:600;margin:0 4px;}
  .wl-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;background:#C75A37;color:#fff;border:none;cursor:pointer;padding:11px 14px;border-radius:10px;font-size:16px;font-weight:600;font-family:inherit;text-decoration:none;}
  .wl-btn:hover{background:#B44F2F;}
  .wl-btn:focus-visible,.wl-opt:focus-visible,.wl-input:focus-visible,.wl-stepper button:focus-visible,.wl-extras summary:focus-visible,.wl-mbar a:focus-visible{outline:2.5px solid #C75A37;outline-offset:2px;}

  .wl-tables{display:grid;grid-template-columns:1.6fr 1fr;gap:20px;margin-top:28px;}
  .wl-table-card{min-width:0;background:#FAF8F3;border:1px solid rgba(30,28,25,.08);border-radius:12px;padding:22px 22px 18px;}
  .wl-table-card h3{font-size:17px;font-weight:600;color:#1E1C19;margin:0 0 4px;}
  .wl-table-card p{font-size:15px;color:#7a7469;margin:0 0 14px;line-height:1.5;}
  .wl-table{width:100%;border-collapse:collapse;font-size:16px;table-layout:fixed;}
  .wl-table caption{text-align:left;font-size:13px;letter-spacing:1.2px;text-transform:uppercase;color:#A8A296;font-weight:600;padding-bottom:6px;}
  .wl-table th{font-size:13px;letter-spacing:1px;text-transform:uppercase;color:#A8A296;font-weight:600;text-align:right;padding:8px 6px;border-bottom:1px solid rgba(30,28,25,.1);}
  .wl-table th:first-child,.wl-table td:first-child{text-align:left;padding-left:0;}
  .wl-table th small{display:block;font-size:11.5px;letter-spacing:.6px;color:#C75A37;text-transform:none;font-weight:600;}
  .wl-table td{padding:11px 6px;text-align:right;color:#1E1C19;font-weight:600;border-bottom:1px solid rgba(30,28,25,.06);font-variant-numeric:tabular-nums;}
  .wl-table td:first-child{font-weight:500;color:#4a463f;}
  .wl-table tr:last-child td{border-bottom:none;}
  .wl-cur-note{display:none;}
  .wl-note{font-size:15px;color:#7a7469;line-height:1.6;margin:16px 0 0;}

  .wl-book{display:grid;grid-template-columns:1fr 360px;gap:28px;align-items:start;}
  .wl-form{background:#fff;border:1px solid rgba(30,28,25,.08);border-radius:18px;box-shadow:0 28px 80px -40px rgba(30,28,25,.34);padding:28px 30px 30px;}
  .wl-group{padding:0 0 8px;margin:0 0 26px;border-bottom:2px solid rgba(30,28,25,.08);}
  .wl-group:last-child{border-bottom:none;margin-bottom:0;padding-bottom:0;}
  .wl-group-h{display:flex;align-items:center;gap:12px;font-family:var(--font-spectral),serif;font-size:24px;font-weight:500;color:#1E1C19;margin:0 0 18px;}
  .wl-group .wl-step-h{font-size:15px;color:#4F4A42;}
  .wl-terms{font-size:15.5px;}
  .wl-terms a{color:#C75A37;font-weight:600;}
  .wl-step{border:none;margin:0 0 22px;padding:0 0 22px;border-bottom:1px solid rgba(30,28,25,.07);min-width:0;}
  .wl-step:last-child{border-bottom:none;margin-bottom:0;padding-bottom:0;}
  .wl-step-h{display:flex;align-items:center;gap:10px;font-size:17px;font-weight:600;color:#1E1C19;margin:0 0 14px;padding:0;}
  .wl-step-n{width:24px;height:24px;border-radius:50%;background:#2E4034;color:#fff;font-size:14px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex:none;}
  .wl-opts{display:grid;gap:10px;}
  .wl-opts-4{grid-template-columns:repeat(4,1fr);}
  .wl-opts-svc{grid-template-columns:repeat(3,1fr);}
  .wl-opts-3{grid-template-columns:repeat(3,1fr);}
  .wl-opts-2{grid-template-columns:repeat(2,1fr);}
  .wl-opt{text-align:left;background:#FAF8F3;border:1.5px solid rgba(30,28,25,.1);border-radius:11px;padding:11px 12px;cursor:pointer;font-family:inherit;color:#1E1C19;transition:border-color .15s,background .15s;}
  .wl-opt:hover{border-color:rgba(199,90,55,.5);}
  .wl-opt[aria-pressed="true"]{border-color:#C75A37;background:#FDF3EE;box-shadow:inset 0 0 0 1px #C75A37;}
  .wl-opt-t{display:block;font-size:16px;font-weight:600;}
  .wl-opt-s{display:block;font-size:14px;color:#6b6459;margin-top:3px;line-height:1.35;}
  .wl-row{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
  .wl-field{display:flex;flex-direction:column;gap:6px;min-width:0;}
  .wl-label{font-size:14.5px;font-weight:600;color:#4F4A42;}
  .wl-label em{font-style:normal;font-weight:400;color:#8C8576;}
  .wl-hint{font-size:14px;color:#8C8576;line-height:1.45;margin:0;}
  .wl-input{width:100%;box-sizing:border-box;border:1.5px solid rgba(30,28,25,.14);border-radius:10px;padding:11px 12px;font-size:16.5px;font-family:inherit;color:#1E1C19;background:#fff;}
  .wl-input[aria-invalid="true"]{border-color:#C75A37;}
  .wl-static{background:#FAF8F3;color:#4a463f;}
  textarea.wl-input{resize:vertical;min-height:84px;}
  .wl-slots{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:10px;}
  .wl-slot{font-family:inherit;font-size:18px;font-weight:600;color:#1E1C19;background:#FAF8F3;border:1.5px solid rgba(30,28,25,.14);border-radius:12px;padding:15px 10px;cursor:pointer;font-variant-numeric:tabular-nums;transition:border-color .15s,background .15s;}
  .wl-slot:hover:not(:disabled){border-color:rgba(199,90,55,.55);}
  .wl-slot[aria-pressed="true"]{background:#C75A37;border-color:#C75A37;color:#fff;}
  .wl-slot:disabled{background:#ECE8DE;color:#A8A296;border-color:transparent;cursor:not-allowed;text-decoration:line-through;}
  .wl-slot:focus-visible{outline:2.5px solid #C75A37;outline-offset:2px;}
  .wl-stepper{display:flex;align-items:center;gap:10px;flex-wrap:wrap;}
  .wl-stepper button{width:40px;height:40px;border-radius:10px;border:1.5px solid rgba(30,28,25,.14);background:#fff;cursor:pointer;font-size:22px;color:#1E1C19;font-family:inherit;}
  .wl-stepper button:disabled{opacity:.35;cursor:not-allowed;}
  .wl-stepper output{min-width:30px;text-align:center;font-size:19px;font-weight:700;}
  .wl-ages{display:flex;flex-wrap:wrap;gap:10px;}
  .wl-ages .wl-field{width:110px;}
  .wl-check{display:inline-flex;align-items:flex-start;gap:9px;font-size:16px;color:#1E1C19;cursor:pointer;line-height:1.4;}
  .wl-check input{width:17px;height:17px;accent-color:#C75A37;flex:none;margin-top:1px;}
  .wl-checks{display:flex;flex-wrap:wrap;gap:10px 20px;margin-top:12px;}
  .wl-extras summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:10px;font-size:17px;font-weight:600;color:#1E1C19;}
  .wl-extras summary::-webkit-details-marker{display:none;}
  .wl-extras summary .wl-chev{margin-left:auto;transition:transform .2s;}
  .wl-extras[open] summary .wl-chev{transform:rotate(180deg);}
  .wl-err{font-size:14.5px;color:#B4441F;font-weight:500;margin:2px 0 0;}
  .wl-info{font-size:14.5px;color:#4a463f;background:#FAF8F3;border:1px solid rgba(30,28,25,.08);border-radius:9px;padding:9px 12px;line-height:1.5;margin:10px 0 0;}
  .wl-dots li::marker{color:#1e1c19;}

  .wl-sum{position:sticky;top:150px;display:flex;flex-direction:column;gap:14px;}
  .wl-sum-card{background:#23332A;color:#fff;border-radius:16px;padding:22px 22px 20px;}
  .wl-sum-card h3{font-family:var(--font-spectral),serif;font-size:22px;font-weight:500;margin:0;}
  .wl-sum-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:0 0 12px;}
  .wl-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}
  .wl-g1-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px 16px;flex-wrap:wrap;margin:0 0 18px;}
  .wl-g1-head .wl-group-h{margin:0;}
  .wl-cur-bar{display:flex;align-items:center;justify-content:flex-end;gap:6px 10px;flex-wrap:wrap;margin:0;}
  .wl-cur-rate{flex-basis:100%;text-align:right;margin:0;}
  @media (max-width:560px){.wl-cur-bar{justify-content:flex-start;}.wl-cur-rate{text-align:left;}}
  .wl-cur-bar-l{font-size:15px;font-weight:600;color:#1E1C19;}
  .wl-cur-switch{display:inline-flex;padding:3px;border-radius:999px;background:#F1EDE3;border:1px solid #E3DDD0;}
  .wl-cur-switch button{border:0;background:transparent;border-radius:999px;padding:7px 13px;font:inherit;font-size:14px;font-weight:600;color:#5b554c;cursor:pointer;transition:background .2s,color .2s;}
  .wl-cur-switch button span{font-weight:700;}
  .wl-cur-switch button[aria-pressed="true"]{background:#2E4034;color:#fff;}
  .wl-cur-switch button:disabled{opacity:.45;cursor:not-allowed;}
  .wl-cur-switch button:focus-visible{outline:2px solid #C75A37;outline-offset:1px;}
  .wl-cur-switch.is-dark{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.14);}
  .wl-cur-switch.is-dark button{color:rgba(255,255,255,.75);padding:5px 10px;font-size:13px;}
  .wl-cur-switch.is-dark button[aria-pressed="true"]{background:#fff;color:#23332A;}
  .wl-sum-fx{margin:10px 0 0;font-size:13px;line-height:1.5;color:rgba(255,255,255,.6);}
  .wl-sum-row{display:flex;justify-content:space-between;gap:12px;font-size:15.5px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.1);color:rgba(255,255,255,.72);}
  .wl-sum-row span:last-child{color:#fff;font-weight:600;text-align:right;}
  .wl-sum-total{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-top:14px;}
  .wl-sum-total span:first-child{font-size:15px;color:rgba(255,255,255,.75);}
  .wl-sum-total strong{font-family:var(--font-spectral),serif;font-size:30px;font-weight:600;white-space:nowrap;}
  .wl-sum-sub{text-align:right;font-size:14.5px;color:rgba(255,255,255,.65);margin-top:2px;}
  .wl-sum-split{margin-top:12px;background:rgba(255,255,255,.07);border-radius:10px;padding:11px 13px;font-size:15px;line-height:1.75;color:rgba(255,255,255,.85);}
  .wl-sum-split b{color:#fff;}
  .wl-sum-extras{margin-top:12px;font-size:14.5px;color:rgba(255,255,255,.75);line-height:1.5;}
  .wl-submit{width:100%;padding:15px 18px;font-size:17.5px;border-radius:12px;}
  .wl-submit:disabled{opacity:.6;cursor:wait;}
  .wl-fine{font-size:14.5px;color:#6b6459;margin:0;line-height:1.5;text-align:center;}
  .wl-fine a{color:#6b6459;}

  .wl-done{background:#fff;border:1px solid rgba(30,28,25,.08);border-radius:18px;padding:40px 32px;text-align:center;}
  .wl-done h3{font-family:var(--font-spectral),serif;font-size:28px;font-weight:500;margin:14px 0 8px;color:#1E1C19;}
  .wl-done p{font-size:17px;color:#6b6459;line-height:1.6;margin:0 auto;max-width:540px;}


  /* Winter page: all template text +2px (owner request 2026-12-04). Inline styles need !important. */
  /* Compact Overview: text on top, benefits as one horizontal strip (no tall side card / empty space). */
  .act-root-winter .act-intro-grid{grid-template-columns:1fr;gap:26px;padding:52px 0 44px;}
  .act-root-winter .act-intro-prose{max-width:820px;}
  .act-root-winter .act-why-card{display:grid;grid-template-columns:repeat(5,1fr);gap:0 22px;padding:22px 24px;}
  .act-root-winter .act-why-card h3{grid-column:1/-1;margin:0 0 12px;}
  .act-root-winter .act-why-item{border-bottom:none;padding:0;}
  .act-root-winter .act-why-card > a{display:none !important;}
  @media(max-width:1100px){.act-root-winter .act-why-card{grid-template-columns:repeat(3,1fr);gap:16px 22px;}}
  @media(max-width:640px){
    .act-root-winter .act-intro-grid{padding:36px 0 32px;gap:20px;}
    .act-root-winter .act-intro-prose{font-size:17px !important;}
    .act-root-winter .act-why-card{grid-template-columns:1fr 1fr;gap:14px 16px;padding:18px 16px;}
    .act-root-winter .act-why-card h3{font-size:19px;margin-bottom:4px;}
    .act-root-winter .act-why-dot{display:none;}
    .act-root-winter .act-why-card .act-why-title{font-size:15px;}
    .act-root-winter .act-why-card .act-why-item p{font-size:14px !important;line-height:1.45 !important;}
  }
  .act-root-winter .act-chip{font-size:15px;}
  .act-root-winter .act-hero-cta{font-size:17px;}
  .act-root-winter .act-intro-prose{font-size:19px;}
  .act-root-winter .act-eyebrow{font-size:13px;}
  .act-root-winter .act-sub{font-size:17px;}
  .act-root-winter .act-how-title{font-size:17.5px;}
  .act-root-winter .act-how-body{font-size:16px;}
  .act-root-winter .act-why-card h3{font-size:22px;}
  .act-root-winter .act-why-title{font-size:16.5px;}
  .act-root-winter .act-why-item p{font-size:16px !important;}
  .act-root-winter .act-why-card a{font-size:15.5px !important;}
  .act-root-winter .act-hero-content p{font-size:17px !important;}
  .act-root-winter .act-hero-content p:first-child{font-size:14px !important;}
  .act-root-winter .act-hero-content p strong{font-size:28px !important;}
  .act-root-winter .act-jnav-scroll button{font-size:15.5px !important;}
  .wl-mbar{display:none;}
  @media(max-width:1100px){.wl-pkgs{grid-template-columns:repeat(2,1fr);}}
  @media(max-width:900px){
    .wl-tables,.wl-book{grid-template-columns:1fr;}
    .wl-sum{position:static;}
    .wl-opts-4,.wl-opts-svc{grid-template-columns:repeat(2,1fr);}
    .wl-mbar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:45;align-items:center;justify-content:space-between;gap:12px;background:rgba(250,248,243,.97);backdrop-filter:blur(10px);border-top:1px solid rgba(30,28,25,.1);box-shadow:0 -8px 24px -12px rgba(30,28,25,.25);padding:11px 16px calc(11px + env(safe-area-inset-bottom,0px));transition:transform .25s ease;}
    .wl-mbar[data-hidden="true"]{transform:translateY(110%);}
    .wl-mbar-price{font-size:14px;color:#6b6459;line-height:1.25;}
    .wl-mbar-price strong{display:block;font-family:var(--font-spectral),serif;font-size:22px;color:#1E1C19;font-weight:600;}
  }
  @media(max-width:640px){
    .wl-pkgs{grid-template-columns:1fr;}
    .wl-form{padding:22px 18px 24px;}
    .wl-row,.wl-opts-3{grid-template-columns:1fr;}
    .wl-table-card{padding:18px 14px 14px;}
    .wl-table{font-size:15px;}
    .wl-table th,.wl-table td{padding-left:3px;padding-right:3px;}
    .wl-table-priv .wl-cur{display:none;}
    .wl-cur-note{display:inline;}
  }
  @media(prefers-reduced-motion:reduce){.wl-pkg,.wl-mbar{transition:none;}}
`

// Card icons — the same ones currently live; to be replaced by the site-wide icon refresh (docs/icon-list.md).
const ICON: Record<ServiceId, JSX.Element> = {
  ski: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="16" cy="4" r="1.6"/><path d="m3 21 18-7"/><path d="m8 12 3-4 4 3 3-1"/><path d="m11 8-1 6 4 2"/></svg>,
  'beginner-group': <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="5" r="2"/><circle cx="17" cy="7" r="1.6"/><path d="m3 21 18-7"/><path d="m6 14 2-5 3 2"/><path d="m14 13 2-3 2 1"/></svg>,
  snowboard: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="14" cy="4" r="1.6"/><path d="M4 19c4 1 12-3 16-6"/><path d="m9 15 2-5 4 1 2-3"/><path d="M11 10 8 8"/></svg>,
  'kids-private': <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="6" r="3"/><path d="M8 21v-5l-2-3 3-3h6l3 3-2 3v5"/></svg>,
  'kids-group': <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="7" r="2.5"/><path d="M3 20v-4l2-4h4l2 4v4"/><path d="M13 20v-4l2-4h4l2 4v4"/></svg>,
}

// Photo per lesson card (falls back to the icon until the authentic photo exists).
const CARD_IMAGE: Record<ServiceId, (typeof WINTER_IMAGES)[keyof typeof WINTER_IMAGES]> = {
  ski: WINTER_IMAGES.privateSki,
  'beginner-group': null,
  snowboard: WINTER_IMAGES.privateSnowboard,
  'kids-private': WINTER_IMAGES.kidsPrivate,
  'kids-group': WINTER_IMAGES.kidsGroup,
}

function Tick() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#2E4034" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ flex: 'none', marginTop: 2 }} aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
}

function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 130, behavior: reduce ? 'auto' : 'smooth' })
}

const STEPS = [
  { title: 'Choose Your Lesson', body: 'Select your discipline, duration, participants and preferred dates.' },
  { title: 'We Confirm Availability', body: 'We review your request and match you with a suitable instructor.' },
  { title: 'Secure Your Booking', body: 'Once availability is confirmed, complete the required deposit payment.' },
  { title: 'Meet Your Instructor', body: 'Meet your instructor at the agreed location in Gudauri.' },
]

export default function WinterLessons({ beforeBooking }: { beforeBooking?: React.ReactNode }) {
  const [service, setService] = useState<ServiceId>('ski')
  const [kidsDiscipline, setKidsDiscipline] = useState<Discipline>('ski')
  const [duration, setDuration] = useState<DurationId>('2h')
  const [mornings, setMornings] = useState<Mornings>(5)
  const [people, setPeople] = useState(1)
  const [ages, setAges] = useState<string[]>([''])
  const [startDate, setStartDate] = useState('')
  const [days, setDays] = useState(1)
  const [slots, setSlots] = useState<number[]>([LESSON_HOURS.open])
  const [level, setLevel] = useState<LevelId>('first-time')
  const [mixed, setMixed] = useState(false)
  const [meeting, setMeeting] = useState('')
  const [extras, setExtras] = useState<ExtraId[]>([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [termsErr, setTermsErr] = useState('')
  const [configured, setConfigured] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const [contactErr, setContactErr] = useState<Record<string, string>>({})
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)
  const [serverError, setServerError] = useState('')
  const [today, setToday] = useState('')
  const sendingRef = useRef(false)
  const mountedAt = useRef(Date.now())

  useEffect(() => { setToday(tbilisiToday()) }, [])

  // Display currency: prices are set in GEL; EUR/USD are shown at the official NBG rate.
  const [currency, setCurrency] = useState<DisplayCurrency>('GEL')
  const [rates, setRates] = useState<{ date: string; gelPer: Record<'EUR' | 'USD', number> } | null>(null)
  useEffect(() => {
    let alive = true
    fetch('/api/rates').then(r => (r.ok ? r.json() : null)).then(d => { if (alive && d?.gelPer) setRates(d) }).catch(() => {})
    return () => { alive = false }
  }, [])
  const shownCurrency: DisplayCurrency = currency !== 'GEL' && rates ? currency : 'GEL'
  const money = (n: number): string => {
    if (shownCurrency === 'GEL' || !rates) return formatMoney(n)
    const sym = DISPLAY_CURRENCIES.find(c => c.id === shownCurrency)!.symbol
    return `${sym}${Math.round(n / rates.gelPer[shownCurrency]).toLocaleString('en-US')}`
  }
  const currencySwitch = (dark: boolean) => (
    <div className={`wl-cur-switch${dark ? ' is-dark' : ''}`} role="group" aria-label="Show prices in">
      {DISPLAY_CURRENCIES.map(c => {
        const off = c.id !== 'GEL' && !rates
        return (
          <button key={c.id} type="button" aria-pressed={shownCurrency === c.id} disabled={off}
            title={off ? 'Exchange rates are loading or unavailable' : `Show prices in ${c.id}`}
            onClick={() => setCurrency(c.id)}>
            <span aria-hidden="true">{c.symbol}</span> {c.id}
          </button>
        )
      })}
    </div>
  )

  const svc = SERVICES.find(s => s.id === service)!
  const isKids = service === 'kids-private' || service === 'kids-group'
  const priv = isPrivate(service)
  const grp = service === 'beginner-group'
  const multiDay = hasLessonDays(service)

  const booking: WinterBooking = useMemo(() => ({
    service,
    discipline: service === 'kids-private' ? kidsDiscipline : undefined,
    duration: priv ? duration : undefined,
    mornings: service === 'kids-group' ? mornings : undefined,
    people,
    childAges: isKids ? ages.slice(0, people).map(a => (a === '' ? NaN : Number(a))) : undefined,
    startDate,
    days: multiDay ? days : mornings,
    level,
    mixedLevels: mixed || undefined,
    slots: priv ? [...slots].sort((a, b) => a - b) : undefined,
    meetingPoint: meeting,
    extras,
  }), [service, kidsDiscipline, duration, mornings, people, ages, startDate, days, level, mixed, slots, meeting, extras, priv, multiDay, isKids])

  const q = quote(booking)
  // Date picker limited to the season: earliest = today or the season start,
  // latest = the day that still lets the last lesson fall on or before SEASON.end.
  const win = today ? seasonWindow(today) : null
  const dateMin = win ? (today > win.start ? today : win.start) : undefined
  const lessonDays = (multiDay ? days : mornings) || 1
  const dateMax = win ? addDays(win.end, -(lessonDays - 1)) : undefined
  const live = useMemo(() => validateWinterBooking(booking, today || '0000-00-00').errors, [booking, today])
  const max = maxPeople(booking)
  const range = ageRange(booking)
  const showErr = (k: keyof WinterErrors, touched: boolean) => (showAll || touched) ? live[k] : undefined

  // ── Selection changes keep every field compatible with the chosen product ──
  function chooseService(next: ServiceId) {
    setService(next)
    setConfigured(true)
    const nb = { service: next, discipline: kidsDiscipline, childAges: [] as number[] }
    setPeople(n => Math.min(n, maxPeople(nb)))
    const durs = allowedDurations(next)
    if (durs.length && !durs.includes(duration)) { setDuration(durs[0]); setSlots([LESSON_HOURS.open]) }
    if (next === 'kids-group' && level === 'advanced') setLevel('intermediate')
    if (next === 'beginner-group') { setLevel('first-time'); setMixed(false) }
  }
  function chooseKidsDiscipline(d: Discipline) {
    setKidsDiscipline(d)
    setPeople(n => Math.min(n, KIDS_PRIVATE.disciplines[d].maxChildren))
  }
  function changePeople(n: number) {
    setConfigured(true)
    setPeople(n)
    setAges(a => Array.from({ length: n }, (_, i) => a[i] ?? ''))
  }
  function chooseDuration(d: DurationId) {
    setConfigured(true)
    if (d !== duration) setSlots([LESSON_HOURS.open])
    setDuration(d)
  }
  /** Toggle a lesson start time. Full day: single choice. Otherwise multiple non-overlapping lessons per day. */
  function toggleSlot(start: number) {
    setConfigured(true)
    if (duration === 'full') { setSlots([start]); return }
    setSlots(cur => (cur.includes(start) ? cur.filter(s => s !== start) : [...cur, start]))
  }
  function bookService(id: ServiceId) {
    chooseService(id)
    scrollToId('act-book')
  }
  function toggleExtra(id: ExtraId) {
    setExtras(x => (x.includes(id) ? x.filter(v => v !== id) : [...x, id]))
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault()
    if (sendingRef.current) return
    setServerError('')
    setShowAll(true)
    const ce: Record<string, string> = {}
    if (!name.trim()) ce.name = 'Please tell us your name.'
    if (!email.trim() && !phone.trim()) ce.contact = 'Add an email or a WhatsApp / phone number.'
    if (email.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) ce.email = "That email address doesn't look right."
    if (phone.trim() && !hasCountryCode(phone)) ce.phone = PHONE_COUNTRY_CODE_ERROR
    setContactErr(ce)
    const termsMissing = !termsAccepted
    setTermsErr(termsMissing ? 'Please confirm that you have read the lesson terms and privacy policy.' : '')
    const { errors, quote: vq } = validateWinterBooking(booking, tbilisiToday())
    if (Object.keys(errors).length || Object.keys(ce).length || !vq || termsMissing) {
      requestAnimationFrame(() => {
        const first = document.querySelector<HTMLElement>('#act-book [aria-invalid="true"], #act-book .wl-err')
        first?.scrollIntoView({ block: 'center' })
        if (first && 'focus' in first) first.focus?.()
      })
      return
    }
    sendingRef.current = true
    setSending(true)
    const res = await submitEnquiry({
      source: 'tour',
      tourName: `Winter lesson — ${svc.name}`,
      bookingType: 'private',
      name: name.trim(),
      email: email.trim() || undefined,
      phone: phone.trim() || undefined,
      dates: prettyDate(startDate),
      travelers: people,
      message: notes.trim() || undefined,
      winter: { ...booking, currency: shownCurrency, quotedTotal: vq.total },
      termsVersion: TERMS_VERSION,
      termsAcceptedAt: new Date().toISOString(),
      elapsedMs: Date.now() - mountedAt.current,
    })
    sendingRef.current = false
    setSending(false)
    if (res.ok) {
      setDone(true)
      requestAnimationFrame(() => scrollToId('act-book'))
    } else {
      setServerError(res.error || 'Something went wrong. Please try again or message us on WhatsApp.')
    }
  }

  // ── Mobile bar: hide while the summary / submit button is on screen ──
  const [barHidden, setBarHidden] = useState(true)
  const summaryRef = useRef<HTMLDivElement>(null)
  const [inBooking, setInBooking] = useState(false)
  useEffect(() => {
    const lessons = document.getElementById('act-intro')
    const book = document.getElementById('act-book')
    const sum = summaryRef.current
    const state = { pastHero: false, sumVisible: false, inBook: false }
    const update = () => {
      setBarHidden(!state.pastHero || state.sumVisible || done)
      setInBooking(state.inBook)
    }
    const obs: IntersectionObserver[] = []
    if (lessons) {
      const o = new IntersectionObserver(([e]) => { state.pastHero = e.isIntersecting || e.boundingClientRect.top < 0; update() })
      o.observe(lessons); obs.push(o)
    }
    if (book) {
      const o = new IntersectionObserver(([e]) => { state.inBook = e.isIntersecting; update() }, { rootMargin: '0px 0px -40% 0px' })
      o.observe(book); obs.push(o)
    }
    if (sum) {
      const o = new IntersectionObserver(([e]) => { state.sumVisible = e.isIntersecting; update() })
      o.observe(sum); obs.push(o)
    }
    return () => obs.forEach(o => o.disconnect())
  }, [done])

  // Lift the floating WhatsApp button above the bar while the bar shows.
  useEffect(() => {
    const root = document.documentElement
    if (!barHidden && window.matchMedia('(max-width:900px)').matches) root.style.setProperty('--wa-float-bottom', '92px')
    else root.style.removeProperty('--wa-float-bottom')
    return () => { root.style.removeProperty('--wa-float-bottom') }
  }, [barHidden])

  const extrasLabels = extras.map(x => EXTRAS.find(o => o.id === x)?.label).filter(Boolean).join(', ')
  const levelLabel = LEVELS.find(l => l.id === level)?.label

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {beforeBooking}

      {/* ── Booking ── */}
      <section id="act-book" className="act-section">
        <p className="act-eyebrow">Book your lesson</p>
        <h2 className="act-h2">Book your ski or snowboard instructor</h2>
        <p className="act-sub">Choose your lesson and dates. We confirm instructor availability and all details before asking for a deposit.</p>

        {done ? (
          <div className="wl-done" role="status">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#2E4034" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/></svg>
            <h3>Request sent — thank you, {name.trim().split(/\s+/)[0]}!</h3>
            <p>We&apos;ve received your request for a <strong>{svc.name.toLowerCase()}</strong> starting {prettyDate(startDate)}. This is not yet a confirmed booking: we&apos;ll check instructor availability, confirm the details with you and then send a secure link for the {formatMoney(q?.deposit ?? 0)} deposit.</p>
          </div>
        ) : (
          <form className="wl-book" onSubmit={handleSubmit} noValidate aria-label="Lesson booking request">
            <div className="wl-form">
              <section className="wl-group" aria-labelledby="wl-g1">
                <div className="wl-g1-head">
                  <h3 className="wl-group-h" id="wl-g1"><span className="wl-step-n">1</span>Your lesson</h3>
                  <div className="wl-cur-bar">
                    <span className="wl-cur-bar-l">Show prices in</span>
                    {currencySwitch(false)}
                    {rates && shownCurrency !== 'GEL' && <span className="wl-hint wl-cur-rate">1 {shownCurrency} = {rates.gelPer[shownCurrency].toFixed(4)} GEL · NBG rate</span>}
                  </div>
                </div>
              {/* 1 — lesson */}
              <fieldset className="wl-step">
                <legend className="wl-step-h">Choose your lesson</legend>
                <div className="wl-opts wl-opts-svc">
                  {SERVICES.map(p => (
                    <button key={p.id} type="button" className="wl-opt" aria-pressed={service === p.id} onClick={() => chooseService(p.id)}>
                      <span className="wl-opt-t">{p.short}</span>
                      <span className="wl-opt-s">From {money(p.fromPrice)}{p.id === 'beginner-group' ? ' / person' : ''}</span>
                    </button>
                  ))}
                </div>
                {service === 'kids-private' && (
                  <div className="wl-field" style={{ marginTop: 14 }}>
                    <span className="wl-label" id="wl-disc-l">Discipline</span>
                    <div className="wl-opts wl-opts-2" role="group" aria-labelledby="wl-disc-l">
                      {(['ski', 'snowboard'] as Discipline[]).map(d => (
                        <button key={d} type="button" className="wl-opt" aria-pressed={kidsDiscipline === d} onClick={() => chooseKidsDiscipline(d)}>
                          <span className="wl-opt-t">{d === 'ski' ? 'Ski' : 'Snowboard'}</span>
                          <span className="wl-opt-s">From age {KIDS_PRIVATE.disciplines[d].minAge}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {grp && (
                  <div className="wl-info" style={{ marginTop: 12 }}>
                    <p style={{ margin: 0 }}>A {BEGINNER_GROUP.hours}-hour group ski lesson for complete beginners aged {BEGINNER_GROUP.minAge}+, every day {BEGINNER_GROUP.time}. {money(BEGINNER_GROUP.pricePerPerson)} per person. We meet at {BEGINNER_GROUP.meetingPoint}.</p>
                    <p style={{ margin: '8px 0 4px' }}><strong>No ski lift ticket needed</strong> — we learn the basics right on the spot:</p>
                    <ul className="wl-dots" style={{ margin: '0 0 8px', paddingLeft: 20, listStyle: 'disc' }}>
                      {BEGINNER_GROUP.skills.map(k => <li key={k} style={{ display: 'list-item' }}>{k}</li>)}
                    </ul>
                    <p style={{ margin: 0 }}>If you continue with a private lesson afterwards, you won&apos;t spend time on these basics again — your next lesson starts straight on the ski slope.</p>
                  </div>
                )}
                {(service === 'ski' || service === 'snowboard') && <p className="wl-hint" style={{ marginTop: 10 }}>Booking for children under 7? Choose <button type="button" onClick={() => chooseService('kids-private')} style={{ background: 'none', border: 'none', padding: 0, color: '#C75A37', fontWeight: 600, cursor: 'pointer', font: 'inherit' }}>Kids Private</button>.</p>}
              </fieldset>

              {/* 2 — length & participants */}
              <fieldset className="wl-step">
                <legend className="wl-step-h">{service === 'kids-group' ? 'Course & children' : grp ? 'Participants' : 'Duration & participants'}</legend>
                {grp ? (
                  <div className="wl-input wl-static" style={{ fontWeight: 600 }}>{BEGINNER_GROUP.hours} hours · {BEGINNER_GROUP.time} · {money(BEGINNER_GROUP.pricePerPerson)} per person</div>
                ) : service === 'kids-group' ? (
                  <div className="wl-opts wl-opts-4" role="group" aria-label="Course length">
                    {KIDS_GROUP.mornings.map(m => (
                      <button key={m} type="button" className="wl-opt" aria-pressed={mornings === m} onClick={() => { setMornings(m); setConfigured(true) }}>
                        <span className="wl-opt-t">{m} mornings</span>
                        <span className="wl-opt-s">{money(KIDS_GROUP.prices[m])} / child</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className={`wl-opts ${allowedDurations(service).length === 3 ? 'wl-opts-3' : 'wl-opts-2'}`} role="group" aria-label="Lesson length">
                    {allowedDurations(service).map(d => (
                      <button key={d} type="button" className="wl-opt" aria-pressed={duration === d} onClick={() => chooseDuration(d)}>
                        <span className="wl-opt-t">{DURATIONS[d].label}</span>
                        <span className="wl-opt-s">{DURATIONS[d].note}</span>
                      </button>
                    ))}
                  </div>
                )}
                <div className="wl-field" style={{ marginTop: 16 }}>
                  <span className="wl-label" id="wl-people-l">{isKids ? 'Number of children' : 'Number of participants'}</span>
                  <div className="wl-stepper" role="group" aria-labelledby="wl-people-l">
                    <button type="button" aria-label="One fewer" disabled={people <= 1} onClick={() => changePeople(people - 1)}>−</button>
                    <output aria-live="polite">{people}</output>
                    <button type="button" aria-label="One more" disabled={people >= max} onClick={() => changePeople(people + 1)}>+</button>
                    {!grp && <span className="wl-hint">Max {max}{service === 'kids-group' ? ' per group' : ' per instructor'}</span>}
                  </div>
                  {showErr('people', true) && <p className="wl-err" role="alert">{live.people}</p>}
                  {service === 'kids-group' && <p className="wl-info">The group runs with at least {KIDS_GROUP.minToRun} children of a similar level. If it doesn&apos;t fill, we offer a private lesson instead or a full refund of your deposit.</p>}
                </div>
              </fieldset>

              {/* 4 — participant information */}
              <fieldset className="wl-step">
                <legend className="wl-step-h">{isKids ? 'About the children' : 'Experience level'}</legend>
                {isKids && range && (
                  <div className="wl-field" style={{ marginBottom: 16 }}>
                    <span className="wl-label">Age of each child <em>(ages {range[0]}–{range[1]})</em></span>
                    <div className="wl-ages">
                      {Array.from({ length: people }, (_, i) => (
                        <div key={i} className="wl-field">
                          <label className="wl-hint" htmlFor={`wl-age-${i}`}>Child {i + 1}</label>
                          <select id={`wl-age-${i}`} className="wl-input" value={ages[i] ?? ''} aria-invalid={!!showErr('ages', ages[i] !== '' && ages[i] !== undefined)}
                            onChange={e => setAges(a => { const n = [...a]; n[i] = e.target.value; return n })}>
                            <option value="">Age</option>
                            {Array.from({ length: 14 }, (_, k) => k + 2).map(n => <option key={n} value={n}>{n}</option>)}
                          </select>
                        </div>
                      ))}
                    </div>
                    {showErr('ages', ages.slice(0, people).some(a => a !== '')) && <p className="wl-err" role="alert">{live.ages}</p>}
                    {service === 'kids-private' && <p className="wl-hint">Children aged 3–4 have one instructor each.</p>}
                  </div>
                )}
                {grp ? (
                  <p className="wl-info" style={{ margin: 0 }}>For first-time skiers with no previous experience. Already skied before? Choose a <button type="button" onClick={() => chooseService('ski')} style={{ background: 'none', border: 'none', padding: 0, color: '#C75A37', fontWeight: 600, cursor: 'pointer', font: 'inherit' }}>Private Ski</button> lesson.</p>
                ) : (<>
                <span className={isKids ? 'wl-label' : 'wl-sr'} id="wl-level-l" style={isKids ? { display: 'block', marginBottom: 8 } : undefined}>Experience level</span>
                <div className="wl-opts wl-opts-4" role="group" aria-labelledby="wl-level-l">
                  {LEVELS.filter(l => service !== 'kids-group' || l.id !== 'advanced').map(l => (
                    <button key={l.id} type="button" className="wl-opt" aria-pressed={level === l.id} onClick={() => setLevel(l.id)}>
                      <span className="wl-opt-t">{l.label}</span>
                      <span className="wl-opt-s">{l.note}</span>
                    </button>
                  ))}
                </div>
                {people > 1 && (
                  <div style={{ marginTop: 12 }}>
                    <label className="wl-check"><input type="checkbox" checked={mixed} onChange={e => setMixed(e.target.checked)} />Participants have different experience levels</label>
                    {mixed && <p className="wl-info">Lessons work best when everyone is at a similar level. If abilities differ a lot, we may recommend separate instructors — we&apos;ll suggest the best set-up before confirming.</p>}
                  </div>
                )}
                </>)}
              </fieldset>

              </section>

              <section className="wl-group" aria-labelledby="wl-g2">
                <h3 className="wl-group-h" id="wl-g2"><span className="wl-step-n">2</span>Your schedule</h3>
              {/* 3 — dates & schedule */}
              <fieldset className="wl-step">
                <legend className="wl-step-h">Dates & schedule</legend>
                <div className="wl-row">
                  <div className="wl-field">
                    <label className="wl-label" htmlFor="wl-date">{service === 'kids-group' ? 'Preferred course start' : grp ? 'Lesson date' : 'Preferred start date'}</label>
                    <input id="wl-date" type="date" className="wl-input" min={dateMin} max={dateMax} value={startDate} onChange={e => { setStartDate(e.target.value); setConfigured(true) }} aria-invalid={!!showErr('date', !!startDate)} aria-describedby="wl-date-h" />
                    <p className="wl-hint" id="wl-date-h">{SEASON.label}, subject to snow and resort operations. This is a request, not a live availability calendar.</p>
                    {showErr('date', !!startDate) && <p className="wl-err">{live.date}</p>}
                  </div>
                  {multiDay ? (
                    <div className="wl-field">
                      <span className="wl-label" id="wl-days-l">Number of lesson days</span>
                      <div className="wl-stepper" role="group" aria-labelledby="wl-days-l">
                        <button type="button" aria-label="One day fewer" disabled={days <= 1} onClick={() => { setDays(days - 1); setConfigured(true) }}>−</button>
                        <output aria-live="polite">{days}</output>
                        <button type="button" aria-label="One day more" disabled={days >= MAX_LESSON_DAYS} onClick={() => { setDays(days + 1); setConfigured(true) }}>+</button>
                      </div>
                      <p className="wl-hint">Consecutive days{q && startDate && q.days > 1 ? ` — last lesson ${prettyDate(q.endDate)}` : ''}. Different dates? Add them in the notes.</p>
                    </div>
                  ) : (
                    <div className="wl-field">
                      <span className="wl-label">Schedule</span>
                      <div className="wl-input wl-static">{mornings} mornings · {KIDS_GROUP.time}{q && startDate ? ` · until ${prettyDate(q.endDate)}` : ''}</div>
                    </div>
                  )}
                </div>
                {grp && (
                  <div className="wl-field" style={{ marginTop: 18 }}>
                    <span className="wl-label">Lesson time</span>
                    <div className="wl-input wl-static" style={{ fontWeight: 600 }}>{BEGINNER_GROUP.time}{days > 1 ? `, on each of the ${days} days` : ''}</div>
                  </div>
                )}
                {priv && (
                  <div className="wl-field" style={{ marginTop: 18 }}>
                    <span className="wl-label" id="wl-slots-l">{duration === 'full' ? 'Lesson time' : 'Lesson time(s)'}</span>
                    {duration === 'full' ? (
                      <div className="wl-input wl-static" style={{ fontWeight: 600 }}>10:00–17:00 · {DURATIONS.full.note.replace(/^10:00–17:00, /, '')}</div>
                    ) : (
                    <>
                    <p className="wl-hint" style={{ marginBottom: 4 }}>
                      {`Lessons run ${String(LESSON_HOURS.open).padStart(2, '0')}:00–${LESSON_HOURS.close}:00. Want more than one lesson a day? Select several times — each lesson is priced separately.`}
                    </p>
                    <div className="wl-slots" role="group" aria-labelledby="wl-slots-l">
                      {slotStarts(duration).map(s => {
                        const on = slots.includes(s)
                        const blocked = !on && slots.some(t => slotsOverlap(s, t, duration))
                        return (
                          <button key={s} type="button" className="wl-slot" aria-pressed={on} disabled={blocked}
                            title={blocked ? 'Overlaps a lesson you already selected' : undefined}
                            onClick={() => toggleSlot(s)}>
                            {slotLabel(s, duration)}
                          </button>
                        )
                      })}
                    </div>
                    </>
                    )}
                    {showErr('schedule', slots.length === 0) && <p className="wl-err" role="alert">{live.schedule}</p>}
                    {slots.length > 0 && <p className="wl-info">{slots.length} lesson{slots.length > 1 ? 's' : ''} per day ({[...slots].sort((a, b) => a - b).map(s => slotLabel(s, duration)).join(', ')}){days > 1 ? `, the same times on each of the ${days} days` : ''}. These are preferred times — we confirm them with instructor availability.</p>}
                  </div>
                )}
              </fieldset>

              {/* 5 — meeting point */}
              <fieldset className="wl-step">
                <legend className="wl-step-h">Meeting point</legend>
                {grp ? (
                  <p className="wl-info">We meet at {BEGINNER_GROUP.meetingPoint} at {BEGINNER_GROUP.meetTime}.</p>
                ) : (
                <div className="wl-field">
                  <label className="wl-label" htmlFor="wl-meet">Preferred meeting location in Gudauri <em>(optional)</em></label>
                  <input id="wl-meet" className="wl-input" maxLength={200} placeholder="Hotel name, gondola station or another preferred location" value={meeting} onChange={e => setMeeting(e.target.value)} aria-describedby="wl-meet-h" />
                  <p className="wl-hint" id="wl-meet-h">Your exact meeting point will be confirmed before the lesson.</p>
                </div>
                )}
              </fieldset>

</section>

              <section className="wl-group" aria-labelledby="wl-g3">
                <h3 className="wl-group-h" id="wl-g3"><span className="wl-step-n">3</span>Your details</h3>
              {/* 7 — contact */}
              <fieldset className="wl-step">
                <legend className="wl-step-h">Your details</legend>
                <div className="wl-field">
                  <label className="wl-label" htmlFor="wl-name">Full name <em>(required)</em></label>
                  <input id="wl-name" className="wl-input" autoComplete="name" value={name} onChange={e => setName(e.target.value)} aria-invalid={!!contactErr.name} />
                  {contactErr.name && <p className="wl-err">{contactErr.name}</p>}
                </div>
                <p className="wl-hint" style={{ margin: '14px 0 8px' }}>Email or WhatsApp / phone — at least one is required.</p>
                <div className="wl-row">
                  <div className="wl-field">
                    <label className="wl-label" htmlFor="wl-email">Email</label>
                    <input id="wl-email" type="email" className="wl-input" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} aria-invalid={!!(contactErr.email || contactErr.contact)} />
                    {contactErr.email && <p className="wl-err">{contactErr.email}</p>}
                  </div>
                  <div className="wl-field">
                    <label className="wl-label" htmlFor="wl-phone">WhatsApp / phone</label>
                    <input id="wl-phone" type="tel" inputMode="tel" className="wl-input" autoComplete="tel" placeholder="+995 555 12 34 56" value={phone} onChange={e => setPhone(e.target.value)} onFocus={() => { if (!phone) setPhone('+') }} onBlur={() => { if (phone.trim() === '+') setPhone('') }} aria-invalid={!!(contactErr.phone || contactErr.contact)} aria-describedby="wl-phone-hint" />
                    <p id="wl-phone-hint" className="wl-hint">With country code, starting with +</p>
                    {contactErr.phone && <p className="wl-err">{contactErr.phone}</p>}
                  </div>
                </div>
                {contactErr.contact && <p className="wl-err">{contactErr.contact}</p>}
                <div className="wl-field" style={{ marginTop: 14 }}>
                  <label className="wl-label" htmlFor="wl-notes">Additional notes <em>(optional)</em></label>
                  <textarea id="wl-notes" className="wl-input" maxLength={2000} placeholder="Non-consecutive dates, goals for the lesson, anything we should know…" value={notes} onChange={e => setNotes(e.target.value)} />
                </div>
              </fieldset>
{/* 6 — extras */}
              <div className="wl-step">
                <details className="wl-extras" open={extras.length > 0 || undefined}>
                  <summary>Need help with your trip? <span className="wl-hint" style={{ fontWeight: 400 }}>(optional)</span>
                    <svg className="wl-chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                  </summary>
                  <p className="wl-hint" style={{ marginTop: 10 }}>Optional additional services, quoted separately — not included in the lesson price.</p>
                  <div className="wl-checks">
                    {EXTRAS.map(x => (
                      <label key={x.id} className="wl-check"><input type="checkbox" checked={extras.includes(x.id)} onChange={() => toggleExtra(x.id)} />{x.label}</label>
                    ))}
                  </div>
                </details>
              </div>

              
              {/* terms acknowledgement */}
              <div className="wl-step">
                <label className="wl-check wl-terms">
                  <input type="checkbox" checked={termsAccepted} onChange={e => { setTermsAccepted(e.target.checked); if (e.target.checked) setTermsErr('') }} aria-invalid={!!termsErr} />
                  <span>I have read and acknowledge the <a href={TERMS_PATH} target="_blank" rel="noopener noreferrer">Winter Lesson Terms &amp; Conditions</a> and <a href="/en/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>. <em>(required)</em></span>
                </label>
                {termsErr && <p className="wl-err" role="alert">{termsErr}</p>}
              </div>
</section>
            </div>

            {/* Summary + submit */}
            <aside className="wl-sum" aria-label="Booking summary">
              <div className="wl-sum-card" ref={summaryRef}>
                <div className="wl-sum-head">
                  <h3>Your booking</h3>
                  {currencySwitch(true)}
                </div>
                <div className="wl-sum-row"><span>Lesson</span><span>{svc.name}{service === 'kids-private' ? ` · ${kidsDiscipline === 'ski' ? 'Ski' : 'Snowboard'}` : ''}</span></div>
                <div className="wl-sum-row"><span>{isKids ? 'Children' : 'Participants'}</span><span>{people}</span></div>
                {grp ? (
                  <>
                    <div className="wl-sum-row"><span>Duration</span><span>{BEGINNER_GROUP.hours} hours · ski</span></div>
                    <div className="wl-sum-row"><span>Lesson time</span><span>{BEGINNER_GROUP.time}</span></div>
                    <div className="wl-sum-row"><span>Lesson days</span><span>{days}</span></div>
                    <div className="wl-sum-row"><span>Dates</span><span>{startDate ? (q && q.days > 1 ? `${prettyDate(startDate)} – ${prettyDate(q.endDate)}` : prettyDate(startDate)) : '—'}</span></div>
                    <div className="wl-sum-row"><span>Price</span><span>{money(BEGINNER_GROUP.pricePerPerson)} / person</span></div>
                  </>
                ) : service === 'kids-group' ? (
                  <>
                    <div className="wl-sum-row"><span>Course</span><span>{mornings} mornings · {KIDS_GROUP.time}</span></div>
                    <div className="wl-sum-row"><span>Dates</span><span>{startDate && q ? `${prettyDate(startDate)} – ${prettyDate(q.endDate)}` : '—'}</span></div>
                    {q?.perChild !== undefined && <div className="wl-sum-row"><span>Price</span><span>{money(q.perChild)} / child</span></div>}
                  </>
                ) : (
                  <>
                    <div className="wl-sum-row"><span>Duration</span><span>{DURATIONS[duration].label}</span></div>
                    <div className="wl-sum-row"><span>Lesson times</span><span>{[...slots].sort((a, b) => a - b).map(s => slotLabel(s, duration)).join(', ') || '—'}</span></div>
                    <div className="wl-sum-row"><span>Lessons per day × days</span><span>{slots.length || 0} × {days}{q?.totalLessons ? ` = ${q.totalLessons} lesson${q.totalLessons > 1 ? 's' : ''}` : ''}</span></div>
                    <div className="wl-sum-row"><span>Dates</span><span>{startDate ? (q && q.days > 1 ? `${prettyDate(startDate)} – ${prettyDate(q.endDate)}` : prettyDate(startDate)) : '—'}</span></div>
                    {q?.pricePerLesson !== undefined && <div className="wl-sum-row"><span>Price per lesson<br /><small style={{ fontSize: 12.5, opacity: .75 }}>for the entire private group</small></span><span>{money(q.pricePerLesson)}</span></div>}
                  </>
                )}
                <div className="wl-sum-row"><span>Level</span><span>{levelLabel}{mixed ? ' (mixed)' : ''}</span></div>
                <div className="wl-sum-total" aria-live="polite">
                  <span>Total for all participants</span>
                  <strong>{q ? money(q.total) : '—'}</strong>
                </div>
                {q && shownCurrency !== 'GEL' && <div className="wl-sum-sub">= {formatMoney(q.total)}</div>}
                {q?.perPerson !== undefined && <div className="wl-sum-sub">≈ {money(q.perPerson)} per participant</div>}
                {q && (
                  <div className="wl-sum-split">
                    <b>{money(q.deposit)}</b> deposit ({grp ? `${money(BEGINNER_GROUP.depositPerPerson)} / person` : `${Math.round(BOOKING_TERMS.depositRate * 100)}%`}) after we confirm<br />
                    <b>{money(q.balance)}</b> paid on the day
                  </div>
                )}
                {rates && shownCurrency !== 'GEL' && (
                  <p className="wl-sum-fx">Approximate, at the National Bank of Georgia rate{rates.date ? ` of ${prettyDate(rates.date)}` : ''} (1 {shownCurrency} = {rates.gelPer[shownCurrency].toFixed(2)} GEL). Prices are set in GEL; if you pay in {shownCurrency}, we confirm the exact amount in writing.</p>
                )}
                {extrasLabels && <p className="wl-sum-extras">Quoted separately: {extrasLabels}</p>}
              </div>
              {serverError && <p className="wl-err" role="alert">{serverError}</p>}
              <button type="submit" className="wl-btn wl-submit" disabled={sending} aria-busy={sending}>
                {sending ? 'Sending…' : 'Send Booking Request'}
              </button>
              <p className="wl-fine">No payment now. We will confirm instructor availability and lesson details before requesting a deposit. See our <a href={TERMS_PATH}>lesson booking terms</a> and <a href="/en/privacy-policy">privacy policy</a>.</p>
            </aside>
          </form>
        )}
      </section>

      {/* ── Lessons & prices ── */}
      <section id="act-lessons" className="act-section">
        <p className="act-eyebrow">Lessons & prices</p>
        <h2 className="act-h2">Gudauri ski & snowboard lesson prices</h2>
        <p className="act-sub">Private lessons are priced per instructor — one price for your whole group. The beginner group is priced per person, and Kids Ski Group per child for the complete course.</p>

        <div className="wl-pkgs">
          {SERVICES.map(p => (
            <article key={p.id} className="wl-pkg">
              {CARD_IMAGE[p.id] ? (
                <div className="wl-pkg-photo">
                  <Image src={CARD_IMAGE[p.id]!.src} alt={CARD_IMAGE[p.id]!.alt} fill sizes="(max-width:640px) 100vw, (max-width:1100px) 50vw, 300px" style={CARD_IMAGE[p.id]!.focus ? { objectPosition: CARD_IMAGE[p.id]!.focus } : undefined} />
                </div>
              ) : (
                <div className="wl-pkg-ico" aria-hidden="true">{ICON[p.id]}</div>
              )}
              <span className="wl-pkg-eyebrow">{p.eyebrow}</span>
              <h3 className="wl-pkg-name">{p.name}</h3>
              <p className="wl-pkg-desc">{p.description}</p>
              <ul className="wl-pkg-list">
                {p.points.map(pt => <li key={pt}><Tick />{pt}</li>)}
              </ul>
              <div className="wl-pkg-foot">
                <span className="wl-pkg-price">From<strong>{formatMoney(p.fromPrice)}</strong>{p.fromLabel}</span>
                <button type="button" className="wl-btn" onClick={() => bookService(p.id)}>{p.cta}</button>
              </div>
            </article>
          ))}
        </div>

        <div className="wl-tables">
          <div className="wl-table-card">
            <h3>Private lessons — ski, snowboard & kids</h3>
            <p>Price per lesson for the entire private group, by number of participants. Several lessons or days: price × lessons per day × days.</p>
            <table className="wl-table wl-table-priv">
              <caption>Participants <span className="wl-cur-note">· prices in GEL</span></caption>
              <thead>
                <tr>
                  <th scope="col">Length</th>
                  {PRIVATE_TIERS.map(t => (
                    <th key={t.label} scope="col">{t.label}{t.min > PRIVATE_RULES.snowboard.maxPeople && <small>ski only</small>}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(Object.keys(PRIVATE_PRICES) as DurationId[]).map(d => (
                  <tr key={d}>
                    <th scope="row" style={{ textAlign: 'left', fontSize: 15.5, letterSpacing: 0, textTransform: 'none', color: '#4a463f', fontWeight: 500, padding: '11px 0', borderBottom: '1px solid rgba(30,28,25,.06)' }}>{DURATIONS[d].label}</th>
                    {PRIVATE_PRICES[d].map((v, i) => <td key={i}>{v.toLocaleString('en-US')}<span className="wl-cur"> GEL</span></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="wl-note" style={{ margin: '12px 0 0' }}>Snowboard lessons take up to {PRIVATE_RULES.snowboard.maxPeople} people, so 5 and 6 people apply to ski only. Full day = {DURATIONS.full.note}. Kids Private: 2 or 3 hours.</p>
          </div>
          <div className="wl-tables-side">
          <div className="wl-table-card">
            <h3>First-timer group ski lesson</h3>
            <p>For complete beginners aged {BEGINNER_GROUP.minAge}+. Every day {BEGINNER_GROUP.time}, priced per person. No ski lift ticket needed.</p>
            <table className="wl-table">
              <thead><tr><th scope="col">Lesson</th><th scope="col">Per person</th></tr></thead>
              <tbody>
                <tr><th scope="row" style={{ textAlign: 'left', fontSize: 15.5, letterSpacing: 0, textTransform: 'none', color: '#4a463f', fontWeight: 500, padding: '11px 0', borderBottom: '1px solid rgba(30,28,25,.06)' }}>{BEGINNER_GROUP.hours} hours · ski</th><td>{BEGINNER_GROUP.pricePerPerson.toLocaleString('en-US')}<span className="wl-cur"> GEL</span></td></tr>
              </tbody>
            </table>
            <p className="wl-note" style={{ margin: '12px 0 0' }}>Several days in a row: price × participants × days.</p>
          </div>
          <div className="wl-table-card">
            <h3>Kids Ski Group (ages {KIDS_GROUP.minAge}–{KIDS_GROUP.maxAge})</h3>
            <p>Price per child for the complete course. Mornings {KIDS_GROUP.time}, max {KIDS_GROUP.maxChildrenPerInstructor} children per instructor.</p>
            <table className="wl-table">
              <thead><tr><th scope="col">Course</th><th scope="col">Per child</th></tr></thead>
              <tbody>
                {KIDS_GROUP.mornings.map(m => (
                  <tr key={m}><th scope="row" style={{ textAlign: 'left', fontSize: 15.5, letterSpacing: 0, textTransform: 'none', color: '#4a463f', fontWeight: 500, padding: '11px 0', borderBottom: '1px solid rgba(30,28,25,.06)' }}>{m} mornings</th><td>{KIDS_GROUP.prices[m].toLocaleString('en-US')}<span className="wl-cur"> GEL</span></td></tr>
                ))}
              </tbody>
            </table>
            <p className="wl-note" style={{ margin: '12px 0 0' }}>Groups run with at least {KIDS_GROUP.minToRun} children of a similar level, subject to enrollment and instructor availability.</p>
          </div>
          </div>
        </div>
        <p className="wl-note">Lift pass and equipment are not included. Prices in Georgian lari ({'GEL'}).</p>
      </section>

      {/* ── How booking works ── */}
      <section id="act-how" className="act-section">
        <p className="act-eyebrow">How booking works</p>
        <h2 className="act-h2">How to book your lesson</h2>
        <p className="act-sub">A booking request is not yet a confirmed booking — we confirm instructor availability first.</p>
        <ol className="act-how-grid" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {STEPS.map((s, i) => (
            <li key={s.title} className="act-how-step">
              <div className="act-how-top"><span className="act-how-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span></div>
              <h3 className="act-how-title">{s.title}</h3>
              <p className="act-how-body">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Mobile booking bar ── */}
      <div className="wl-mbar" data-hidden={barHidden} aria-hidden={barHidden}>
        <div className="wl-mbar-price">
          {configured && q ? <>Total<strong>{money(q.total)}</strong></> : <>From<strong>{money(MIN_PRICE)}</strong></>}
        </div>
        <a href={inBooking ? '#wl-summary' : '#act-book'} className="wl-btn" tabIndex={barHidden ? -1 : 0}
          onClick={e => { e.preventDefault(); if (inBooking) summaryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }); else scrollToId('act-book') }}>
          {inBooking ? 'Review & send' : 'Book Lesson'}
        </a>
      </div>
    </>
  )
}
