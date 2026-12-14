// Mobile-first styles for the Tour Agreement page — site palette:
// forest #23332A, terracotta #A9472A / #C75A37, cream #FAF8F3, charcoal #1E1C19.
export const css = `
  .ag-head{background:linear-gradient(158deg,#34503E 0%,#23332A 46%,#191712 100%);padding:104px 20px 64px;}
  .ag-in{max-width:760px;margin:0 auto;}
  .ag-eyebrow{font-family:var(--font-hanken),sans-serif;font-size:11.5px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:rgba(240,184,148,.9);margin:0 0 12px;}
  .ag-head h1{font-family:var(--font-spectral),serif;font-size:clamp(28px,7vw,44px);font-weight:500;color:#FAF8F3;line-height:1.1;letter-spacing:-.3px;margin:0 0 12px;}
  .ag-lead{font-family:var(--font-hanken),sans-serif;font-size:15.5px;color:rgba(250,248,243,.78);line-height:1.55;margin:0;}

  .ag-body{padding:0 16px 40px;background:#FAF8F3;}
  body:has(.ag-body){background:#FAF8F3;}
  .ag-summary{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:rgba(30,28,25,.08);border-radius:14px;overflow:hidden;margin:-36px 0 22px;box-shadow:0 14px 34px -18px rgba(30,28,25,.35);border:1px solid rgba(30,28,25,.06);}
  .ag-summary div{background:#fff;padding:14px 16px;font-family:var(--font-hanken),sans-serif;}
  .ag-summary span{display:block;font-size:11.5px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#8C8576;margin-bottom:4px;}
  .ag-summary strong{font-size:15.5px;font-weight:700;color:#1E1C19;}
  .ag-summary .ag-sum-hl{background:#FBF1EB;}
  .ag-summary .ag-sum-hl strong{color:#A9472A;font-size:18px;}

  .ag-steps{list-style:none;padding:0;margin:0 0 12px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;}
  .ag-steps li{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;font-family:var(--font-hanken),sans-serif;font-size:12.5px;line-height:1.3;font-weight:600;color:#4F4A42;background:#fff;border:1px solid rgba(30,28,25,.1);border-radius:12px;padding:10px 6px;}
  .ag-steps span,.ag-step-h span{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#23332A;color:#FAF8F3;font-size:12px;font-weight:700;font-family:var(--font-hanken),sans-serif;flex:none;}
  .ag-note{font-family:var(--font-hanken),sans-serif;font-size:14px;color:#6B655C;line-height:1.55;margin:0 0 26px;}
  .ag-note a{color:#A9472A;font-weight:700;text-decoration:none;white-space:nowrap;}
  .ag-form{scroll-margin-top:84px;}

  .ag-doc,.ag-form,.ag-done{background:#fff;border:1px solid rgba(30,28,25,.08);border-radius:16px;padding:22px 18px;margin:0 0 20px;}
  .ag-step-h{display:flex;align-items:center;gap:10px;font-family:var(--font-spectral),serif;font-size:25px;font-weight:500;color:#1E1C19;margin:0 0 16px;}
  .ag-step-h span{width:28px;height:28px;font-size:14px;background:#A9472A;}
  .ag-form .ag-step-h:not(:first-child){margin-top:30px;padding-top:24px;border-top:1px solid rgba(30,28,25,.1);}
  .ag-intro{font-family:var(--font-hanken),sans-serif;font-size:15px;line-height:1.6;color:#4F4A42;margin:0 0 6px;}

  .ag-doc-top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;}
  .ag-lang-mini{flex:none;margin-top:8px;background:none;border:none;padding:0;cursor:pointer;font-family:var(--font-hanken),sans-serif;font-size:13.5px;font-weight:600;color:#A9472A;text-decoration:underline;text-underline-offset:3px;}
  .ag-lang{margin:22px 0 0;padding:16px 0 0;border-top:1px solid rgba(30,28,25,.1);text-align:center;}
  .ag-lang-btn{background:none;border:none;padding:0;cursor:pointer;font-family:var(--font-hanken),sans-serif;font-size:13.5px;font-weight:600;color:#A9472A;text-decoration:underline;text-underline-offset:3px;}
  .ag-lang-btn:hover,.ag-lang-mini:hover{color:#843F26;}
  .ag-lang-btn:focus-visible,.ag-lang-mini:focus-visible{outline:2.5px solid #C75A37;outline-offset:2px;}
  .ag-lang-note{margin:8px auto 0;max-width:460px;font-family:var(--font-hanken),sans-serif;font-size:13.5px;line-height:1.55;color:#6B655C;}
  .ag-lang-note span{display:block;}
  /* Georgian version: Noto Georgian for Georgian letters, site fonts for Latin/digits. */
  .ag-ka .ag-step-h,.ag-ka .ag-sec h3{font-family:var(--font-ka-serif),var(--font-spectral),serif;}
  .ag-ka .ag-intro,.ag-ka .ag-sec p,.ag-ka .ag-sec li,.ag-ka .ag-table{font-family:var(--font-ka-sans),var(--font-hanken),sans-serif;}
  .ag-ka .ag-sec p,.ag-ka .ag-sec li{font-size:14.5px;line-height:1.7;}
  .ag-ka .ag-table thead th{letter-spacing:0;text-transform:none;font-size:12px;}
  .ag-sec{padding:16px 0 4px;border-top:1px solid rgba(30,28,25,.08);margin-top:14px;}
  .ag-sec h3{display:flex;gap:10px;align-items:baseline;font-family:var(--font-spectral),serif;font-size:20px;font-weight:500;color:#1E1C19;margin:0 0 10px;}
  .ag-sec h3 span{font-family:var(--font-hanken),sans-serif;font-size:13px;font-weight:700;color:#A9472A;}
  .ag-sec p,.ag-sec li{font-family:var(--font-hanken),sans-serif;font-size:15px;line-height:1.62;color:#3F3B34;}
  .ag-sec p{margin:0 0 10px;}
  .ag-sec strong{color:#1E1C19;font-weight:700;}
  .ag-sec ol,.ag-sec ul{margin:0 0 12px;padding-left:22px;}
  .ag-sec li{margin:0 0 6px;}
  .ag-sec li::marker{color:#A9472A;font-weight:700;}

  .ag-tw{overflow-x:auto;margin:4px 0 14px;-webkit-overflow-scrolling:touch;}
  .ag-table{width:100%;border-collapse:collapse;font-family:var(--font-hanken),sans-serif;font-size:14px;}
  .ag-table th,.ag-table td{text-align:left;vertical-align:top;padding:9px 10px;border-bottom:1px solid rgba(30,28,25,.08);line-height:1.45;}
  .ag-table thead th{font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:#6B655C;background:#F4F1EB;}
  .ag-table tbody th{font-weight:600;color:#1E1C19;}
  .ag-table td{color:#3F3B34;}
  .ag-kv tbody th{width:42%;color:#6B655C;font-weight:500;}
  .ag-kv td{font-weight:600;color:#1E1C19;}
  /* Phones: tables with a header row become stacked cards. */
  @media (max-width:639px){
    .ag-table:not(.ag-kv) thead{display:none;}
    .ag-table:not(.ag-kv),.ag-table:not(.ag-kv) tbody,.ag-table:not(.ag-kv) tr,.ag-table:not(.ag-kv) th,.ag-table:not(.ag-kv) td{display:block;width:auto;}
    .ag-table:not(.ag-kv) tr{border:1px solid rgba(30,28,25,.1);border-radius:10px;margin:0 0 8px;overflow:hidden;}
    .ag-table:not(.ag-kv) tbody th{background:#F4F1EB;border-bottom:1px solid rgba(30,28,25,.08);padding:8px 12px;}
    .ag-table:not(.ag-kv) td{display:flex;justify-content:space-between;gap:14px;padding:7px 12px;border-bottom:1px solid rgba(30,28,25,.05);text-align:right;}
    .ag-table:not(.ag-kv) td:last-child{border-bottom:none;}
    .ag-table:not(.ag-kv) td::before{content:attr(data-label);text-align:left;font-size:12.5px;color:#8C8576;font-weight:500;flex:none;max-width:48%;}
  }

  .ag-field{margin:0 0 16px;}
  .ag-field label,.ag-label{display:block;font-family:var(--font-hanken),sans-serif;font-size:14.5px;font-weight:600;color:#4F4A42;margin:0 0 6px;}
  .ag-field label em{font-style:normal;font-weight:400;color:#8C8576;}
  .ag-input{width:100%;box-sizing:border-box;border:1.5px solid rgba(30,28,25,.16);border-radius:10px;padding:12px 12px;font-size:16.5px;font-family:var(--font-hanken),sans-serif;color:#1E1C19;background:#fff;min-height:48px;-webkit-appearance:none;appearance:none;}
  .ag-input:focus{outline:none;border-color:#23332A;box-shadow:0 0 0 3px rgba(35,51,42,.14);}
  .ag-input[aria-invalid="true"]{border-color:#C75A37;background:#FFF9F6;}
  textarea.ag-input{resize:vertical;min-height:84px;}
  .ag-hint,.ag-err{font-family:var(--font-hanken),sans-serif;font-size:13px;line-height:1.45;margin:6px 0 0;color:#8C8576;}
  .ag-err{color:#B0432A;font-weight:600;}
  .ag-center{text-align:center;}
  .ag-grid{display:grid;grid-template-columns:1fr;gap:0 14px;}
  .ag-set{border:none;padding:0;margin:4px 0 0;}
  .ag-set legend{font-family:var(--font-hanken),sans-serif;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#6B655C;margin:0 0 10px;padding:0;}

  .ag-seg,.ag-opts{display:grid;grid-template-columns:1fr 1fr;gap:8px;}
  .ag-opts.is-invalid button{border-color:#C75A37;}
  .ag-seg button,.ag-opts button{text-align:left;border:1.5px solid rgba(30,28,25,.14);border-radius:12px;background:#fff;padding:11px 12px;cursor:pointer;font-family:var(--font-hanken),sans-serif;min-height:58px;}
  .ag-seg button strong,.ag-opts button strong{display:block;font-size:15px;color:#1E1C19;}
  .ag-seg button span,.ag-opts button span{display:block;font-size:12.5px;line-height:1.35;color:#8C8576;margin-top:2px;}
  .ag-seg button[aria-checked="true"],.ag-opts button[aria-checked="true"]{border-color:#23332A;background:#EEF3EF;box-shadow:inset 0 0 0 1px #23332A;}

  .ag-group{margin-top:30px;padding-top:24px;border-top:1px solid rgba(30,28,25,.1);scroll-margin-top:90px;}
  .ag-group-intro{margin:-6px 0 14px !important;font-size:14px !important;}
  .ag-members{list-style:none;margin:0;padding:0;}
  .ag-member{border:1.5px solid rgba(30,28,25,.12);border-radius:12px;padding:14px 14px 2px;margin:0 0 12px;background:#FDFCF9;}
  .ag-member-top{display:flex;align-items:center;justify-content:space-between;margin:0 0 10px;font-family:var(--font-hanken),sans-serif;font-size:14.5px;color:#1E1C19;}
  .ag-member-remove{background:none;border:none;padding:4px 0;cursor:pointer;font-family:var(--font-hanken),sans-serif;font-size:13.5px;font-weight:600;color:#A9472A;text-decoration:underline;text-underline-offset:3px;}
  .ag-add{display:flex;align-items:center;justify-content:center;width:100%;min-height:50px;border:1.5px dashed rgba(35,51,42,.45);background:#fff;border-radius:12px;cursor:pointer;font-family:var(--font-hanken),sans-serif;font-size:15.5px;font-weight:700;color:#23332A;}
  .ag-add:hover{border-color:#23332A;background:#EEF3EF;}
  .ag-add:disabled{opacity:.5;cursor:default;}
  .ag-add:focus-visible,.ag-member-remove:focus-visible{outline:2.5px solid #C75A37;outline-offset:2px;}
  .ag-group-total{font-family:var(--font-hanken),sans-serif;font-size:14.5px;line-height:1.55;color:#4F4A42;margin:12px 0 0;text-align:center;}
  .ag-group-total strong{color:#1E1C19;}
  .ag-fixed{margin:0;padding:4px 14px 4px 38px;border:1.5px solid rgba(30,28,25,.12);border-radius:12px;background:#FDFCF9;font-family:var(--font-hanken),sans-serif;}
  .ag-fixed li{padding:9px 0;border-bottom:1px solid rgba(30,28,25,.08);font-size:15px;color:#1E1C19;}
  .ag-fixed li:last-child{border-bottom:none;}
  .ag-fixed li::marker{color:#8C8576;font-weight:600;}
  .ag-fixed span{display:block;font-size:13.5px;color:#6B655B;margin-top:2px;}
  .ag-check{display:flex;gap:12px;align-items:flex-start;padding:13px 14px;border:1.5px solid rgba(30,28,25,.12);border-radius:12px;margin:0 0 10px;cursor:pointer;font-family:var(--font-hanken),sans-serif;font-size:14.5px;line-height:1.5;color:#3F3B34;background:#fff;}
  .ag-check input{width:22px;height:22px;flex:none;margin:1px 0 0;accent-color:#23332A;}
  .ag-check.is-invalid{border-color:#C75A37;background:#FFF9F6;}

  .ag-pad{position:relative;height:200px;border:1.5px dashed rgba(30,28,25,.28);border-radius:12px;background:#FDFCF9;touch-action:none;overflow:hidden;}
  .ag-pad.is-invalid{border-color:#C75A37;}
  .ag-pad canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair;z-index:2;}
  .ag-pad-line{position:absolute;left:18px;right:18px;bottom:46px;border-bottom:1.5px solid rgba(30,28,25,.22);z-index:1;}
  .ag-pad-line span{position:absolute;left:0;bottom:4px;font-size:15px;color:rgba(30,28,25,.35);}
  .ag-pad-hint{position:absolute;inset:0;display:grid;place-items:center;margin:0;padding-bottom:30px;font-family:var(--font-spectral),serif;font-style:italic;font-size:22px;color:rgba(30,28,25,.25);pointer-events:none;z-index:1;}
  .ag-pad-clear{position:absolute;top:8px;right:8px;z-index:3;border:1px solid rgba(30,28,25,.15);background:#fff;border-radius:999px;padding:6px 14px;font-family:var(--font-hanken),sans-serif;font-size:13px;font-weight:600;color:#4F4A42;cursor:pointer;}
  .ag-pad-clear:disabled{opacity:.4;cursor:default;}

  .ag-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:#A9472A;color:#fff;border:none;border-radius:999px;padding:15px 26px;font-family:var(--font-hanken),sans-serif;font-size:16px;font-weight:700;text-decoration:none;cursor:pointer;min-height:52px;}
  .ag-btn:hover{background:#8F3B22;}
  .ag-btn:disabled{opacity:.6;cursor:wait;}
  .ag-btn:focus-visible,.ag-seg button:focus-visible,.ag-pad-clear:focus-visible,.ag-opts button:focus-visible{outline:2.5px solid #C75A37;outline-offset:2px;}
  .ag-submit{width:100%;margin:10px 0 10px;}
  .ag-alert{font-family:var(--font-hanken),sans-serif;font-size:14.5px;font-weight:600;color:#8F3B22;background:#FBEBE4;border-radius:10px;padding:12px 14px;margin:10px 0 0;}

  .ag-done{text-align:center;padding:34px 20px;scroll-margin-top:90px;}
  .ag-done-icon{width:56px;height:56px;border-radius:50%;background:#23332A;color:#FAF8F3;display:grid;place-items:center;font-size:28px;margin:0 auto 14px;}
  .ag-done h2{font-family:var(--font-spectral),serif;font-size:26px;font-weight:500;color:#1E1C19;margin:0 0 10px;}
  .ag-done p{font-family:var(--font-hanken),sans-serif;font-size:15.5px;line-height:1.6;color:#4F4A42;margin:0 0 18px;}
  .ag-done .ag-done-small{font-size:13.5px;color:#8C8576;margin:18px 0 0;}

  .ag-help{padding:28px 20px 60px;font-family:var(--font-hanken),sans-serif;color:#4F4A42;}
  .ag-help a:not(.ag-btn){color:#A9472A;}
  .ag-foot{text-align:center;font-family:var(--font-hanken),sans-serif;font-size:13px;color:#8C8576;padding:10px 0 0;}
  .ag-foot p{margin:0 0 4px;}
  .ag-foot a{color:#A9472A;text-decoration:none;font-weight:600;}

  @media (min-width:640px){
    .ag-head{padding:128px 32px 76px;}
    .ag-body{padding:0 32px 56px;}
    .ag-summary{grid-template-columns:repeat(4,1fr);}
    .ag-doc,.ag-form,.ag-done{padding:34px 36px;}
    .ag-grid{grid-template-columns:1fr 1fr;}
    .ag-pad{height:220px;}
    .ag-submit{width:auto;min-width:280px;display:flex;margin:14px auto 10px;}
  }
`
