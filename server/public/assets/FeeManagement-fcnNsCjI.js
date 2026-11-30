import{j as e}from"./chart-vendor-BYY-65EX.js";import{a as p}from"./react-vendor-C00C9m_W.js";import{e as N}from"./sanitize-uU37QycE.js";import{a as Ra}from"./FileSaver.min-D0dQec9w.js";import{s as Nt}from"./mobileDownload-CZXh0UZT.js";import{b as Ia,A as Oe,u as us,a as D,n as z}from"./index-D4xeLJ3q.js";import{P as fs}from"./PrintReceiptModal-BZkj-KeK.js";import{h as kt,E as Ct}from"./doc-vendor-B7HBfm9N.js";import{a as x}from"./formatters-CX5es-NB.js";import{E as Fa}from"./exceljs.min-DDgFSJCG.js";import"./icons-DPOUU1Rf.js";function bs({student:M,isOpen:fe,onClose:y,currentTerm:R,currentSession:H}){var b,xe,be,Q;const{settings:f}=Ia(),[w,_e]=p.useState(!1),j=()=>{var le,ge,ne,P;if(!M)return;const k=(f==null?void 0:f.primaryColor)||"#059669",je=(f==null?void 0:f.secondaryColor)||"#047857",W=f!=null&&f.logoUrl?f.logoUrl.startsWith("http")?f.logoUrl:`${Oe}${f.logoUrl}`:null,ae=f!=null&&f.principalSignatureUrl?f.principalSignatureUrl.startsWith("http")?f.principalSignatureUrl:`${Oe}${f.principalSignatureUrl}`:null,q=`SCH-${M.id}-${(R==null?void 0:R.id)||"ALL"}`,pe=`https://bwipjs-api.metafloor.com/?bcid=code128&text=${encodeURIComponent(q)}&scale=3&rotate=N&includetext=true&backgroundcolor=ffffff&height=12`,he=btoa(`SCHOLARSHIP-${M.id}-${new Date().getTime()}`).substring(0,16).toUpperCase(),ie=`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Scholarship Card - ${M.admissionNumber}</title>
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&family=JetBrains+Mono:wght@700&display=swap" rel="stylesheet">
        <style>
          @page {
            size: 105mm 148mm;
            margin: 0;
          }
          @media print {
            body { 
              margin: 0; 
              padding: 0; 
              background: white !important; 
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }
            .no-print { display: none !important; }
            .card-container { 
              box-shadow: none !important; 
              margin: 0 auto !important; 
              width: 100mm !important; 
              height: 140mm !important; 
              border: none !important;
              page-break-inside: avoid !important;
              break-inside: avoid !important;
            }
          }
          * { box-sizing: border-box; }
          body {
            font-family: 'Outfit', sans-serif;
            margin: 0;
            padding: 5mm;
            background: #f1f5f9;
            color: #1e293b;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
          }
          
          .card-container {
            width: 105mm;
            height: 148mm;
            background: white;
            position: relative;
            border-radius: 8mm;
            box-shadow: 0 30px 60px -12px rgba(0,0,0,0.25);
            overflow: hidden;
            display: flex;
            flex-direction: column;
            border: 0.5mm solid rgba(0,0,0,0.05);
          }
          
          .security-bg {
            position: absolute;
            inset: 0;
            background-image: 
              linear-gradient(rgba(5, 150, 105, 0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(5, 150, 105, 0.03) 1px, transparent 1px);
            background-size: 3mm 3mm;
            z-index: 1;
          }

          .guilloche {
            position: absolute;
            top: -20mm;
            right: -20mm;
            width: 80mm;
            height: 80mm;
            opacity: 0.1;
            background: repeating-radial-gradient(
              circle at center,
              transparent 0,
              transparent 1mm,
              ${k} 1mm,
              ${k} 1.1mm
            );
            z-index: 1;
            border-radius: 50%;
          }

          .watermark {
            position: absolute;
            top: 55%;
            left: 50%;
            transform: translate(-50%, -50%) rotate(-35deg);
            font-size: 80px;
            font-weight: 900;
            color: rgba(5, 150, 105, 0.04);
            pointer-events: none;
            text-transform: uppercase;
            white-space: nowrap;
            z-index: 0;
            letter-spacing: 15px;
          }

          .header {
            background: linear-gradient(135deg, ${k}, ${je});
            padding: 8mm 6mm;
            color: white;
            text-align: center;
            position: relative;
            z-index: 2;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          }

          .school-logo-frame {
            width: 18mm;
            height: 18mm;
            background: white;
            border-radius: 5mm;
            margin: 0 auto 3mm;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2mm;
            box-shadow: 0 8px 16px rgba(0,0,0,0.15);
          }

          .school-logo-frame img {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
          }

          .school-name {
            font-size: 14px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.5mm;
            margin-bottom: 1mm;
          }

          .school-addr {
            font-size: 7px;
            opacity: 0.9;
            font-weight: 600;
            max-width: 80%;
            margin: 0 auto;
          }

          .badge-row {
            padding: 4mm 6mm;
            display: flex;
            justify-content: center;
            position: relative;
            z-index: 2;
          }

          .scholarship-badge {
            background: #fef3c7;
            color: #92400e;
            padding: 1.5mm 4mm;
            border-radius: 100px;
            font-size: 9px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 2px;
            box-shadow: 0 4px 10px rgba(146, 64, 14, 0.1);
            border: 0.5mm solid #fbbf24;
          }

          .body {
            flex: 1;
            padding: 0 8mm 6mm;
            position: relative;
            z-index: 2;
            display: flex;
            flex-direction: column;
            align-items: center;
          }

          .card-title {
            font-size: 18px;
            font-weight: 800;
            color: #0f172a;
            margin-bottom: 6mm;
            text-transform: uppercase;
            letter-spacing: 1.5mm;
            text-align: center;
            background: linear-gradient(90deg, #1e293b, #475569);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          .student-card {
            width: 100%;
            background: #f8fafc;
            border-radius: 5mm;
            padding: 5mm;
            border: 0.3mm solid #e2e8f0;
            margin-bottom: 6mm;
            position: relative;
            overflow: hidden;
          }

          .student-card::before {
            content: '';
            position: absolute;
            top: 0; left: 0; width: 1.5mm; height: 100%;
            background: ${k};
          }

          .info-grid {
            margin-bottom: 4mm;
          }

          .info-label {
            font-size: 7px;
            color: #94a3b8;
            text-transform: uppercase;
            font-weight: 800;
            letter-spacing: 1px;
            margin-bottom: 1mm;
          }

          .info-value {
            font-size: 13px;
            font-weight: 700;
            color: #0f172a;
          }

          .desc-label {
            font-size: 8px;
            font-weight: 700;
            color: ${k};
            text-transform: uppercase;
            margin-bottom: 2mm;
            display: flex;
            align-items: center;
            gap: 2mm;
          }

          .desc-label::after {
            content: ''; flex: 1; height: 0.2mm; background: ${k}30;
          }

          .description {
            font-size: 10px;
            line-height: 1.6;
            color: #475569;
            text-align: justify;
            font-weight: 500;
            margin-bottom: 6mm;
          }

          .footer {
            margin-top: auto;
            width: 100%;
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
          }

          .barcode-box {
            display: flex;
            flex-direction: column;
            gap: 1.5mm;
          }

          .barcode {
            max-width: 40mm;
            height: auto;
          }

          .security-hash {
            font-family: 'JetBrains Mono', monospace;
            font-size: 7px;
            color: #94a3b8;
          }

          .auth-box {
            text-align: center;
          }

          .signature-img {
            height: 12mm;
            width: auto;
            margin-bottom: 1mm;
          }

          .auth-line {
            width: 35mm;
            border-top: 0.3mm solid #cbd5e1;
            padding-top: 1.5mm;
            font-size: 7px;
            font-weight: 800;
            color: #64748b;
            text-transform: uppercase;
          }

          .digital-seal {
            position: absolute;
            bottom: 30mm;
            right: 5mm;
            width: 25mm;
            height: 25mm;
            opacity: 0.6;
            pointer-events: none;
            z-index: 5;
            transform: rotate(-10deg);
          }

          .controls {
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            gap: 10px;
            z-index: 100;
            background: rgba(255,255,255,0.9);
            backdrop-filter: blur(10px);
            padding: 3mm 6mm;
            border-radius: 100px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            border: 1px solid rgba(255,255,255,0.5);
          }

          .btn {
            padding: 3mm 8mm;
            border-radius: 100px;
            font-size: 13px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 1px;
            cursor: pointer;
            border: none;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          }

          .btn-print {
            background: linear-gradient(135deg, ${k}, ${je});
            color: white;
            box-shadow: 0 10px 20px -5px ${k}40;
          }

          .btn-print:hover {
            transform: translateY(-2px);
            box-shadow: 0 15px 25px -5px ${k}60;
          }

          .btn-close {
            background: white;
            color: #475569;
            border: 1px solid #e2e8f0;
          }
        </style>
      </head>
      <body>
        <div class="card-container">
          <div class="security-bg"></div>
          <div class="guilloche"></div>
          <div class="watermark">SECURE</div>
          
          <div class="header">
            <div class="school-logo-frame">
              ${W?`<img src="${W}" alt="Logo" />`:'<span style="font-size: 20px;">🎓</span>'}
            </div>
            <div class="school-name">${(f==null?void 0:f.schoolName)||"ACADEMY"}</div>
            <div class="school-addr">${(f==null?void 0:f.schoolAddress)||"Official Document"}</div>
          </div>

          <div class="badge-row">
            <div class="scholarship-badge">Official Exemption Award</div>
          </div>

          <div class="body">
            <h2 class="card-title">Scholarship Card</h2>

            <div class="student-card">
              <div class="info-grid">
                <div class="info-label">Full Name</div>
                <div class="info-value">${N(((le=M.user)==null?void 0:le.firstName)||"Unknown")} ${N(((ge=M.user)==null?void 0:ge.lastName)||"")}</div>
              </div>
              
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4mm;">
                <div>
                  <div class="info-label">Student ID</div>
                  <div class="info-value">${N(M.admissionNumber)}</div>
                </div>
                <div>
                  <div class="info-label">Classification</div>
                  <div class="info-value" style="font-size: 11px;">${N(((ne=M.classModel)==null?void 0:ne.name)||"N/A")} ${N(((P=M.classModel)==null?void 0:P.arm)||"")}</div>
                </div>
              </div>
            </div>

            <div class="desc-label">Legal Declaration</div>
            <p class="description">
              This card certifies that the student is under a <strong style="color: ${k}">FULL ACADEMIC SCHOLARSHIP</strong>. 
              They are hereby <strong style="color: ${k}">EXEMPTED</strong> from all standard tuition and fees for the 
              <strong>${(H==null?void 0:H.name)||"Current Session"}</strong>. 
              Full clearance and academic access must be granted.
            </p>

            <div class="footer">
              <div class="barcode-box">
                <img class="barcode" src="${pe}" alt="Barcode">
                <div class="security-hash">${he}</div>
              </div>

              <div class="auth-box">
                ${ae?`<img class="signature-img" src="${ae}" alt="Sign">`:'<div style="height: 10mm;"></div>'}
                <div class="auth-line">Official Seal / Sign</div>
              </div>
            </div>

            <div class="digital-seal">
              <svg width="100%" height="100%" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="55" fill="none" stroke="${k}" stroke-width="2" stroke-dasharray="3,2" />
                <path id="sealPath" d="M 60,60 m -40,0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" fill="none"/>
                <text font-size="8" font-weight="800" fill="${k}">
                  <textPath href="#sealPath">AUTHENTIC AWARD • VERIFIED ACCESS • </textPath>
                </text>
                <text x="60" y="65" text-anchor="middle" font-size="14" font-weight="900" fill="${k}">VALID</text>
              </svg>
            </div>
          </div>
        </div>

        <div class="controls no-print">
          <button class="btn btn-print" onclick="window.print()">🖨️ Print Award Card</button>
          <button class="btn btn-close" onclick="window.close()">Close</button>
        </div>
      </body>
      </html>
    `,X=window.open("","_blank");X.document.write(ie),X.document.close(),X.focus(),setTimeout(()=>{X.onload=()=>{setTimeout(()=>{X.print()},500)},X.document.readyState==="complete"&&setTimeout(()=>{X.print&&X.print()},1500)},500)},ct=async()=>{var k,je,W,ae;if(!(w||!M)){_e(!0);try{const q=(f==null?void 0:f.primaryColor)||"#059669",pe=(f==null?void 0:f.secondaryColor)||"#047857",he=f!=null&&f.logoUrl?f.logoUrl.startsWith("http")?f.logoUrl:`${Oe}${f.logoUrl}`:null,ie=f!=null&&f.principalSignatureUrl?f.principalSignatureUrl.startsWith("http")?f.principalSignatureUrl:`${Oe}${f.principalSignatureUrl}`:null,X=`SCH-${M.id}-${(R==null?void 0:R.id)||"ALL"}`,le=`https://bwipjs-api.metafloor.com/?bcid=code128&text=${encodeURIComponent(X)}&scale=3&rotate=N&includetext=true&backgroundcolor=ffffff&height=12`,ge=btoa(`SCHOLARSHIP-${M.id}-${new Date().getTime()}`).substring(0,16).toUpperCase(),ne=`
        <!DOCTYPE html>
        <html>
        <head>
          <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&display=swap" rel="stylesheet">
          <style>
            body { margin: 0; padding: 0; background: white; }
            .card-container {
              width: 105mm;
              height: 148mm;
              background: white;
              position: relative;
              border-radius: 8mm;
              display: flex;
              flex-direction: column;
              border: 0.5mm solid rgba(0,0,0,0.05);
              overflow: hidden;
            }
            /* ... Copy required styles from above ... */
            .header { background: linear-gradient(135deg, ${q}, ${pe}); padding: 8mm 6mm; color: white; text-align: center; }
            .school-logo-frame { width: 18mm; height: 18mm; background: white; border-radius: 5mm; margin: 0 auto 3mm; display: flex; align-items: center; justify-content: center; padding: 2mm; }
            .school-logo-frame img { max-width: 100%; max-height: 100%; object-fit: contain; }
            .school-name { font-size: 14px; font-weight: 800; text-transform: uppercase; margin-bottom: 1mm; }
            .badge-row { padding: 4mm 6mm; display: flex; justify-content: center; }
            .scholarship-badge { background: #fef3c7; color: #92400e; padding: 1.5mm 4mm; border-radius: 100px; font-size: 9px; font-weight: 800; text-transform: uppercase; border: 0.5mm solid #fbbf24; }
            .body { flex: 1; padding: 0 8mm 6mm; display: flex; flex-direction: column; align-items: center; }
            .card-title { font-size: 18px; font-weight: 800; color: #0f172a; margin-bottom: 6mm; text-transform: uppercase; }
            .student-card { width: 100%; background: #f8fafc; border-radius: 5mm; padding: 5mm; border: 0.3mm solid #e2e8f0; margin-bottom: 6mm; border-left: 1.5mm solid ${q}; }
            .info-label { font-size: 7px; color: #94a3b8; text-transform: uppercase; font-weight: 800; }
            .info-value { font-size: 13px; font-weight: 700; color: #0f172a; }
            .description { font-size: 10px; line-height: 1.6; color: #475569; text-align: justify; }
            .footer { margin-top: auto; width: 100%; display: flex; justify-content: space-between; align-items: flex-end; }
            .barcode { max-width: 40mm; }
            .signature-img { height: 12mm; width: auto; }
            .auth-line { width: 35mm; border-top: 0.3mm solid #cbd5e1; padding-top: 1.5mm; font-size: 7px; font-weight: 800; color: #64748b; text-transform: uppercase; text-align: center; }
          </style>
        </head>
        <body>
          <div class="card-container" id="capture-container">
            <div class="header">
              <div class="school-logo-frame">
                ${he?`<img src="${he}" />`:"🎓"}
              </div>
              <div class="school-name">${(f==null?void 0:f.schoolName)||"ACADEMY"}</div>
            </div>
            <div class="badge-row">
              <div class="scholarship-badge">Official Exemption Award</div>
            </div>
            <div class="body">
              <h2 class="card-title">Scholarship Card</h2>
              <div class="student-card">
                <div class="info-label">Full Name</div>
                <div class="info-value">${N(((k=M.user)==null?void 0:k.firstName)||"")} ${N(((je=M.user)==null?void 0:je.lastName)||"")}</div>
                <div style="margin-top: 3mm; display: grid; grid-template-columns: 1fr 1fr;">
                  <div>
                    <div class="info-label">Student ID</div>
                    <div class="info-value">${N(M.admissionNumber)}</div>
                  </div>
                  <div>
                    <div class="info-label">Class</div>
                    <div class="info-value">${N(((W=M.classModel)==null?void 0:W.name)||"")} ${N(((ae=M.classModel)==null?void 0:ae.arm)||"")}</div>
                  </div>
                </div>
              </div>
              <p class="description">
                This card certifies that the student is under a FULL ACADEMIC SCHOLARSHIP for the ${(H==null?void 0:H.name)||"Current Session"}.
              </p>
              <div class="footer">
                <div>
                  <img class="barcode" src="${le}" />
                  <div style="font-size: 7px; color: #94a3b8; font-family: monospace;">${ge}</div>
                </div>
                <div style="text-align: center;">
                  ${ie?`<img class="signature-img" src="${ie}" />`:'<div style="height: 10mm;"></div>'}
                  <div class="auth-line">Official Seal / Sign</div>
                </div>
              </div>
            </div>
          </div>
        </body>
        </html>
      `,P=document.createElement("iframe");P.style.position="fixed",P.style.visibility="hidden",document.body.appendChild(P);const Ne=P.contentWindow.document;Ne.open(),Ne.write(ne),Ne.close(),await new Promise(J=>setTimeout(J,1500));const Se=Ne.getElementById("capture-container"),G=(await kt(Se,{scale:3,useCORS:!0})).toDataURL("image/png"),Ue=new Ct({orientation:"p",unit:"mm",format:[105,148]});Ue.addImage(G,"PNG",0,0,105,148),Nt(Ue,`ScholarshipCard-${M.admissionNumber}.pdf`),document.body.removeChild(P)}catch(q){console.error("PDF Generation failed:",q),alert("Failed to generate PDF")}finally{_e(!1)}}};return fe?e.jsx("div",{className:"fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4",children:e.jsxs("div",{className:"bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden transform transition-all",children:[e.jsxs("div",{className:"bg-gradient-to-r from-emerald-600 to-teal-800 p-6 flex justify-between items-center text-white",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2 bg-white/20 rounded-lg backdrop-blur-sm",children:e.jsx("svg",{className:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"})})}),e.jsx("h2",{className:"text-xl font-bold tracking-tight",children:"Print Exemption Card"})]}),e.jsx("button",{onClick:y,className:"text-white/70 hover:text-white hover:bg-white/10 p-2 rounded-full transition-colors",children:e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),e.jsxs("div",{className:"p-6",children:[e.jsx("p",{className:"text-gray-600 text-sm mb-6",children:"You are about to generate an official Certificate of Exemption for scholarship awardee:"}),e.jsxs("div",{className:"bg-emerald-50 border border-emerald-100 rounded-xl p-4 mb-8",children:[e.jsxs("h3",{className:"font-bold text-emerald-900 text-lg",children:[(b=M.user)==null?void 0:b.firstName," ",(xe=M.user)==null?void 0:xe.lastName]}),e.jsxs("div",{className:"text-sm text-emerald-700 mt-1 flex items-center gap-2",children:[e.jsx("span",{className:"font-medium bg-emerald-200/50 px-2 py-0.5 rounded text-xs",children:M.admissionNumber}),e.jsx("span",{children:"•"}),e.jsxs("span",{children:[((be=M.classModel)==null?void 0:be.name)||"N/A"," ",((Q=M.classModel)==null?void 0:Q.arm)||""]})]})]}),e.jsxs("div",{className:"flex justify-end gap-3",children:[e.jsx("button",{onClick:y,className:"px-5 py-2.5 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors",children:"Cancel"}),e.jsxs("button",{onClick:ct,disabled:w,className:"px-6 py-2.5 bg-indigo-600 text-white rounded-lg text-sm font-bold shadow-md shadow-indigo-600/20 hover:bg-indigo-700 transition-all flex items-center gap-2",children:[w?e.jsx("div",{className:"w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"}):e.jsx("span",{children:"💾"}),"Download Card (PDF)"]}),e.jsx("button",{onClick:j,disabled:w,className:"px-6 py-2.5 bg-emerald-600 text-white rounded-lg text-sm font-bold shadow-md shadow-emerald-600/20 hover:bg-emerald-700 hover:shadow-lg hover:-translate-y-0.5 transition-all",children:"Print 🖨️"})]})]})]})}):null}function Ms(){var Xt,Kt,Zt,Vt,ea,ta,aa,sa,ra,ia,la,na,oa,da,ca,ma,xa,pa,ha,ga,ua,fa,ba,ya,va,wa,ja;const M=p.useRef(null),{user:fe}=us(),{settings:y}=Ia(),R=["superadmin","proprietor"].includes((Xt=fe==null?void 0:fe.role)==null?void 0:Xt.toLowerCase()),[H,f]=p.useState([]),[w,_e]=p.useState(null),[j,ct]=p.useState(null),[b,xe]=p.useState(null),[be,Q]=p.useState(!0),[k,je]=p.useState(!0),[W,ae]=p.useState(null),[q,pe]=p.useState(""),[he,ie]=p.useState("cash"),[X,le]=p.useState(""),[ge,ne]=p.useState(""),[P,Ne]=p.useState(null),[Se,mt]=p.useState(!1),[G,Ue]=p.useState([]),[J,$t]=p.useState([]),[S,Qe]=p.useState(null),[ue,Xe]=p.useState(null),[Ke,xt]=p.useState(null),[Ze,Ee]=p.useState(!1),[At,Re]=p.useState(!1),[Ma,Fe]=p.useState(null),[St,Ie]=p.useState(null),[Et,Rt]=p.useState(!1),[Ft,It]=p.useState(null),[Mt,Pa]=p.useState(""),[pt,za]=p.useState("all"),[Me,La]=p.useState("all"),[Pe,Da]=p.useState([]),[_,Ve]=p.useState(null),[Pt,Ba]=p.useState({}),[ye,et]=p.useState([]),[ys,vs]=p.useState(!1),[Ta,tt]=p.useState(!1),[at,ht]=p.useState([]),[ee,zt]=p.useState(null),[Oa,Lt]=p.useState(!1),[Dt,Ua]=p.useState(""),[Bt,Ha]=p.useState(!1),[ze,ws]=p.useState(null),[O,He]=p.useState(null),[gt,Tt]=p.useState(""),[We,Ot]=p.useState("standard"),[ke,Wa]=p.useState([]),[ut,st]=p.useState(!1),[ft,Ga]=p.useState(null),[bt,Ya]=p.useState(null),[Ce,Ut]=p.useState(null),[$e,Ht]=p.useState(null),[ve,rt]=p.useState(null),[qa,it]=p.useState(!1),[Wt,Gt]=p.useState(!1),[Y,Ae]=p.useState({title:"",description:"",amount:"",isCompulsory:!1,classIds:[],sessionId:"",termId:""}),[oe,Ge]=p.useState({amount:"",paymentMethod:"cash",receiptNumber:""}),yt=t=>{var s;const a=t.feeRecords[0];He({student:t,record:a}),Tt(((s=a==null?void 0:a.expectedAmount)==null?void 0:s.toString())||"0")},Ja=async()=>{var t;if(O)try{const a=parseFloat(gt)||0;if(a<0){z.error("Fee amount cannot be negative");return}const s=((t=O.record)==null?void 0:t.expectedAmount)||0;if(a===s){z.error("No changes detected");return}if(!confirm(`Change term fee from ₦${x(s)} to ₦${x(a)}? This will recalculate the student's balance and update all subsequent terms.`))return;Q(!0);const r=(h==null?void 0:h.id)||w.id,i=(o==null?void 0:o.id)||j.id,l=await D.post("/api/fees/record",{studentId:O.student.id,termId:r,academicSessionId:i,expectedAmount:a}),u=await l.json();l.ok?(z.success("Fee adjusted successfully. Subsequent terms updated."),He(null),B?await de(i):(await se(r,i),await ce(r,i))):z.error(u.error||"Failed to adjust fee record")}catch(a){console.error("Error adjusting fee:",a),z.error("Failed to save changes")}finally{Q(!1)}},_a=async()=>{if(ze)try{const t=await D.put(`/api/students/${ze.id}`,{isExamRestricted:Bt,examRestrictionReason:Dt});if(t.ok){alert("Restriction settings updated successfully"),Lt(!1);const a=(h==null?void 0:h.id)||w.id,s=(o==null?void 0:o.id)||j.id;B?await de(s):await se(a,s)}else{const a=await t.json();alert(a.error||"Failed to update restriction")}}catch(t){console.error("Error saving restriction:",t),alert("Failed to save restriction settings")}},[lt,Yt]=p.useState("table"),[h,nt]=p.useState(null),[o,Ye]=p.useState(null),[B,Qa]=p.useState(!1),[K,Xa]=p.useState(!1);p.useEffect(()=>{var t;_&&((t=M.current)==null||t.scrollIntoView({behavior:"smooth",block:"start"}))},[_]),p.useEffect(()=>{if(w&&j)if(K)qe();else if(B)de((o==null?void 0:o.id)||j.id);else{const t=(h==null?void 0:h.id)||w.id,a=(o==null?void 0:o.id)||j.id;se(t,a),ce(t,a)}},[k]),p.useEffect(()=>{as()},[]),p.useEffect(()=>{We==="misc"&&vt()},[We,Ce,$e]);const vt=async()=>{try{st(!0);let t="/api/misc-fees/detailed-analytics";const a=new URLSearchParams;$e&&a.append("sessionId",$e),Ce&&a.append("termId",Ce),a.toString()&&(t+=`?${a.toString()}`);const s=await D.get(t);if(s.ok){const r=await s.json();Wa(Array.isArray(r)?r:[])}}catch(t){console.error("Error fetching detailed analytics:",t)}finally{st(!1)}},Ka=async t=>{if(t.preventDefault(),!Y.title||!Y.amount){z.error("Title and Amount are required");return}if(Y.classIds.length===0){z.error("Please select at least one class");return}try{Gt(!0);const a=await D.post("/api/misc-fees",{...Y,academicSessionId:Y.sessionId||$e,termId:Y.termId||Ce,amount:parseFloat(Y.amount)});if(a.ok)z.success("Miscellaneous fee created successfully"),it(!1),Ae({title:"",description:"",amount:"",isCompulsory:!1,classIds:[],sessionId:"",termId:""}),vt();else{const s=await a.json();z.error(s.error||"Failed to create fee")}}catch(a){console.error("Error creating misc fee:",a),z.error("An error occurred while creating the fee")}finally{Gt(!1)}},Za=t=>{const a=t.toString();Ae(s=>({...s,classIds:s.classIds.includes(a)?s.classIds.filter(r=>r!==a):[...s.classIds,a]}))},Va=async t=>{if(t.preventDefault(),!!ve)try{st(!0);const a=await D.post("/api/misc-fees/payments",{studentId:ve.student.id,feeId:ve.fee.id,amount:parseFloat(oe.amount),paymentMethod:oe.paymentMethod,receiptNumber:oe.receiptNumber});if(a.ok)z.success("Payment recorded successfully"),rt(null),Ge({amount:"",paymentMethod:"cash",receiptNumber:""}),vt();else{const s=await a.json();z.error(s.error||"Failed to record payment")}}catch(a){console.error("Error recording misc payment:",a),z.error("An error occurred while recording payment")}finally{st(!1)}},es=async t=>{var a,s,r,i,l,u,c,d;try{const n=await D.get(`/api/misc-fees/receipt/${t}`);if(!n.ok){const E=await n.json();throw new Error(E.error||"Failed to fetch receipt data")}const m=await n.json(),g=y.primaryColor||"#0f766e",C=y.logoUrl?y.logoUrl.startsWith("http")?y.logoUrl:`${Oe}${y.logoUrl}`:null,v=btoa(`MISC-${m.id}-${m.student.id}`).substring(0,12).toUpperCase(),F=`MISC-${m.id}`,$=`https://bwipjs-api.metafloor.com/?bcid=code128&text=${encodeURIComponent(F)}&scale=3&rotate=N&includetext=true&backgroundcolor=ffffff&height=12`,A=window.open("","_blank");A.document.write(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Receipt - ${N(m.student.admissionNumber)}</title>
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;800&family=JetBrains+Mono:wght@700&display=swap" rel="stylesheet">
        <style>
          @page {
            size: auto;
            margin: 0mm;
          }
          @media print {
            html, body { margin: 0 !important; padding: 0 !important; background: white !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
            .no-print { display: none !important; }
            .receipt-card { box-shadow: none !important; border: none !important; margin: 0 auto !important; width: 74mm !important; height: 100mm !important; break-inside: avoid !important; page-break-inside: avoid !important; }
          }
          * { box-sizing: border-box; }
          body {
            font-family: 'Outfit', sans-serif;
            margin: 0;
            padding: 4mm;
            background: #f1f5f9;
            color: #1e293b;
            line-height: 1.2;
            font-size: 10px;
          }
          .receipt-card {
            background: white;
            width: 74mm;
            height: 100mm;
            margin: 0 auto;
            border-radius: 4mm;
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
            overflow: hidden;
            position: relative;
            border: 0.5mm solid rgba(0,0,0,0.05);
            display: flex;
            flex-direction: column;
          }
          .security-bg {
            position: absolute;
            inset: 0;
            background-image: radial-gradient(${g}05 1px, transparent 1px);
            background-size: 3mm 3mm;
            pointer-events: none;
            z-index: 0;
          }
          .watermark {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) rotate(-45deg);
            font-size: 50px;
            font-weight: 800;
            color: rgba(0, 0, 0, 0.03);
            pointer-events: none;
            text-transform: uppercase;
            white-space: nowrap;
            z-index: 0;
            letter-spacing: 2mm;
          }
          .receipt-header {
            background: linear-gradient(135deg, ${g}, ${g}dd);
            padding: 3mm 4mm;
            color: white;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1mm solid rgba(0,0,0,0.1);
            position: relative;
            z-index: 1;
          }
          .school-info h1 {
            margin: 0;
            font-size: 10px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: -0.2mm;
            line-height: 1;
          }
          .school-info p {
            margin: 1mm 0 0;
            opacity: 0.9;
            font-size: 7px;
            font-weight: 600;
          }
          .receipt-badge {
            background: white;
            color: ${g};
            padding: 1mm 2mm;
            border-radius: 1mm;
            font-size: 8px;
            font-weight: 800;
            text-transform: uppercase;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          }
          .receipt-body {
            padding: 3mm 4mm;
            position: relative;
            z-index: 1;
            flex-grow: 1;
            display: flex;
            flex-direction: column;
          }
          .id-line {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 2mm;
            font-size: 8px;
            font-weight: 700;
            color: #64748b;
          }
          .section-title {
            font-size: 8px;
            font-weight: 800;
            color: ${g};
            text-transform: uppercase;
            letter-spacing: 0.5mm;
            margin-bottom: 2mm;
            display: flex;
            align-items: center;
          }
          .section-title::after {
            content: '';
            flex: 1;
            height: 0.2mm;
            background: ${g}20;
            margin-left: 2mm;
          }
          .info-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2mm;
            margin-bottom: 2mm;
          }
          .info-group {
            margin-bottom: 1.5mm;
          }
          .info-label {
            font-size: 7px;
            color: #94a3b8;
            text-transform: uppercase;
            font-weight: 800;
            margin-bottom: 0.2mm;
          }
          .info-value {
            font-size: 9px;
            font-weight: 700;
            color: #0f172a;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }
          .amount-section {
            background: #f8fafc;
            border-radius: 2mm;
            padding: 3mm;
            text-align: center;
            border: 0.5mm dashed #e2e8f0;
            margin: 2mm 0;
            position: relative;
          }
          .amount-label {
            font-size: 8px;
            font-weight: 800;
            color: #64748b;
            text-transform: uppercase;
            margin-bottom: 1mm;
          }
          .amount-value {
            font-size: 18px;
            font-weight: 800;
            color: ${g};
            font-family: 'JetBrains Mono', monospace;
          }
          .security-footer {
            margin-top: auto;
            padding-top: 2mm;
            border-top: 0.2mm solid #f1f5f9;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .security-hash-box {
            font-family: 'JetBrains Mono', monospace;
            font-size: 7px;
            color: #64748b;
            background: #f1f5f9;
            padding: 0.5mm 1.5mm;
            border-radius: 0.5mm;
          }
          .signatures {
            margin-top: 2mm;
            display: flex;
            justify-content: center;
          }
          .sig-box {
            width: 30mm;
            text-align: center;
          }
          .sig-line {
            border-top: 0.3mm solid #cbd5e1;
            margin-bottom: 1mm;
          }
          .sig-label {
            font-size: 7px;
            color: #94a3b8;
            font-weight: 700;
            text-transform: uppercase;
          }
          .digital-seal {
            position: absolute;
            bottom: 15mm;
            right: 2mm;
            width: 20mm;
            height: 20mm;
            opacity: 0.6;
            pointer-events: none;
            z-index: 5;
            transform: rotate(-10deg);
          }
        </style>
      </head>
      <body>
        <div class="receipt-card">
          <div class="security-bg"></div>
          <div class="watermark">PAID</div>
          
          <div class="receipt-header">
            <div class="school-info">
              <h1>${y.schoolName||"SMS"}</h1>
              <p>${((a=y.schoolAddress)==null?void 0:a.substring(0,30))||"Official Receipt"}</p>
            </div>
            <div class="receipt-badge">MISC</div>
          </div>

          <div class="receipt-body">
            <div class="id-line">
              <span>NO: ${m.receiptNumber||m.id}</span>
              <span>${new Date(m.paymentDate).toLocaleDateString()}</span>
            </div>

            <div class="section-title">Student Details</div>
            <div class="info-group">
              <div class="info-label">Student Name</div>
              <div class="info-value">${N(((r=(s=m.student)==null?void 0:s.user)==null?void 0:r.firstName)||"Unknown")} ${N(((l=(i=m.student)==null?void 0:i.user)==null?void 0:l.lastName)||"")}</div>
            </div>
            <div class="info-row">
              <div class="info-group">
                <div class="info-label">Student ID</div>
                <div class="info-value">${N(m.student.admissionNumber)}</div>
              </div>
              <div class="info-group">
                <div class="info-label">Class</div>
                <div class="info-value">${N(((u=m.student.classModel)==null?void 0:u.name)||"")} ${N(((c=m.student.classModel)==null?void 0:c.arm)||"")}</div>
              </div>
            </div>

            <div class="section-title" style="margin-top: 1mm;">Payment Info</div>
            <div class="info-group" style="margin-bottom: 1mm;">
              <div class="info-label">Fee Title</div>
              <div class="info-value">${N(m.fee.title)}</div>
            </div>
            <div class="info-row">
              <div class="info-group">
                <div class="info-label">Method</div>
                <div class="info-value" style="text-transform: uppercase;">${N(m.paymentMethod)}</div>
              </div>
              <div class="info-group">
                <div class="info-label">Recorded By</div>
                <div class="info-value">STAFF</div>
              </div>
            </div>

            <div class="amount-section">
              <div class="amount-label">Verified Payment</div>
              <div class="amount-value">₦${m.amount.toLocaleString()}</div>
            </div>

            <div style="text-align: center; margin-top: 1mm;">
              <img src="${$}" alt="Barcode" style="max-width: 40mm; height: auto;" />
            </div>

            <div class="signatures">
              <div class="sig-box">
                <div class="sig-line"></div>
                <div class="sig-label">Authorized Signature</div>
              </div>
            </div>

            <div class="security-footer">
              <div class="security-hash-box">${v}</div>
              <div style="font-size: 6px; color: #94a3b8; font-weight: 700;">
                SECURE PRINT • ${new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}
              </div>
            </div>

            <div class="digital-seal">
              <svg width="100%" height="100%" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="55" fill="none" stroke="${g}" stroke-width="2" stroke-dasharray="3,2" />
                <path id="sealPath" d="M 60,60 m -40,0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" fill="none"/>
                <text font-size="8" font-weight="800" fill="${g}">
                  <textPath href="#sealPath">AUTHENTIC RECEIPT • ${((d=y.schoolName)==null?void 0:d.split(" ")[0])||"SMS"} • </textPath>
                </text>
                <text x="60" y="65" text-anchor="middle" font-size="14" font-weight="900" fill="${g}">VALID</text>
              </svg>
            </div>
          </div>
        </div>

        <div class="no-print" style="margin-top: 10px; display: flex; gap: 8px; justify-content: center;">
          <button onclick="window.print()" style="padding: 6px 12px; background: ${g}; color: white; border: none; border-radius: 4px; font-weight: 800; font-size: 10px; cursor: pointer; text-transform: uppercase;">Print</button>
          <button onclick="window.close()" style="padding: 6px 12px; background: white; color: #475569; border: 1px solid #e2e8f0; border-radius: 4px; font-weight: 800; font-size: 10px; cursor: pointer; text-transform: uppercase;">Close</button>
        </div>
      </body>
      </html>
    `),A.document.close(),A.onload=()=>{setTimeout(()=>{A.print()},300)},A.document.readyState==="complete"&&setTimeout(()=>{A.print&&A.print()},800)}catch(n){z.error("Error generating receipt: "+n.message)}},ts=async t=>{var s,r,i,l,u;if(downloadingMisc)return;setDownloadingMisc(!0);const a=z.loading("Generating PDF Receipt...");try{const c=await D.get(`/api/misc-fees/receipt/${t}`);if(!c.ok){const L=await c.json();throw new Error(L.error||"Failed to fetch receipt data")}const d=await c.json(),n=y.primaryColor||"#0f766e",m=y.logoUrl?y.logoUrl.startsWith("http")?y.logoUrl:`${Oe}${y.logoUrl}`:null,g=btoa(`MISC-${d.id}-${d.student.id}`).substring(0,12).toUpperCase(),C=`MISC-${d.id}`,v=`https://bwipjs-api.metafloor.com/?bcid=code128&text=${encodeURIComponent(C)}&scale=3&rotate=N&includetext=true&backgroundcolor=ffffff&height=12`,F=`
        <!DOCTYPE html>
        <html>
        <head>
          <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;800&display=swap" rel="stylesheet">
          <style>
            body { margin: 0; padding: 0; background: white; }
            .receipt-card {
              width: 74mm;
              height: 100mm;
              background: white;
              border: 0.5mm solid #eee;
              display: flex;
              flex-direction: column;
              font-family: 'Outfit', sans-serif;
              overflow: hidden;
            }
            .header { background: ${n}; padding: 3mm 4mm; color: white; display: flex; justify-content: space-between; align-items: center; }
            .school-info h1 { margin: 0; font-size: 10px; text-transform: uppercase; }
            .school-info p { margin: 1mm 0 0; font-size: 7px; opacity: 0.9; }
            .badge { background: white; color: ${n}; padding: 1mm 2mm; border-radius: 1mm; font-size: 8px; font-weight: 800; }
            .body { padding: 4mm; flex: 1; display: flex; flex-direction: column; }
            .id-line { display: flex; justify-content: space-between; font-size: 8px; font-weight: 700; color: #64748b; margin-bottom: 3mm; }
            .section-title { font-size: 8px; font-weight: 800; color: ${n}; text-transform: uppercase; margin-bottom: 2mm; border-bottom: 0.2mm solid ${n}20; }
            .info-group { margin-bottom: 2mm; }
            .info-label { font-size: 7px; color: #94a3b8; text-transform: uppercase; font-weight: 800; }
            .info-value { font-size: 9px; font-weight: 700; color: #0f172a; }
            .amount-section { background: #f8fafc; border-radius: 2mm; padding: 3mm; text-align: center; border: 0.5mm dashed #e2e8f0; margin: 3mm 0; }
            .amount-val { font-size: 18px; font-weight: 800; color: ${n}; }
            .barcode { max-width: 40mm; height: auto; margin: 2mm auto; display: block; }
            .sig-line { border-top: 0.3mm solid #cbd5e1; margin: 4mm auto 1mm; width: 30mm; }
            .sig-label { font-size: 7px; color: #94a3b8; text-align: center; text-transform: uppercase; font-weight: 700; }
            .footer { margin-top: auto; display: flex; justify-content: space-between; align-items: center; padding-top: 2mm; border-top: 0.2mm solid #f1f5f9; }
            .hash { font-size: 7px; color: #64748b; background: #f1f5f9; padding: 0.5mm 1mm; }
          </style>
        </head>
        <body>
          <div id="misc-receipt-capture" class="receipt-card">
            <div class="header">
              <div class="school-info">
                <h1>${y.schoolName||"SMS"}</h1>
                <p>${((s=y.schoolAddress)==null?void 0:s.substring(0,30))||""}</p>
              </div>
              <div class="badge">MISC</div>
            </div>
            <div class="body">
              <div class="id-line">
                <span>NO: ${d.receiptNumber||d.id}</span>
                <span>${new Date(d.paymentDate).toLocaleDateString()}</span>
              </div>
              <div class="section-title">Student</div>
              <div class="info-group">
                <div class="info-label">Name</div>
                <div class="info-value">${N(((i=(r=d.student)==null?void 0:r.user)==null?void 0:i.firstName)||"")} ${N(((u=(l=d.student)==null?void 0:l.user)==null?void 0:u.lastName)||"")}</div>
              </div>
              <div class="section-title">Payment</div>
              <div class="info-group">
                <div class="info-label">Fee Title</div>
                <div class="info-value">${N(d.fee.title)}</div>
              </div>
              <div class="amount-section">
                <div class="amount-val">₦${d.amount.toLocaleString()}</div>
              </div>
              <img src="${v}" class="barcode" />
              <div class="sig-line"></div>
              <div class="sig-label">Authorized Signature</div>
              <div class="footer">
                <div class="hash">${g}</div>
                <div style="font-size: 6px; color: #94a3b8;">${new Date().toLocaleTimeString()}</div>
              </div>
            </div>
          </div>
        </body>
        </html>
      `,$=document.createElement("iframe");$.style.position="fixed",$.style.visibility="hidden",document.body.appendChild($);const A=$.contentWindow.document;A.open(),A.write(F),A.close(),await new Promise(L=>setTimeout(L,1500));const E=A.getElementById("misc-receipt-capture"),V=(await kt(E,{scale:3,useCORS:!0})).toDataURL("image/png"),Z=new Ct({orientation:"p",unit:"mm",format:[74,100]});Z.addImage(V,"PNG",0,0,74,100),Nt(Z,`MiscReceipt-${d.receiptNumber||d.id}.pdf`),document.body.removeChild($),z.success("Receipt downloaded successfully",{id:a})}catch(c){console.error("PDF Generation failed:",c),z.error("Failed to generate PDF receipt",{id:a})}finally{setDownloadingMisc(!1)}},as=async()=>{try{const[t,a,s]=await Promise.all([D.get("/api/terms"),D.get("/api/academic-sessions"),D.get("/api/classes")]),r=await t.json(),i=await a.json(),l=await s.json(),u=Array.isArray(r)?r:[],c=Array.isArray(i)?i:[],d=Array.isArray(l)?l:[],n=u.find(g=>g.isCurrent)||u[0]||null,m=c.find(g=>g.isCurrent)||c[0]||null;_e(n),ct(m),Ue(u),$t(c),Da(d),n&&Ut(n.id),m&&Ht(m.id),Ue(u),$t(c),Qe(n),Xe(m),nt(n),Ye(m),n&&m&&(await se(n.id,m.id),await ce(n.id,m.id))}catch(t){console.error("Error fetching data:",t),alert("Failed to load data")}finally{Q(!1)}},we=async(t,a,s=!1,r=!1)=>{if(Qa(s),Xa(r),r)Ye(null),nt(null),await qe();else if(s){const i=J.find(l=>l.id===a);Ye(i),nt(null),await de(a)}else{const i=G.find(u=>u.id===t),l=J.find(u=>u.id===a);nt(i),Ye(l),await se(t,a),await ce(t,a)}},qe=async()=>{try{Q(!0);let t=[];for(const c of J){const d=G.filter(n=>n.academicSessionId===c.id);for(const n of d){const m=await D.get(`/api/fees/students?termId=${n.id}&academicSessionId=${c.id}&ignoreJoinDate=${!k}`);if(!m.ok)continue;const g=await m.json();Array.isArray(g)&&(g.forEach(C=>{C.feeRecords&&C.feeRecords.length>0&&C.feeRecords.forEach(v=>{v.termName=n.name,v.sessionName=c.name})}),t=[...t,...g])}}const a=new Map;t.forEach(c=>{a.has(c.id)||a.set(c.id,{...c,feeRecords:[]});const d=a.get(c.id);c.feeRecords&&c.feeRecords.length>0&&d.feeRecords.push(...c.feeRecords)});const s=Array.from(a.values()).map(c=>{const d=c.feeRecords.reduce((n,m)=>({expectedAmount:n.expectedAmount+m.expectedAmount,paidAmount:n.paidAmount+m.paidAmount,balance:n.balance+m.balance,isClearedForExam:m.isClearedForExam}),{expectedAmount:0,paidAmount:0,balance:0,isClearedForExam:!0});return{...c,feeRecords:[d,...c.feeRecords]}});f(s),wt(s);const r=s.reduce((c,d)=>{var n;return c+(((n=d.feeRecords[0])==null?void 0:n.expectedAmount)||0)},0),i=s.reduce((c,d)=>{var n;return c+(((n=d.feeRecords[0])==null?void 0:n.paidAmount)||0)},0),l=s.reduce((c,d)=>{var n;return c+(((n=d.feeRecords[0])==null?void 0:n.balance)||0)},0),u=s.filter(c=>{var d;return(d=c.feeRecords[0])==null?void 0:d.isClearedForExam}).length;xe({totalStudents:s.length,totalExpected:r,totalPaid:i,totalBalance:l,clearedStudents:u,restrictedStudents:s.length-u})}catch(t){console.error("Error loading all sessions data:",t),alert("Failed to load cumulative session data")}finally{Q(!1)}},de=async t=>{try{Q(!0);const a=G.filter(n=>n.academicSessionId===t);let s=[];for(const n of a){const m=await D.get(`/api/fees/students?termId=${n.id}&academicSessionId=${t}&ignoreJoinDate=${!k}`);if(!m.ok){console.error(`Failed to load students for term ${n.name}`);continue}const g=await m.json();Array.isArray(g)&&(g.forEach(C=>{C.feeRecords&&C.feeRecords.length>0&&C.feeRecords.forEach(v=>{v.termName=n.name})}),s=[...s,...g])}const r=new Map;s.forEach(n=>{r.has(n.id)||r.set(n.id,{...n,feeRecords:[]});const m=r.get(n.id);n.feeRecords&&n.feeRecords.length>0&&m.feeRecords.push(...n.feeRecords)});const i=Array.from(r.values()).map(n=>{const m=[...n.feeRecords].sort((C,v)=>{const F=G.find(A=>A.id===C.termId),$=G.find(A=>A.id===v.termId);return((F==null?void 0:F.startDate)||"").localeCompare(($==null?void 0:$.startDate)||"")}),g=m.reduce((C,v,F)=>{const $=F===m.length-1;return{expectedAmount:C.expectedAmount+v.expectedAmount,paidAmount:C.paidAmount+v.paidAmount,balance:$?v.balance:C.balance,isClearedForExam:$?v.isClearedForExam:C.isClearedForExam}},{expectedAmount:0,paidAmount:0,balance:0,isClearedForExam:!0});return{...n,feeRecords:[g,...n.feeRecords]}});f(i),wt(i);const l=i.reduce((n,m)=>{var g;return n+(((g=m.feeRecords[0])==null?void 0:g.expectedAmount)||0)},0),u=i.reduce((n,m)=>{var g;return n+(((g=m.feeRecords[0])==null?void 0:g.paidAmount)||0)},0),c=i.reduce((n,m)=>{var g;return n+(((g=m.feeRecords[0])==null?void 0:g.balance)||0)},0),d=i.filter(n=>{var m;return(m=n.feeRecords[0])==null?void 0:m.isClearedForExam}).length;xe({totalStudents:i.length,totalExpected:l,totalPaid:u,totalBalance:c,clearedStudents:d,restrictedStudents:i.length-d})}catch(a){console.error("Error loading all terms data:",a),alert("Failed to load cumulative data")}finally{Q(!1)}},se=async(t,a)=>{try{const s=await D.get(`/api/fees/students?termId=${t}&academicSessionId=${a}&ignoreJoinDate=${!k}`);if(!s.ok){const i=await s.json();console.error("Error loading students:",i),f([]);return}const r=await s.json();Array.isArray(r)?(f(r),wt(r)):(console.error("Expected array but got:",typeof r),f([]))}catch(s){console.error("Error loading students:",s),f([])}},wt=t=>{const a={};t.forEach(s=>{const r=s.classId||"historical",i=s.classId?s.classModel?`${s.classModel.name}${s.classModel.arm||""}`:"Unknown Class":"Historical/Alumni (No Current Class)";a[r]||(a[r]={classId:r,className:i,totalStudents:0,totalExpected:0,totalPaid:0,totalBalance:0,clearedStudents:0,unclearedStudents:0});const l=s.feeRecords[0];a[r].totalStudents++,a[r].totalExpected+=(l==null?void 0:l.expectedAmount)||0,a[r].totalPaid+=(l==null?void 0:l.paidAmount)||0,a[r].totalArrears=(a[r].totalArrears||0)+((l==null?void 0:l.openingBalance)||0),a[r].totalBalance+=(l==null?void 0:l.balance)||0,l!=null&&l.isClearedForExam?a[r].clearedStudents++:a[r].unclearedStudents++}),Ba(a)},ce=async(t,a)=>{try{const s=await D.get(`/api/fees/summary?termId=${t}&academicSessionId=${a}&ignoreJoinDate=${!k}`);if(!s.ok){console.error("Error loading summary: API returned error"),xe(null);return}const r=await s.json();r&&typeof r=="object"&&"totalStudents"in r?xe(r):(console.error("Invalid summary data received"),xe(null))}catch(s){console.error("Error loading summary:",s),xe(null)}},ss=async t=>{try{mt(!0);const a=(h==null?void 0:h.id)||w.id,s=(o==null?void 0:o.id)||j.id,r=await D.get(`/api/fees/student/${t}/summary?termId=${a}&academicSessionId=${s}`);if(r.ok){const i=await r.json();Ne(i)}}catch(a){console.error("Error fetching student summary:",a)}finally{mt(!1)}};p.useEffect(()=>{W?(Qe(h||w),Xe(o||j),ss(W.id)):Ne(null)},[W]);const rs=async t=>{var r,i;if(!q||parseFloat(q)<=0){alert("Please enter a valid payment amount");return}if((i=(r=P==null?void 0:P.outstandingTerms)==null?void 0:r.find(l=>l.termId===((S==null?void 0:S.id)||(w==null?void 0:w.id))))!=null&&i.balance,!P){alert("Student financial summary is still loading. Please wait a moment...");return}const a=(P==null?void 0:P.grandTotal)||0,s=parseFloat(q);if(a>0&&s>a){alert(`⛔ FEE CEILING ERROR

This payment (₦${x(s)}) exceeds the student's total outstanding balance (₦${x(a)}).

The system is configured to prevent overpayments. Please reduce the amount.`);return}else if(a<=0){alert(`⛔ FEE CEILING ERROR

This student has no outstanding balance (current balance: ₦${x(a)}).

You cannot record a payment on a cleared account.`);return}try{Ee(!0);const l=await D.post("/api/fees/payment",{studentId:t,termId:(S==null?void 0:S.id)||w.id,academicSessionId:(ue==null?void 0:ue.id)||j.id,amount:parseFloat(q),paymentMethod:he,reference:X,notes:ge}),u=await l.json();if(!l.ok)throw new Error(u.error||"Failed to record payment");alert("Payment recorded successfully"),confirm("Would you like to print a receipt?")&&(Fe(u.payment),Ie(W),Re(!0)),pe(""),ie("cash"),le(""),ne(""),ae(null);const c=(h==null?void 0:h.id)||w.id,d=(o==null?void 0:o.id)||j.id;B?await de(d):(await se(c,d),await ce(c,d))}catch(l){console.error("Error recording payment:",l),alert(l.message||"Failed to record payment")}finally{Ee(!1)}},is=async()=>{var r;if(!Ke||!q||parseFloat(q)<=0){alert("Please enter a valid payment amount");return}const t=parseFloat(q),a=Ke.amount||0,s=(r=ee==null?void 0:ee.feeRecords)==null?void 0:r[0];if(s){const l=(s.balance||0)+a-t;if(l<0){alert(`⛔ FEE CEILING ERROR

Changing this payment to ₦${x(t)} would cause an overpayment (Credit: ₦${x(Math.abs(l))}).

Action blocked by System Policy.`);return}}try{Ee(!0);const i=await D.put(`/api/fees/payment/${Ke.id}`,{amount:parseFloat(q),paymentMethod:he,reference:X,notes:ge}),l=await i.json();if(!i.ok)throw new Error(l.error||"Failed to update payment");alert("Payment updated successfully"),await Je(ee);const u=(h==null?void 0:h.id)||w.id,c=(o==null?void 0:o.id)||j.id;B?await de(c):(await se(u,c),await ce(u,c)),xt(null),pe(""),ie("cash"),le(""),ne("")}catch(i){console.error("Error updating payment:",i),alert(i.message||"Failed to update payment")}finally{Ee(!1)}},ls=async t=>{if(confirm("⚠️ Are you sure you want to PERMANENTLY DELETE this payment? This will increase the student's balance and update their arrears. This action cannot be undone."))try{Ee(!0);const a=await D.delete(`/api/fees/payment/${t}`),s=await a.json();if(!a.ok)throw new Error(s.error||"Failed to delete payment");z.success("Payment deleted successfully"),await Je(ee);const r=(h==null?void 0:h.id)||(w==null?void 0:w.id),i=(o==null?void 0:o.id)||(j==null?void 0:j.id);B?await de(i):(await se(r,i),await ce(r,i))}catch(a){console.error("Error deleting payment:",a),z.error(a.message||"Failed to delete payment")}finally{Ee(!1)}},ns=async t=>{if(!(!confirm(`⚠️ EXTREME WARNING: You are about to RESET this student's entire ledger. This will PERMANENTLY DELETE all payment history and fee records for this student. This action cannot be undone.

Type "RESET" to confirm.`)||prompt("Please type RESET to confirm permanent deletion:")!=="RESET"))try{if(!(await D.delete(`/api/fees/student/${t}/reset`)).ok)throw new Error("Reset failed");alert("Student ledger has been completely wiped."),He(null),K?await qe():B?await de((o==null?void 0:o.id)||j.id):(await se((h==null?void 0:h.id)||w.id,(o==null?void 0:o.id)||j.id),await ce((h==null?void 0:h.id)||w.id,(o==null?void 0:o.id)||j.id))}catch(s){alert("Error: "+s.message)}},qt=async t=>{const a=t==="allow",s=a?"Allow":"Restrict";if(confirm(`${s} ${ye.length} selected student(s) for examination?`))try{Q(!0);let r=0,i=0;for(const c of ye)try{const d=a?"/api/fees/clear/":"/api/fees/revoke-clearance/",n=(h==null?void 0:h.id)||w.id,m=(o==null?void 0:o.id)||j.id;await D.post(`${d}${c}`,{termId:n,academicSessionId:m}),r++}catch{i++}alert(`${s}ed ${r} student(s). Failed: ${i}`),et([]);const l=(h==null?void 0:h.id)||w.id,u=(o==null?void 0:o.id)||j.id;await se(l,u),await ce(l,u)}catch(r){console.error("Error in bulk clearance:",r),alert("Failed to process bulk action")}finally{Q(!1)}},Je=async t=>{try{if(!t)return;const a=(h==null?void 0:h.id)||"all",s=(o==null?void 0:o.id)||(j==null?void 0:j.id);if(!s){console.warn("Cannot fetch payment history: No academic session identified.");return}const r=await D.get(`/api/fees/payments/${t.id}?termId=${a}&academicSessionId=${s}`),i=await r.json();r.ok&&Array.isArray(i)?(ht(i),zt(t),tt(!0)):(console.error("Invalid payment history data:",i),ht([]),zt(t),tt(!0),z.error(i.error||"No payment records found or failed to load."))}catch(a){console.error("Error fetching payment history:",a),z.error("Failed to load payment history"),ht([])}},os=t=>{xt(t),pe(t.amount.toString()),ie(t.paymentMethod||"cash"),le(t.reference||""),ne(t.notes||"")},ds=async()=>{if(confirm(`Are you sure you want to send fee payment reminders to all students with outstanding balances for ${w==null?void 0:w.name}?`))try{Q(!0);const t=await D.post("/api/fees/bulk-reminder",{termId:w==null?void 0:w.id,academicSessionId:j==null?void 0:j.id,classId:_||void 0}),a=await t.json();t.ok?alert(a.message||"Reminders are being sent!"):alert(a.error||"Failed to send reminders")}catch(t){console.error("Error sending reminders:",t),alert("Failed to send reminders")}finally{Q(!1)}},Jt=async()=>{const t=h||w,a=o||j;if(!t||!a){alert("Please select a specific term and session to sync, or ensure there is an active term and session.");return}if(confirm(`This will automatically generate missing fee records for all active students for ${t.name} (${a.name}). Standard fees will be applied to non-scholarship students. Proceed?`))try{Q(!0);const s=await D.post("/api/fees/sync-records",{termId:t.id,academicSessionId:a.id,ignoreJoinDate:!k}),r=await s.json();s.ok?(alert(r.message),K?await qe():B?await de(a.id):(await se(t.id,a.id),await ce(t.id,a.id))):alert(r.error||"Sync failed")}catch(s){console.error("Sync error:",s),alert("Failed to sync records")}finally{Q(!1)}},_t=async(t="cumulative",a=null)=>{let s=Array.isArray(me)?me:[];if(a==="scholarship"?(s=(Array.isArray(H)?H:[]).filter(U=>U.isScholarship),t="class"):a&&a!=="all"&&(s=(Array.isArray(H)?H:[]).filter(U=>U.classId===parseInt(a)),t="class"),s.length===0){z.error("No students to export");return}const r=(y==null?void 0:y.schoolName)||"School Name",i=(y==null?void 0:y.schoolAddress)||"",l=(h==null?void 0:h.name)||(w==null?void 0:w.name)||"",u=(o==null?void 0:o.name)||(j==null?void 0:j.name)||"",c=new Fa.Workbook,d=c.addWorksheet("Fee Records");d.mergeCells("A1:H1");const n=d.getCell("A1");n.value=r.toUpperCase(),n.font={name:"Arial",size:16,bold:!0},n.alignment={vertical:"middle",horizontal:"center"},d.mergeCells("A2:H2");const m=d.getCell("A2");m.value=i,m.font={name:"Arial",size:11,bold:!1},m.alignment={vertical:"middle",horizontal:"center"},d.mergeCells("A3:H3");const g=d.getCell("A3");g.value=`FEE REPORT - Term: ${l} | Session: ${u}`,g.font={name:"Arial",size:12,bold:!0},g.alignment={vertical:"middle",horizontal:"center"},d.mergeCells("A4:H4");const C=d.getCell("A4");C.value=`Generated on: ${new Date().toLocaleString()}`,C.font={name:"Arial",size:10,italic:!0},C.alignment={vertical:"middle",horizontal:"center"},d.addRow([]);const v=["S/N","Admission Number","Student Name","Class","Previous Balance","Current Expected","Paid","Total Balance"],F=()=>({top:{style:"thin"},left:{style:"thin"},bottom:{style:"thin"},right:{style:"thin"}}),$=(E,U=!1,V=!1,Z=!1)=>{const L=d.addRow(E);return L.eachCell((I,T)=>{I.border=F(),U?(I.font={bold:!0,color:{argb:"FFFFFFFF"}},I.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF1E40AF"}},I.alignment={horizontal:"center",vertical:"middle"}):Z?(I.font={bold:!0,size:12},I.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FFFCD34D"}}):V&&(I.font={bold:!0},I.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FFF3F4F6"}}),T>=5&&!U&&I.value!=="scholarship"&&typeof I.value=="number"&&(I.numFmt="#,##0.00",!V&&!Z&&(I.alignment={horizontal:"right"}))}),L};if(t==="class"){const E={};s.forEach(I=>{const T=I.classModel?`${I.classModel.name}${I.classModel.arm||""}`:"Unassigned";E[T]||(E[T]=[]),E[T].push(I)});let U=0,V=0,Z=0,L=0;Object.keys(E).sort().forEach(I=>{const T=E[I];d.addRow([]);const ot=d.addRow([`CLASS: ${I}`]);ot.font={bold:!0,size:12,color:{argb:"FF4338CA"}},$(v,!0);let Le=0,De=0,Be=0,Te=0;T.forEach((re,dt)=>{var Aa,Sa,Ea;const te=(Aa=re.feeRecords)==null?void 0:Aa[0],Na=(te==null?void 0:te.openingBalance)||0,ka=(te==null?void 0:te.expectedAmount)||0,Ca=(te==null?void 0:te.paidAmount)||0,$a=(te==null?void 0:te.balance)||0;Le+=Na,De+=ka,Be+=Ca,Te+=$a,$([dt+1,re.admissionNumber||"N/A",`${((Sa=re.user)==null?void 0:Sa.firstName)||""} ${((Ea=re.user)==null?void 0:Ea.lastName)||""}`,I,re.isScholarship?"scholarship":Na,re.isScholarship?"scholarship":ka,re.isScholarship?"scholarship":Ca,re.isScholarship?"scholarship":$a])}),$(["","","",`${I} SUBTOTAL:`,Le,De,Be,Te],!1,!0),U+=Le,V+=De,Z+=Be,L+=Te}),d.addRow([]),$(["","","","GRAND TOTAL:",U,V,Z,L],!1,!1,!0)}else{$(v,!0);let E=0,U=0,V=0,Z=0;s.forEach((L,I)=>{var Te,re,dt;const T=(Te=L.feeRecords)==null?void 0:Te[0],ot=(T==null?void 0:T.openingBalance)||0,Le=(T==null?void 0:T.expectedAmount)||0,De=(T==null?void 0:T.paidAmount)||0,Be=(T==null?void 0:T.balance)||0;E+=ot,U+=Le,V+=De,Z+=Be,$([I+1,L.admissionNumber||"N/A",`${((re=L.user)==null?void 0:re.firstName)||""} ${((dt=L.user)==null?void 0:dt.lastName)||""}`,L.classModel?`${L.classModel.name}${L.classModel.arm||""}`:"N/A",L.isScholarship?"scholarship":ot,L.isScholarship?"scholarship":Le,L.isScholarship?"scholarship":De,L.isScholarship?"scholarship":Be])}),d.addRow([]),$(["","","","TOTAL:",E,U,V,Z],!1,!1,!0)}d.columns=[{width:5},{width:22},{width:35},{width:15},{width:18},{width:18},{width:18},{width:18}];const A=await c.xlsx.writeBuffer();Ra.saveAs(new Blob([A]),`fee-records-${t==="class"?"by-class":"cumulative"}-${l}-${u}.xlsx`)},cs=async()=>{var g,C;if(!ke.length){z.error("No analytics data to export");return}const t=(y==null?void 0:y.schoolName)||"School Name",a=((g=G.find(v=>v.id===parseInt(Ce)))==null?void 0:g.name)||"All Terms",s=((C=J.find(v=>v.id===parseInt($e)))==null?void 0:C.name)||"All Sessions",r=new Fa.Workbook,i=r.addWorksheet("Miscellaneous Fees Report");i.mergeCells("A1:F1");const l=i.getCell("A1");l.value=t.toUpperCase(),l.font={name:"Arial",size:16,bold:!0},l.alignment={vertical:"middle",horizontal:"center"},i.mergeCells("A2:F2");const u=i.getCell("A2");u.value=`MISCELLANEOUS FEES REPORT - Term: ${a} | Session: ${s}`,u.font={name:"Arial",size:12,bold:!0},u.alignment={vertical:"middle",horizontal:"center"},i.mergeCells("A3:F3");const c=i.getCell("A3");c.value=`Generated on: ${new Date().toLocaleString()}`,c.font={name:"Arial",size:10,italic:!0},c.alignment={vertical:"middle",horizontal:"center"},i.addRow([]);const d=()=>({top:{style:"thin"},left:{style:"thin"},bottom:{style:"thin"},right:{style:"thin"}}),n=(v,F=!1,$=!1)=>{const A=i.addRow(v);return A.eachCell((E,U)=>{E.border=d(),F?(E.font={bold:!0,color:{argb:"FFFFFFFF"}},E.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF1E40AF"}},E.alignment={horizontal:"center",vertical:"middle"}):$&&(E.font={bold:!0,size:11},E.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FFFCD34D"}}),!F&&(U===4||U===5)&&typeof E.value=="number"&&(E.numFmt="#,##0.00")}),A};ke.forEach(v=>{i.addRow([]);const F=i.addRow([`FEE: ${v.title.toUpperCase()} (₦${x(v.amount)})`]);F.font={bold:!0,size:12,color:{argb:"FF4338CA"}},n(["Class","Student Name","Admission No","Paid","Balance","Status"],!0),v.classes.forEach($=>{$.students.forEach(A=>{const E=A.balance===0?"Fully Paid":A.totalPaid>0?"Partially Paid":"Pending";n([`${$.name}${$.arm||""}`,A.name,A.admissionNumber,A.totalPaid,A.balance,E])})}),n(["","","SUBTOTALS:",v.totalReceived,v.outstanding,""],!1,!0)}),i.columns=[{width:15},{width:35},{width:22},{width:18},{width:18},{width:18}];const m=await r.xlsx.writeBuffer();Ra.saveAs(new Blob([m]),`miscellaneous-fees-report-${s}-${a}.xlsx`)},ms=t=>{const a=window.open("","_blank"),s=(y==null?void 0:y.primaryColor)||"#0f766e",r=(y==null?void 0:y.schoolName)||"School";a.document.write(`
      <html>
        <head>
          <title>${N(t.title)} - Status Report</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap');
            body { font-family: 'Inter', sans-serif; padding: 40px; color: #1e293b; }
            .header { text-align: center; border-bottom: 2px solid ${s}; padding-bottom: 20px; margin-bottom: 30px; }
            .school-name { font-size: 24px; font-weight: 900; color: ${s}; margin: 0; }
            .report-title { font-size: 18px; font-weight: 700; margin: 10px 0; text-transform: uppercase; }
            .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 30px; }
            .stat-card { padding: 15px; border-radius: 8px; background: #f8fafc; border: 1px solid #e2e8f0; }
            .stat-label { font-size: 10px; font-weight: 700; color: #64748b; text-transform: uppercase; }
            .stat-value { font-size: 16px; font-weight: 900; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th { text-align: left; padding: 12px; background: #f1f5f9; font-size: 11px; text-transform: uppercase; border: 1px solid #e2e8f0; }
            td { padding: 10px; font-size: 12px; border: 1px solid #e2e8f0; }
            .class-header { background: #f8fafc; font-weight: 700; }
            .status-paid { color: #059669; font-weight: 700; }
            .status-pending { color: #dc2626; font-weight: 700; }
            @media print { .no-print { display: none; } }
          </style>
        </head>
        <body>
          <div class="header">
            <h1 class="school-name">${r}</h1>
            <div class="report-title">Miscellaneous Fee Status: ${N(t.title)}</div>
            <div style="font-size: 12px; color: #64748b;">Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}</div>
          </div>

          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-label">Total Expected</div>
              <div class="stat-value">₦${x(t.totalExpected||0)}</div>
            </div>
            <div class="stat-card">
              <div class="stat-label">Total Collected</div>
              <div class="stat-value" style="color: #059669;">₦${x(t.totalReceived||0)}</div>
            </div>
            <div class="stat-card">
              <div class="stat-label">Total Outstanding</div>
              <div class="stat-value" style="color: #dc2626;">₦${x(t.outstanding||0)}</div>
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th>Student Details</th>
                <th>Class</th>
                <th>Admission No</th>
                <th>Amount Paid</th>
                <th>Balance</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${(Array.isArray(t.classes)?t.classes:[]).map(i=>`
                <tr class="class-header">
                  <td colspan="6">${N(i.name)} ${N(i.arm||"")} (${i.students.length} students)</td>
                </tr>
                ${(Array.isArray(i.students)?i.students:[]).map(l=>`
                  <tr>
                    <td>${N(l.name)}</td>
                    <td>${N(i.name)}</td>
                    <td>${N(l.admissionNumber)}</td>
                    <td>₦${x(l.totalPaid)}</td>
                    <td>₦${x(l.balance)}</td>
                    <td class="${l.balance===0?"status-paid":"status-pending"}">
                      ${l.balance===0?"FULLY PAID":l.totalPaid>0?"PARTIAL":"PENDING"}
                    </td>
                  </tr>
                `).join("")}
              `).join("")}
            </tbody>
          </table>
          <script>window.print();<\/script>
        </body>
      </html>
    `),a.document.close()},[jt,Qt]=p.useState(!1),xs=async t=>{if(jt)return;Qt(!0);const a=z.loading("Generating Detailed Report PDF...");try{const s=(y==null?void 0:y.primaryColor)||"#0f766e",r=(y==null?void 0:y.schoolName)||"School",i=`
        <!DOCTYPE html>
        <html>
        <head>
          <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap" rel="stylesheet">
          <style>
            body { font-family: 'Inter', sans-serif; padding: 20px; color: #1e293b; background: white; }
            .report-container { width: 210mm; background: white; }
            .header { text-align: center; border-bottom: 2px solid ${s}; padding-bottom: 20px; margin-bottom: 30px; }
            .school-name { font-size: 24px; font-weight: 900; color: ${s}; margin: 0; }
            .report-title { font-size: 18px; font-weight: 700; margin: 10px 0; text-transform: uppercase; }
            .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 30px; }
            .stat-card { padding: 15px; border-radius: 8px; background: #f8fafc; border: 1px solid #e2e8f0; }
            .stat-label { font-size: 10px; font-weight: 700; color: #64748b; text-transform: uppercase; }
            .stat-value { font-size: 16px; font-weight: 900; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th { text-align: left; padding: 12px; background: #f1f5f9; font-size: 11px; text-transform: uppercase; border: 1px solid #e2e8f0; }
            td { padding: 10px; font-size: 10px; border: 1px solid #e2e8f0; }
            .class-header { background: #f8fafc; font-weight: 700; }
            .status-paid { color: #059669; font-weight: 700; }
            .status-pending { color: #dc2626; font-weight: 700; }
          </style>
        </head>
        <body>
          <div id="detailed-report-capture" class="report-container">
            <div class="header">
              <h1 class="school-name">${r}</h1>
              <div class="report-title">Miscellaneous Fee Status: ${N(t.title)}</div>
              <div style="font-size: 10px; color: #64748b;">Generated on ${new Date().toLocaleDateString()}</div>
            </div>
            <div class="stats-grid">
              <div class="stat-card">
                <div class="stat-label">Total Expected</div>
                <div class="stat-value">₦${x(t.totalExpected||0)}</div>
              </div>
              <div class="stat-card">
                <div class="stat-label">Total Collected</div>
                <div class="stat-value" style="color: #059669;">₦${x(t.totalReceived||0)}</div>
              </div>
              <div class="stat-card">
                <div class="stat-label">Total Outstanding</div>
                <div class="stat-value" style="color: #dc2626;">₦${x(t.outstanding||0)}</div>
              </div>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Class</th>
                  <th>Admission No</th>
                  <th>Paid</th>
                  <th>Balance</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${(Array.isArray(t.classes)?t.classes:[]).map(v=>`
                  <tr class="class-header">
                    <td colspan="6">${N(v.name)} ${N(v.arm||"")}</td>
                  </tr>
                  ${(Array.isArray(v.students)?v.students:[]).map(F=>`
                    <tr>
                      <td>${N(F.name)}</td>
                      <td>${N(v.name)}</td>
                      <td>${N(F.admissionNumber)}</td>
                      <td>₦${x(F.totalPaid)}</td>
                      <td>₦${x(F.balance)}</td>
                      <td class="${F.balance===0?"status-paid":"status-pending"}">
                        ${F.balance===0?"FULLY PAID":F.totalPaid>0?"PARTIAL":"PENDING"}
                      </td>
                    </tr>
                  `).join("")}
                `).join("")}
              </tbody>
            </table>
          </div>
        </body>
        </html>
      `,l=document.createElement("iframe");l.style.position="fixed",l.style.visibility="hidden",document.body.appendChild(l);const u=l.contentWindow.document;u.open(),u.write(i),u.close(),await new Promise(v=>setTimeout(v,2e3));const c=u.getElementById("detailed-report-capture"),d=await kt(c,{scale:2,useCORS:!0}),n=d.toDataURL("image/png"),m=new Ct({orientation:"p",unit:"mm",format:"a4"}),g=210,C=d.height*g/d.width;m.addImage(n,"PNG",0,0,g,C),Nt(m,`DetailedReport-${t.title}-${new Date().getTime()}.pdf`),document.body.removeChild(l),z.success("Report downloaded successfully",{id:a})}catch(s){console.error("PDF Generation failed:",s),z.error("Failed to generate report PDF",{id:a})}finally{Qt(!1)}},ps=(t,a)=>{Fe(t),Ie(a),Re(!0)},me=(Array.isArray(H)?H:[]).filter(t=>{var n,m,g;const a=(n=t.feeRecords)==null?void 0:n[0],s=`${((m=t.user)==null?void 0:m.firstName)||""} ${((g=t.user)==null?void 0:g.lastName)||""} `.toLowerCase(),r=(t.admissionNumber||"").toLowerCase(),i=Mt.toLowerCase(),l=s.includes(i)||r.includes(i),u=pt==="all"||t.classId===parseInt(pt),c=_===null||(_==="scholarship"?t.isScholarship:_==="historical"?!t.classId:t.classId===_),d=Me==="all"||Me==="cleared"&&(a==null?void 0:a.isClearedForExam)||Me==="not-cleared"&&!(a!=null&&a.isClearedForExam)||Me==="owing"&&(a==null?void 0:a.balance)>0||Me==="paid"&&(a==null?void 0:a.balance)===0;return l&&u&&c&&d}),hs=t=>{et(a=>a.includes(t)?a.filter(s=>s!==t):[...a,t])},gs=()=>{ye.length===me.length?et([]):et(me.map(t=>t.id))};return be?e.jsx("div",{className:"flex justify-center items-center h-64",children:e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"}),e.jsx("p",{className:"text-gray-600",children:"Loading fee records..."})]})}):e.jsxs("div",{className:"max-w-7xl mx-auto p-6",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 p-6 bg-gradient-to-br from-slate-900 to-indigo-950 rounded-[32px] text-white shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"}),e.jsxs("div",{className:"relative z-10",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsx("span",{className:"px-2 py-0.5 bg-indigo-500/20 border border-indigo-400/30 rounded text-[10px] font-black uppercase tracking-widest text-indigo-300",children:"Administrative Portal"}),(!(h!=null&&h.isCurrent)||!(o!=null&&o.isCurrent))&&!K&&!B&&e.jsx("span",{className:"px-2 py-0.5 bg-amber-500/20 border border-amber-400/30 rounded text-[10px] font-black uppercase tracking-widest text-amber-300 animate-pulse",children:"Historical Records"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-black tracking-tighter italic uppercase leading-none mb-2",children:"Fee Management"}),e.jsxs("p",{className:"text-indigo-200/60 font-bold flex items-center gap-2",children:[e.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-indigo-400"}),K?"GLOBAL ACADEMIC HISTORY":B?`All Terms of ${o==null?void 0:o.name}`:`${(h==null?void 0:h.name)||(w==null?void 0:w.name)||"Loading..."} - ${(o==null?void 0:o.name)||(j==null?void 0:j.name)||"Session"}`]})]}),e.jsxs("div",{className:"relative z-10 flex flex-wrap gap-4",children:[e.jsxs("div",{className:"p-3 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 text-center min-w-[100px]",children:[e.jsx("span",{className:"text-[9px] font-black text-indigo-300 uppercase tracking-widest block mb-1",children:"School ID"}),e.jsx("span",{className:"text-lg font-black",children:(fe==null?void 0:fe.schoolId)||"N/A"})]}),e.jsxs("div",{className:"p-3 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 text-center min-w-[100px]",children:[e.jsx("span",{className:"text-[9px] font-black text-indigo-300 uppercase tracking-widest block mb-1",children:"Students"}),e.jsx("span",{className:"text-lg font-black",children:H.length})]}),H.length===0&&!be&&!R&&e.jsxs("button",{onClick:Jt,className:"bg-indigo-500 hover:bg-indigo-400 text-white px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-2",children:[e.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"3",d:"M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"})}),"Sync Records"]})]})]}),e.jsxs("div",{className:"flex border-b border-gray-200 mb-6",children:[e.jsx("button",{onClick:()=>Ot("standard"),className:`px-6 py-3 font-bold text-sm uppercase tracking-widest transition-all ${We==="standard"?"border-b-4 border-primary text-primary":"text-gray-400 hover:text-gray-600"}`,children:"Standard Fees"}),e.jsx("button",{onClick:()=>Ot("misc"),className:`px-6 py-3 font-bold text-sm uppercase tracking-widest transition-all ${We==="misc"?"border-b-4 border-primary text-primary":"text-gray-400 hover:text-gray-600"}`,children:"Other Fees"})]}),We==="standard"?e.jsxs(e.Fragment,{children:[!be&&J.length>0&&e.jsxs("div",{style:{background:"white",padding:"20px",borderRadius:"8px",marginBottom:"24px",boxShadow:"0 1px 3px rgba(0,0,0,0.1)"},children:[e.jsxs("h3",{className:"text-lg font-bold text-primary mb-4 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"})}),"View Fee Records"]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end",children:[e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",marginBottom:"5px",fontWeight:"600",fontSize:"14px",color:"#374151"},children:"Academic Session"}),e.jsxs("select",{value:K?"all":(o==null?void 0:o.id)||"",onChange:t=>{if(t.target.value==="all")we(null,null,!0,!0);else{const a=parseInt(t.target.value),s=J.find(r=>r.id===a);if(Ye(s),B)we(null,a,!0,!1);else{const r=G.find(i=>i.academicSessionId===a);r&&we(r.id,a,!1,!1)}}},style:{width:"100%",padding:"10px",border:"1px solid #d1d5db",borderRadius:"6px",fontSize:"14px",backgroundColor:"white",cursor:"pointer"},children:[e.jsx("option",{value:"all",children:"📊 All Sessions (Cumulative)"}),(Array.isArray(J)?J:[]).map(t=>e.jsxs("option",{value:t.id,children:[t.name," ",t.isCurrent?"(Current)":""]},t.id))]})]}),e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",marginBottom:"5px",fontWeight:"600",fontSize:"14px",color:"#374151"},children:"Term"}),e.jsxs("select",{value:B?"all":(h==null?void 0:h.id)||"",onChange:t=>{if(t.target.value==="all")we(null,o.id,!0,!1);else{const a=parseInt(t.target.value);we(a,o.id,!1,!1)}},disabled:K,style:{width:"100%",padding:"10px",border:"1px solid #d1d5db",borderRadius:"6px",fontSize:"14px",backgroundColor:"white",cursor:"pointer"},children:[e.jsx("option",{value:"all",children:"📊 All Terms (Cumulative)"}),(Array.isArray(G)?G:[]).filter(t=>t.academicSessionId===(o==null?void 0:o.id)).map(t=>e.jsxs("option",{value:t.id,children:[t.name," ",t.isCurrent?"(Current)":""]},t.id))]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-xl border-2 border-primary flex flex-col justify-center",children:[e.jsx("div",{className:"text-xs text-emerald-600 font-bold uppercase tracking-wider mb-1",children:"Currently Viewing"}),e.jsx("div",{className:"text-primary font-black text-base",children:B?`${o==null?void 0:o.name} - All Terms`:`${o==null?void 0:o.name} - ${h==null?void 0:h.name} `})]}),e.jsx("div",{children:e.jsxs("button",{onClick:()=>{B?we(null,o.id,!0):we(h.id,o.id,!1)},className:"bg-primary hover:brightness-90 text-white flex items-center gap-2 px-5 py-2.5 rounded-md font-semibold text-sm transition-all",style:{border:"none",cursor:"pointer"},onMouseOver:t=>t.target.style.filter="brightness(0.9)",onMouseOut:t=>t.target.style.filter="brightness(1)",children:[e.jsx("span",{children:"🔄"}),e.jsx("span",{children:"Refresh"})]})})]}),B&&e.jsxs("div",{style:{marginTop:"15px",padding:"12px",background:"#fffbeb",border:"1px solid #fbbf24",borderRadius:"6px",fontSize:"14px",color:"#92400e"},children:["ℹ️ ",e.jsx("strong",{children:"Cumulative View:"})," Showing combined fee records from all terms in ",o==null?void 0:o.name,". Each student shows total expected, paid, and balance across all terms."]})]}),b&&e.jsxs("div",{className:`grid grid-cols-1 md:grid-cols-2 ${!B&&!K?"lg:grid-cols-4":"lg:grid-cols-3"} gap-5 mb-6`,children:[e.jsxs("div",{className:"bg-gradient-to-br from-primary to-primary/90 text-white p-6 rounded-xl shadow-lg",children:[e.jsx("h3",{className:"text-sm font-black uppercase tracking-widest mb-5 opacity-80",children:"Quick Info"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-white/80 text-sm font-medium",children:"📊 Total Students"}),e.jsx("span",{className:"font-black text-xl text-white",children:b.totalStudents})]}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-white/80 text-sm font-medium",children:"💰 Avg. Payment"}),e.jsxs("span",{className:"font-black text-lg text-white",children:["₦",b.totalStudents>0?x(b.totalPaid/b.totalStudents,{minimumFractionDigits:0,maximumFractionDigits:0}):0]})]}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-white/80 text-sm font-medium",children:"✅ Clearance Rate"}),e.jsxs("span",{className:"font-black text-lg text-white",children:[b.totalStudents>0?(b.clearedStudents/b.totalStudents*100).toFixed(1):0,"%"]})]}),e.jsx("div",{className:"pt-3 border-t border-white/20",children:e.jsxs("button",{onClick:()=>Ve(_==="scholarship"?null:"scholarship"),className:`w-full flex items-center justify-between p-2 rounded-lg transition-all ${_==="scholarship"?"bg-white/30 ring-2 ring-white/50":"hover:bg-white/10"}`,children:[e.jsx("span",{className:"text-yellow-200 text-sm font-bold uppercase tracking-tight",children:"🎓 Scholarship Filter"}),e.jsx("span",{className:"font-black text-lg text-white",children:H.filter(t=>t.isScholarship).length})]})})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl shadow-lg p-6 text-white flex flex-col justify-between overflow-hidden",children:[e.jsx("p",{className:"text-sm font-bold text-emerald-100 uppercase tracking-wider mb-2",children:B?"Total Collected (All Terms)":K?"Total Collected (All Sessions)":`Collected (${(h==null?void 0:h.name)||"This Term"})`}),e.jsxs("p",{className:"text-3xl font-black break-words",children:["₦",x(b.totalPaid)]}),e.jsxs("div",{className:"mt-4 pt-3 border-t border-white/20",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"flex-1 bg-white/20 rounded-full h-2",children:e.jsx("div",{className:"bg-white h-2 rounded-full transition-all",style:{width:`${b.totalExpected>0?Math.min(b.totalPaid/b.totalExpected*100,100):0}%`}})}),e.jsxs("span",{className:"text-sm font-black text-emerald-100",children:[b.totalExpected>0?(b.totalPaid/b.totalExpected*100).toFixed(1):0,"%"]})]}),e.jsx("p",{className:"text-[10px] text-emerald-200 mt-1.5 font-bold uppercase tracking-wider",children:B||K?"Cumulative collection across periods":"Collection for this term only — does not include other terms"})]})]}),!B&&!K&&e.jsxs("div",{className:"bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white flex flex-col justify-between overflow-hidden",children:[e.jsx("p",{className:"text-sm font-bold text-orange-100 uppercase tracking-wider mb-2",children:"Term Outstanding"}),e.jsxs("p",{className:"text-3xl font-black break-words",children:["₦",x(b.totalBalance)]}),e.jsx("div",{className:"mt-4 pt-3 border-t border-white/20",children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-orange-100 text-xs font-bold uppercase",children:["For ",(h==null?void 0:h.name)||"Current Term"]}),e.jsxs("span",{className:"font-black text-orange-100 text-sm",children:[b.totalExpected>0?(b.totalBalance/b.totalExpected*100).toFixed(1):0,"%"]})]})})]}),e.jsxs("div",{className:"bg-gradient-to-br from-red-600 to-red-700 rounded-xl shadow-lg p-6 text-white flex flex-col justify-between overflow-hidden",children:[e.jsx("p",{className:"text-sm font-bold text-red-100 uppercase tracking-wider mb-2",children:"Total Outstanding"}),e.jsxs("p",{className:"text-3xl font-black break-words",children:["₦",x(b.grandTotalBalance||b.totalBalance)]}),e.jsx("div",{className:"mt-4 pt-3 border-t border-white/20",children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-red-100 text-xs font-bold uppercase",children:"All History (Grand Total)"}),e.jsx("div",{className:"flex h-2 w-2 rounded-full bg-white animate-pulse"})]})})]})]}),e.jsxs("div",{ref:M,className:"bg-white rounded-lg shadow p-4 mb-6",children:[e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-1",children:"Search"}),e.jsx("input",{type:"text",placeholder:"Search by name or admission number...",value:Mt,onChange:t=>Pa(t.target.value),className:"w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-1",children:"Filter by Class"}),e.jsxs("select",{value:pt,onChange:t=>za(t.target.value),className:"w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent",children:[e.jsx("option",{value:"all",children:"All Classes"}),(Array.isArray(Pe)?Pe:[]).map(t=>e.jsxs("option",{value:t.id,children:[t.name,t.arm||""]},t.id))]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-1",children:"Filter by Status"}),e.jsxs("select",{value:Me,onChange:t=>La(t.target.value),className:"w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent",children:[e.jsx("option",{value:"all",children:"All Status"}),e.jsx("option",{value:"cleared",children:"✅ Access Allowed"}),e.jsx("option",{value:"not-cleared",children:"🚫 Restricted"}),e.jsx("option",{value:"owing",children:"💸 Owing"}),e.jsx("option",{value:"paid",children:"💰 Fully Paid"})]})]}),e.jsxs("div",{className:"flex flex-col",children:[e.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2",children:e.jsx("span",{children:"🛡️ Enrollment Logic"})}),e.jsxs("div",{onClick:()=>je(!k),className:`relative w-full h-10 rounded-lg cursor-pointer transition-all duration-300 flex items-center px-2 gap-3 border ${k?"bg-indigo-600 border-indigo-600 shadow-sm":"bg-gray-100 border-gray-300"}`,children:[e.jsx("div",{className:`w-6 h-6 rounded-md bg-white transition-all duration-300 shadow-md flex items-center justify-center transform ${k?"translate-x-0":"translate-x-[calc(100%-1.5rem)]"}`,style:{marginLeft:k?"0":"auto"},children:k?"✅":"🔓"}),e.jsx("span",{className:`text-[10px] font-bold uppercase tracking-tight flex-1 ${k?"text-white text-left":"text-gray-600 text-right"}`,children:k?"Strict":"Flexible"}),e.jsxs("div",{className:"group relative",children:[e.jsx("span",{className:`text-[10px] ${k?"text-indigo-200":"text-gray-400"}`,children:"ⓘ"}),e.jsx("div",{className:"absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-gray-900 text-white text-[9px] rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 text-center leading-tight",children:k?"Strict: Only students joined before term end are charged":"Flexible: All active students are charged regardless of join date"})]})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-1",children:"View Mode"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:()=>Yt("table"),className:`flex-1 px-3 py-2 rounded-md ${lt==="table"?"bg-primary text-white":"bg-gray-200 text-gray-700"}`,children:"Table"}),e.jsx("button",{onClick:()=>Yt("cards"),className:`flex-1 px-3 py-2 rounded-md ${lt==="cards"?"bg-primary text-white":"bg-gray-200 text-gray-700"}`,children:"Cards"})]})]})]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3",children:[e.jsxs("div",{className:"flex-1 sm:flex-none relative group min-w-[220px]",children:[e.jsxs("select",{onChange:t=>{t.target.value&&(_t("class",t.target.value),t.target.value="")},className:"appearance-none w-full pl-4 pr-12 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-xs sm:text-sm font-bold cursor-pointer outline-none shadow-md transition-all",defaultValue:"",children:[e.jsx("option",{value:"",disabled:!0,children:"📥 Export By Class..."}),e.jsx("option",{value:"all",children:"All Classes"}),(Array.isArray(Pe)?Pe:[]).map(t=>e.jsxs("option",{value:t.id,children:[t.name,t.arm||""]},t.id))]}),e.jsx("div",{className:"pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 border-l border-white/30 pl-2 ml-2",children:e.jsx("svg",{className:"w-5 h-5 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2.5,d:"M19 9l-7 7-7-7"})})})]}),e.jsxs("button",{onClick:()=>_t("cumulative"),className:"flex-1 sm:flex-none px-3 sm:px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold",children:[e.jsx("svg",{className:"w-4 h-4 sm:w-5 sm:h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"})}),"Cumulative"]}),!R&&e.jsxs("button",{onClick:Jt,className:"flex-1 sm:flex-none px-3 sm:px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold",children:[e.jsx("svg",{className:"w-4 h-4 sm:w-5 sm:h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"})}),"Sync"]}),e.jsxs("div",{className:"flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center mt-6 w-full",children:[e.jsxs("div",{className:"flex-1 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 p-4 rounded-2xl flex items-center gap-4 shadow-sm",children:[e.jsx("div",{className:"p-3 bg-blue-600 text-white rounded-xl shadow-lg shrink-0",children:e.jsx("svg",{className:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})})}),e.jsxs("div",{className:"min-w-0",children:[e.jsx("p",{className:"text-[10px] font-black text-blue-600 uppercase tracking-widest mb-0.5",children:"Currently Viewing"}),e.jsx("p",{className:"text-sm font-bold text-blue-900 truncate",children:K?"GLOBAL ACADEMIC HISTORY - ALL SESSIONS":`${(o==null?void 0:o.name)||"Loading..."} - ${B?"All Terms (Cumulative)":(h==null?void 0:h.name)||"Term"}`})]})]}),e.jsxs("button",{onClick:()=>K?qe():B?de(o.id):we(h.id,o.id,!1,!1),className:"bg-primary text-white px-6 py-4 rounded-2xl shadow-lg hover:brightness-95 transition-all active:scale-95 flex items-center justify-center gap-2 font-black uppercase text-xs tracking-widest sm:w-auto w-full",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"})}),"Refresh View"]})]}),K&&e.jsxs("div",{className:"mt-4 p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-3",children:[e.jsx("svg",{className:"w-6 h-6 text-amber-600",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"})}),e.jsx("p",{className:"text-xs font-bold text-amber-800",children:"Showing aggregated fee records from every academic session in history. Each student shows their total expected, paid, and balance across all years."})]}),B&&!K&&e.jsxs("div",{className:"mt-4 p-4 bg-blue-50 border border-blue-200 rounded-xl flex items-center gap-3",children:[e.jsx("svg",{className:"w-6 h-6 text-blue-600",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"})}),e.jsx("p",{className:"text-xs font-bold text-blue-800",children:"Showing cumulative fee records for all terms within the selected academic session. Each student shows their total expected, paid, and balance across all terms."})]}),e.jsx("div",{className:"w-full sm:w-auto flex flex-wrap gap-2",children:ye.length>0&&!R&&e.jsxs(e.Fragment,{children:[e.jsxs("button",{onClick:()=>qt("allow"),className:"flex-1 sm:flex-none px-3 sm:px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 flex items-center justify-center gap-2 text-xs font-bold",children:["✅ Allow (",ye.length,")"]}),e.jsxs("button",{onClick:()=>qt("restrict"),className:"flex-1 sm:flex-none px-3 sm:px-4 py-2 bg-amber-600 text-white rounded-md hover:bg-amber-700 flex items-center justify-center gap-2 text-xs font-bold",children:["🚫 Restrict (",ye.length,")"]})]})}),!R&&e.jsxs("button",{onClick:ds,className:"w-full sm:w-auto px-4 py-2.5 bg-orange-600 text-white rounded-md hover:bg-orange-700 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold shadow-lg",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"})}),"Send Fee Reminders"]})]}),e.jsxs("div",{className:"mt-4 text-[10px] sm:text-xs text-gray-400 font-bold uppercase tracking-widest text-center sm:text-left",children:["Showing ",me.length," of ",H.length," students"]})]}),e.jsxs("div",{className:"bg-white rounded-lg shadow-lg p-6 mb-6",children:[e.jsxs("div",{className:"flex justify-between items-center mb-4",children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900",children:"📚 Navigate by Class"}),_!==null&&e.jsxs("button",{onClick:()=>Ve(null),className:"px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 flex items-center gap-2",children:[e.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M10 19l-7-7m0 0l7-7m-7 7h18"})}),"View All Classes"]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",children:[e.jsxs("button",{onClick:()=>Ve(null),className:`p-5 rounded-xl border-2 transition-all transform hover:scale-105 hover:shadow-lg text-left ${_===null?"border-primary bg-primary/5 shadow-md":"border-gray-200 bg-white hover:border-primary/50"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-gray-900",children:"All Classes"}),_===null&&e.jsx("svg",{className:"w-6 h-6 text-primary",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",clipRule:"evenodd"})})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-sm",children:[e.jsx("span",{className:"text-gray-500",children:"Students:"}),e.jsx("span",{className:"font-bold text-gray-900",children:H.length})]}),e.jsxs("div",{className:"flex justify-between text-sm",children:[e.jsx("span",{className:"text-gray-500",children:"Expected:"}),e.jsxs("span",{className:"font-bold text-blue-600",children:["₦",x((b==null?void 0:b.totalExpected)||0)]})]}),e.jsxs("div",{className:"flex justify-between text-sm",children:[e.jsx("span",{className:"text-gray-500",children:"Collected:"}),e.jsxs("span",{className:"font-bold text-green-600",children:["₦",x((b==null?void 0:b.totalPaid)||0)]})]}),e.jsxs("div",{className:"flex justify-between text-sm",children:[e.jsx("span",{className:"text-gray-500",children:"Balance:"}),e.jsxs("span",{className:"font-bold text-red-600",children:["₦",x((b==null?void 0:b.totalBalance)||0)]})]}),e.jsxs("div",{className:"mt-4 pt-4 border-t border-gray-100",children:[e.jsx("div",{className:"w-full bg-gray-100 rounded-full h-1.5",children:e.jsx("div",{className:"bg-gradient-to-r from-green-500 to-primary h-1.5 rounded-full transition-all",style:{width:`${(b==null?void 0:b.totalExpected)>0?b.totalPaid/b.totalExpected*100:0}%`}})}),e.jsxs("p",{className:"text-[10px] text-gray-400 mt-1.5 text-center font-medium",children:[(b==null?void 0:b.totalExpected)>0?(b.totalPaid/b.totalExpected*100).toFixed(1):0,"% overall collection"]})]})]})]}),Object.values(Pt||{}).map(t=>e.jsxs("button",{onClick:()=>Ve(t.classId),className:`p-5 rounded-xl border-2 transition-all transform hover:scale-105 hover:shadow-lg text-left ${_===t.classId?"border-primary bg-primary/5 shadow-md":"border-gray-200 bg-white hover:border-primary/50"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-gray-900",children:t.className}),_===t.classId&&e.jsx("svg",{className:"w-6 h-6 text-primary",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",clipRule:"evenodd"})})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-sm",children:[e.jsx("span",{className:"text-gray-500",children:"Students:"}),e.jsx("span",{className:"font-bold text-gray-900",children:t.totalStudents})]}),e.jsxs("div",{className:"flex justify-between text-sm",children:[e.jsx("span",{className:"text-gray-500 font-medium",children:"Expected (Term):"}),e.jsxs("span",{className:"font-black text-blue-600 tracking-tight",children:["₦",x(t.totalExpected)]})]}),e.jsxs("div",{className:"flex justify-between text-sm",children:[e.jsx("span",{className:"text-gray-500 font-medium",children:"Collected (Term):"}),e.jsxs("span",{className:"font-black text-emerald-600 tracking-tight",children:["₦",x(t.totalPaid)]})]}),e.jsxs("div",{className:"flex justify-between text-sm pt-1 border-t border-dashed border-gray-100",children:[e.jsx("span",{className:"text-gray-400 italic text-[11px]",children:"Previous Arrears:"}),e.jsxs("span",{className:"font-bold text-gray-400 text-[11px]",children:["₦",x(t.totalArrears||0)]})]}),e.jsxs("div",{className:"flex justify-between text-sm pt-1 mt-1 border-t-2 border-gray-100",children:[e.jsx("span",{className:"text-gray-900 font-black uppercase text-[10px]",children:"Total Balance:"}),e.jsxs("span",{className:"font-black text-red-600 tracking-tight",children:["₦",x(t.totalBalance)]})]}),e.jsxs("div",{className:"mt-3 pt-3 border-t border-gray-100",children:[e.jsxs("div",{className:"flex justify-between text-xs font-medium",children:[e.jsx("span",{className:"text-gray-400 uppercase tracking-tighter",children:"Allowed:"}),e.jsx("span",{className:"font-bold text-indigo-600",children:t.clearedStudents})]}),e.jsxs("div",{className:"flex justify-between text-xs font-medium mt-1",children:[e.jsx("span",{className:"text-gray-400 uppercase tracking-tighter",children:"Restricted:"}),e.jsx("span",{className:"font-bold text-amber-600",children:t.unclearedStudents})]})]}),e.jsxs("div",{className:"mt-3",children:[e.jsx("div",{className:"w-full bg-gray-100 rounded-full h-1.5",children:e.jsx("div",{className:"bg-gradient-to-r from-green-500 to-primary h-1.5 rounded-full transition-all",style:{width:`${t.totalExpected>0?t.totalPaid/t.totalExpected*100:0}%`}})}),e.jsxs("p",{className:"text-[10px] text-gray-400 mt-1.5 text-center font-medium",children:[t.totalExpected>0?(t.totalPaid/t.totalExpected*100).toFixed(1):0,"% collected"]})]})]})]},t.classId))]}),_!==null&&e.jsx("div",{className:"mt-4 p-4 bg-primary/5 border border-primary/20 rounded-lg",children:e.jsxs("p",{className:"text-sm text-primary",children:[e.jsx("strong",{children:"📌 Viewing:"})," ",_==="scholarship"?"Scholarship Students":((Kt=Object.values(Pt).find(t=>t.classId===_))==null?void 0:Kt.className)||"Selected Class"," - Showing ",me.length," student(s)"]})})]}),lt==="table"&&e.jsx("div",{className:"bg-white rounded-lg shadow overflow-hidden",children:e.jsx("div",{className:"overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0 relative",children:e.jsxs("table",{className:"min-w-full divide-y divide-gray-200",children:[e.jsx("thead",{className:"bg-gray-50 sticky top-0 z-10",children:e.jsxs("tr",{children:[e.jsx("th",{className:"px-3 py-3 text-left",children:e.jsx("input",{type:"checkbox",checked:ye.length===me.length&&me.length>0,onChange:gs,className:"rounded border-gray-300 text-primary focus:ring-primary"})}),e.jsx("th",{className:"px-3 py-3 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest",children:"Student"}),e.jsx("th",{className:"px-3 py-3 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest",children:"Class"}),e.jsx("th",{className:"px-3 py-3 text-right text-[10px] font-black text-gray-400 uppercase tracking-widest",children:"Prev. Balance"}),e.jsx("th",{className:"px-3 py-3 text-right text-[10px] font-black text-gray-400 uppercase tracking-widest",children:"Current Expected"}),e.jsx("th",{className:"px-3 py-3 text-right text-[10px] font-black text-gray-400 uppercase tracking-widest",children:"Paid"}),e.jsx("th",{className:"px-3 py-3 text-right text-[10px] font-black text-red-500 uppercase tracking-widest bg-red-50/50",children:"Total Balance"}),e.jsx("th",{className:"px-3 py-3 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest",children:"Actions"})]})}),e.jsx("tbody",{className:"bg-white divide-y divide-gray-200",children:me.map(t=>{var l,u,c,d,n,m,g,C;const a=t.feeRecords[0],s=(a==null?void 0:a.openingBalance)||0,r=(a==null?void 0:a.expectedAmount)||0,i=(a==null?void 0:a.paidAmount)||0;return e.jsxs("tr",{className:`hover:bg-gray-50 ${t.isScholarship?"bg-emerald-50/30":""}`,children:[e.jsx("td",{className:"px-3 py-4 border-b border-gray-100",children:e.jsx("input",{type:"checkbox",checked:ye.includes(t.id),onChange:()=>hs(t.id),className:"rounded border-gray-300 text-primary focus:ring-primary"})}),e.jsx("td",{className:"px-3 py-4 border-b border-gray-100",children:e.jsxs("div",{className:"min-w-[140px]",children:[e.jsxs("div",{className:"font-bold text-gray-900 leading-tight",children:[((l=t.user)==null?void 0:l.firstName)||""," ",((u=t.user)==null?void 0:u.lastName)||""," ",t.middleName||""]}),e.jsx("div",{className:"text-[10px] text-gray-400 font-medium",children:t.admissionNumber})]})}),e.jsx("td",{className:"px-3 py-4 text-xs font-semibold text-gray-700 border-b border-gray-100",children:t.classModel?`${t.classModel.name}${t.classModel.arm||""}`:"N/A"}),t.isScholarship?e.jsxs(e.Fragment,{children:[e.jsx("td",{colSpan:"4",className:"px-3 py-4 text-[11px] font-black text-center border-b border-gray-100 text-emerald-600 uppercase tracking-widest italic bg-emerald-50/50",children:"🎓 SCHOLARSHIP"}),e.jsx("td",{className:"px-3 py-4 border-b border-gray-100",children:e.jsxs("div",{className:"flex gap-1.5",children:[e.jsx("button",{onClick:()=>{It(t),Rt(!0)},className:"flex-1 bg-emerald-600 text-white hover:bg-emerald-700 px-2 py-1 rounded text-[10px] font-black uppercase tracking-tighter shadow-sm transition-all",children:"🖨️ Print Card"}),!R&&e.jsx("button",{onClick:()=>yt(t),className:"bg-gray-100 text-gray-600 hover:bg-gray-200 px-2 py-1 rounded text-[10px] font-black transition-all flex-none aspect-square w-7 flex items-center justify-center",title:"Adjust settings",children:"⚙️"})]})})]}):e.jsxs(e.Fragment,{children:[e.jsx("td",{className:"px-3 py-4 text-xs font-bold text-right border-b border-gray-100",children:e.jsxs("span",{className:s>0?"text-red-500":"text-gray-400",children:["₦",x(s)]})}),e.jsxs("td",{className:"px-3 py-4 text-xs font-bold text-gray-900 text-right border-b border-gray-100",children:["₦",x(r)]}),e.jsxs("td",{className:"px-3 py-4 text-xs font-black text-green-600 text-right border-b border-gray-100",children:["₦",x(i)]}),e.jsx("td",{className:"px-3 py-4 text-xs font-black text-right border-b border-gray-100 bg-red-50/20",children:e.jsxs("span",{className:((c=t.feeRecords[0])==null?void 0:c.balance)>0?"text-red-700":((d=t.feeRecords[0])==null?void 0:d.balance)<0?"text-emerald-700":"text-gray-400",children:["₦",x(((n=t.feeRecords[0])==null?void 0:n.balance)||0)]})}),e.jsx("td",{className:"px-3 py-4 border-b border-gray-100",children:e.jsxs("div",{className:"flex flex-wrap gap-1.5 min-w-[160px]",children:[!R&&e.jsx("button",{onClick:()=>ae(t),className:"bg-primary/10 text-primary hover:bg-primary hover:text-white px-2 py-1 rounded text-[10px] font-black uppercase tracking-tighter transition-all",children:"💰 Pay"}),e.jsxs("button",{onClick:()=>Je(t),className:"bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white px-2 py-1 rounded text-[10px] font-black uppercase tracking-tighter transition-all",children:["🕒 ",R?"View Records":"Edit Records"]}),e.jsx("button",{onClick:()=>{Ie(t),Fe(null),Re(!0)},className:"bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white px-2 py-1 rounded text-[10px] font-black uppercase tracking-tighter transition-all",children:"🖨️ Receipt"}),!R&&e.jsx("button",{onClick:()=>yt(t),className:"bg-orange-50 text-orange-600 hover:bg-orange-600 hover:text-white px-2 py-1 rounded text-[10px] font-black uppercase tracking-tighter transition-all",children:"⚙️ Adjust"}),e.jsxs("a",{href:`https://wa.me/${((m=t.parentGuardianPhone)==null?void 0:m.replace(/\D/g,""))||""}?text=${encodeURIComponent(`Hello ${t.parentGuardianName}, this is a friendly reminder from ${y.schoolName} regarding the outstanding fees for ${(g=t.user)==null?void 0:g.firstName} (${t.admissionNumber}). The current balance is ₦${x(((C=t.feeRecords[0])==null?void 0:C.balance)||0)}. Please kindly make payments at your earliest convenience. Thank you.`)}`,target:"_blank",rel:"noopener noreferrer",className:"bg-green-50 text-green-600 hover:bg-green-600 hover:text-white px-2 py-1 rounded text-[10px] font-black uppercase tracking-tighter transition-all flex items-center gap-1",children:[e.jsx("span",{children:"📱"})," WhatsApp"]})]})})]})]},t.id)})})]})})}),lt==="cards"&&e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4",children:me.map(t=>{var d,n,m,g,C,v,F,$,A,E,U,V,Z,L,I;const a=t.feeRecords[0],s=(a==null?void 0:a.openingBalance)||0,r=(a==null?void 0:a.expectedAmount)||0,i=(a==null?void 0:a.paidAmount)||0,l=r-i,u=s+r,c=u>0?Math.min(i/u*100,100):0;return t.isScholarship?e.jsxs("div",{className:"rounded-2xl overflow-hidden shadow-lg border border-emerald-200 bg-gradient-to-br from-emerald-500 to-teal-700 text-white p-5 relative",children:[e.jsx("div",{className:"absolute top-0 right-0 -mr-6 -mt-6 w-24 h-24 rounded-full bg-white/10 blur-2xl"}),e.jsxs("div",{className:"flex items-center gap-3 mb-3",children:[e.jsxs("div",{className:"w-10 h-10 rounded-full bg-white/20 border border-white/30 flex items-center justify-center font-black text-sm",children:[(n=(d=t.user)==null?void 0:d.firstName)==null?void 0:n[0],(g=(m=t.user)==null?void 0:m.lastName)==null?void 0:g[0]]}),e.jsxs("div",{className:"flex-1 min-w-0",children:[e.jsxs("p",{className:"font-black text-sm truncate",children:[((C=t.user)==null?void 0:C.firstName)||""," ",((v=t.user)==null?void 0:v.lastName)||""," ",t.middleName||""]}),e.jsx("p",{className:"text-emerald-100 text-xs font-medium",children:t.admissionNumber})]}),e.jsx("span",{className:"px-2 py-0.5 bg-yellow-400 text-yellow-900 text-[9px] font-black uppercase rounded-sm",children:"Scholar"})]}),e.jsx("p",{className:"text-sm font-bold text-emerald-100",children:t.classModel?`${t.classModel.name}${t.classModel.arm||""}`:"N/A"}),e.jsx("p",{className:"text-xs text-emerald-200 mt-2 italic",children:"Full scholarship — fees waived"}),e.jsxs("div",{className:"flex gap-2 mt-4 pt-3 border-t border-white/20",children:[e.jsx("button",{onClick:()=>Je(t),className:"flex-1 bg-white/20 hover:bg-white/30 text-white text-xs font-bold py-1.5 rounded-lg transition-all",children:R?"View Records":"Edit Records"}),e.jsx("button",{onClick:()=>{Ie(t),Fe(null),Re(!0)},className:"flex-1 bg-white/20 hover:bg-white/30 text-white text-xs font-bold py-1.5 rounded-lg transition-all",children:"Receipt"})]})]},t.id):e.jsxs("div",{className:"rounded-2xl overflow-hidden shadow-md border border-gray-100 bg-white hover:shadow-lg transition-all",children:[e.jsxs("div",{className:"p-4 border-b border-gray-50",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:"w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center font-black text-primary text-sm",children:[($=(F=t.user)==null?void 0:F.firstName)==null?void 0:$[0],(E=(A=t.user)==null?void 0:A.lastName)==null?void 0:E[0]]}),e.jsxs("div",{className:"flex-1 min-w-0",children:[e.jsxs("p",{className:"font-bold text-gray-900 text-sm truncate",children:[((U=t.user)==null?void 0:U.firstName)||""," ",((V=t.user)==null?void 0:V.lastName)||""," ",t.middleName||""]}),e.jsx("p",{className:"text-gray-400 text-xs font-medium",children:t.admissionNumber})]}),e.jsx("span",{className:`px-2 py-1 rounded-lg text-[10px] font-black uppercase ${l<=0?"bg-green-100 text-green-700":"bg-red-100 text-red-700"}`,children:l<=0?"Cleared":"Owing"})]}),e.jsx("p",{className:"text-xs font-semibold text-gray-500 mt-2 ml-[52px]",children:t.classModel?`${t.classModel.name}${t.classModel.arm||""}`:"N/A"})]}),e.jsxs("div",{className:"p-4 space-y-3",children:[e.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[e.jsxs("div",{className:"bg-gray-50 rounded-lg p-2.5 text-center",children:[e.jsx("p",{className:"text-[10px] font-bold text-gray-400 uppercase",children:"Prev. Balance"}),e.jsxs("p",{className:"text-sm font-black text-gray-700",children:["₦",x(s)]})]}),e.jsxs("div",{className:"bg-blue-50 rounded-lg p-2.5 text-center",children:[e.jsx("p",{className:"text-[10px] font-bold text-blue-400 uppercase",children:"Expected"}),e.jsxs("p",{className:"text-sm font-black text-blue-700",children:["₦",x(r)]})]}),e.jsxs("div",{className:"bg-green-50 rounded-lg p-2.5 text-center",children:[e.jsx("p",{className:"text-[10px] font-bold text-green-500 uppercase",children:"Paid"}),e.jsxs("p",{className:"text-sm font-black text-green-700",children:["₦",x(i)]})]}),e.jsxs("div",{className:`rounded-lg p-2.5 text-center ${l>0?"bg-red-50":"bg-emerald-50"}`,children:[e.jsx("p",{className:`text-[10px] font-bold uppercase ${l>0?"text-red-400":"text-emerald-400"}`,children:"Balance"}),e.jsxs("p",{className:`text-sm font-black ${l>0?"text-red-700":"text-emerald-700"}`,children:["₦",x(l)]})]})]}),e.jsxs("div",{children:[e.jsx("div",{className:"w-full bg-gray-100 rounded-full h-2",children:e.jsx("div",{className:`h-2 rounded-full transition-all ${c>=100?"bg-emerald-500":c>=50?"bg-blue-500":"bg-amber-500"}`,style:{width:`${c}%`}})}),e.jsxs("p",{className:"text-[10px] text-gray-400 font-bold mt-1 text-center",children:[c.toFixed(1),"% paid"]})]})]}),e.jsxs("div",{className:"px-4 pb-4 flex flex-wrap gap-2",children:[!R&&e.jsx("button",{onClick:()=>ae(t),className:"flex-1 min-w-[70px] bg-primary/10 text-primary hover:bg-primary hover:text-white text-[10px] font-black uppercase py-2 rounded-lg transition-all tracking-tighter",children:"Pay"}),e.jsx("button",{onClick:()=>Je(t),className:"flex-1 min-w-[70px] bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white text-[10px] font-black uppercase py-2 rounded-lg transition-all tracking-tighter",children:R?"Records":"Edit"}),e.jsx("button",{onClick:()=>{Ie(t),Fe(null),Re(!0)},className:"flex-1 min-w-[70px] bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white text-[10px] font-black uppercase py-2 rounded-lg transition-all tracking-tighter",children:"Receipt"}),!R&&e.jsx("button",{onClick:()=>yt(t),className:"flex-1 min-w-[70px] bg-orange-50 text-orange-600 hover:bg-orange-600 hover:text-white text-[10px] font-black uppercase py-2 rounded-lg transition-all tracking-tighter",children:"Adjust"}),e.jsxs("a",{href:`https://wa.me/${((Z=t.parentGuardianPhone)==null?void 0:Z.replace(/\D/g,""))||""}?text=${encodeURIComponent(`Hello ${t.parentGuardianName}, this is a friendly reminder from ${y.schoolName} regarding the outstanding fees for ${(L=t.user)==null?void 0:L.firstName} (${t.admissionNumber}). The current balance is ₦${x(((I=t.feeRecords[0])==null?void 0:I.balance)||0)}. Please kindly make payments at your earliest convenience. Thank you.`)}`,target:"_blank",rel:"noopener noreferrer",className:"flex-1 min-w-[70px] bg-green-50 text-green-600 hover:bg-green-600 hover:text-white text-[10px] font-black uppercase py-2 rounded-lg transition-all tracking-tighter text-center flex items-center justify-center gap-1",children:[e.jsx("span",{children:"📱"})," WA"]})]})]},t.id)})})]}):e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-white p-4 rounded-xl shadow-md border border-gray-100 flex flex-wrap gap-4 items-end",children:[e.jsxs("div",{className:"flex-1 min-w-[200px]",children:[e.jsx("label",{className:"block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 ml-1",children:"Academic Session"}),e.jsxs("select",{value:$e||"",onChange:t=>Ht(t.target.value||null),className:"w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-4 focus:ring-primary/5 outline-none transition-all",children:[e.jsx("option",{value:"",children:"All Sessions"}),(Array.isArray(J)?J:[]).map(t=>e.jsx("option",{value:t.id,children:t.name},t.id))]})]}),e.jsxs("div",{className:"flex-1 min-w-[200px]",children:[e.jsx("label",{className:"block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 ml-1",children:"Term"}),e.jsxs("select",{value:Ce||"",onChange:t=>Ut(t.target.value||null),className:"w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-4 focus:ring-primary/5 outline-none transition-all",children:[e.jsx("option",{value:"",children:"All Terms"}),(Array.isArray(G)?G:[]).map(t=>e.jsx("option",{value:t.id,children:t.name},t.id))]})]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsxs("button",{onClick:cs,className:"px-4 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-indigo-700 transition-all",title:"Export to Excel/CSV",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"})}),"Export"]}),e.jsx("button",{onClick:()=>{Ae(t=>({...t,sessionId:$e||"",termId:Ce||""})),it(!0)},className:"px-6 py-2.5 bg-primary text-white rounded-xl font-black text-sm uppercase tracking-widest shadow-lg shadow-primary/20 hover:brightness-95 active:scale-95 transition-all",children:"+ Create Fee Structure"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-500",children:[e.jsx("p",{className:"text-xs font-black text-gray-400 uppercase tracking-widest mb-1",children:"Total Expected"}),e.jsxs("p",{className:"text-2xl font-black text-gray-900",children:["₦",x(ke.reduce((t,a)=>t+(a.totalExpected||0),0))]})]}),e.jsxs("div",{className:"bg-white p-6 rounded-xl shadow-md border-l-4 border-green-500",children:[e.jsx("p",{className:"text-xs font-black text-gray-400 uppercase tracking-widest mb-1",children:"Total Received"}),e.jsxs("p",{className:"text-2xl font-black text-green-600",children:["₦",x(ke.reduce((t,a)=>t+(a.totalReceived||0),0))]})]}),e.jsxs("div",{className:"bg-white p-6 rounded-xl shadow-md border-l-4 border-red-500",children:[e.jsx("p",{className:"text-xs font-black text-gray-400 uppercase tracking-widest mb-1",children:"Total Outstanding"}),e.jsxs("p",{className:"text-2xl font-black text-red-600",children:["₦",x(ke.reduce((t,a)=>t+(a.outstanding||0),0))]})]})]}),ut?e.jsx("div",{className:"flex justify-center py-12",children:e.jsx("div",{className:"animate-spin rounded-full h-12 w-12 border-b-2 border-primary"})}):e.jsx("div",{className:"space-y-4",children:(Array.isArray(ke)?ke:[]).map(t=>e.jsxs("div",{className:"bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100",children:[e.jsxs("div",{onClick:()=>Ga(ft===t.id?null:t.id),className:"p-6 flex justify-between items-center cursor-pointer hover:bg-gray-50 bg-gradient-to-r from-gray-50 to-white",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-black text-gray-900",children:t.title}),e.jsxs("div",{className:"flex gap-4 mt-1",children:[e.jsxs("span",{className:"text-xs font-bold text-gray-500 uppercase tracking-tighter",children:["Amount: ₦",x(t.amount)]}),e.jsx("span",{className:`text-[10px] font-black px-2 py-0.5 rounded-full uppercase ${t.isCompulsory?"bg-red-100 text-red-700":"bg-blue-100 text-blue-700"}`,children:t.isCompulsory?"Compulsory":"Optional"})]})]}),e.jsxs("div",{className:"flex items-center gap-8",children:[e.jsxs("div",{className:"text-right hidden md:block",children:[e.jsx("p",{className:"text-[10px] font-black text-gray-400 uppercase tracking-widest",children:"Outstanding"}),e.jsxs("p",{className:"text-lg font-black text-red-600",children:["₦",x(t.outstanding)]})]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsxs("button",{onClick:a=>{a.stopPropagation(),xs(t)},disabled:jt,className:"p-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-lg transition-colors flex items-center gap-1",title:"Download PDF Report",children:[jt?e.jsx("div",{className:"w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"}):e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"})}),e.jsx("span",{className:"text-[10px] font-black uppercase hidden sm:inline",children:"Report"})]}),e.jsx("button",{onClick:a=>{a.stopPropagation(),ms(t)},className:"p-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg transition-colors",title:"Print Fee Report",children:e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2-2h10a2 2 0 002 2v4"})})})]}),e.jsx("svg",{className:`w-6 h-6 transform transition-transform ${ft===t.id?"rotate-180":""}`,fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 9l-7 7-7-7"})})]})]}),ft===t.id&&e.jsx("div",{className:"p-6 bg-gray-50 border-t border-gray-100 space-y-4",children:(Array.isArray(t.classes)?t.classes:[]).map(a=>e.jsxs("div",{className:"bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden",children:[e.jsxs("button",{onClick:()=>Ya(bt===`${t.id}-${a.id}`?null:`${t.id}-${a.id}`),className:"w-full p-4 flex justify-between items-center hover:bg-gray-50 transition-colors",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-black text-xs",children:a.students.length}),e.jsxs("span",{className:"font-bold text-gray-800",children:[a.name," ",a.arm]})]}),e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsxs("div",{className:"text-right text-xs",children:[e.jsx("span",{className:"text-gray-400 font-medium",children:"Collection: "}),e.jsxs("span",{className:"font-bold text-green-600",children:["₦",x(a.totalReceived)]})]}),e.jsx("svg",{className:`w-4 h-4 transform transition-transform ${bt===`${t.id}-${a.id}`?"rotate-180":""}`,fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 9l-7 7-7-7"})})]})]}),bt===`${t.id}-${a.id}`&&e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"min-w-full divide-y divide-gray-100",children:[e.jsx("thead",{className:"bg-gray-50",children:e.jsxs("tr",{children:[e.jsx("th",{className:"px-6 py-3 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest",children:"Student"}),e.jsx("th",{className:"px-6 py-3 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest",children:"Paid"}),e.jsx("th",{className:"px-6 py-3 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest",children:"Balance"}),e.jsx("th",{className:"px-6 py-3 text-right text-[10px] font-black text-gray-400 uppercase tracking-widest",children:"Actions"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-100",children:(Array.isArray(a.students)?a.students:[]).map(s=>e.jsxs("tr",{className:"hover:bg-gray-50 transition-colors",children:[e.jsxs("td",{className:"px-6 py-4",children:[e.jsx("div",{className:"font-bold text-gray-900",children:s.name}),e.jsx("div",{className:"text-[10px] text-gray-400 font-medium",children:s.admissionNumber})]}),e.jsxs("td",{className:"px-6 py-4 font-bold text-green-600 text-sm",children:["₦",x(s.totalPaid)]}),e.jsxs("td",{className:"px-6 py-4 font-bold text-red-600 text-sm",children:["₦",x(s.balance)]}),e.jsx("td",{className:"px-6 py-4 text-right",children:e.jsxs("div",{className:"flex justify-end gap-2",children:[!R&&e.jsx("button",{onClick:()=>{rt({student:s,fee:t}),Ge({...oe,amount:s.balance})},className:"px-3 py-1 bg-primary text-white text-[10px] font-black uppercase rounded-lg hover:brightness-90",children:"Update"}),s.payments.length>0&&e.jsxs("div",{className:"relative group",children:[e.jsxs("button",{className:"px-3 py-1 bg-gray-100 text-gray-600 text-[10px] font-black uppercase rounded-lg hover:bg-gray-200 flex items-center gap-1",children:["Receipts (",s.payments.length,")",e.jsx("span",{children:"▼"})]}),e.jsxs("div",{className:"absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-xl shadow-xl z-50 hidden group-hover:block animate-in fade-in slide-in-from-top-1 duration-200",children:[e.jsx("div",{className:"p-2 border-b border-gray-100 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center",children:"Select Payment"}),e.jsx("div",{className:"max-h-48 overflow-y-auto",children:(Array.isArray(s.payments)?s.payments:[]).map((r,i)=>e.jsxs("div",{className:"w-full hover:bg-primary/5 transition-colors border-b border-gray-50 flex items-center pr-2",children:[e.jsxs("button",{onClick:()=>ts(r.id),className:"flex-1 text-left px-4 py-3 flex flex-col gap-0.5",children:[e.jsxs("span",{className:"text-[10px] font-black text-primary uppercase",children:["Payment #",s.payments.length-i]}),e.jsxs("div",{className:"flex justify-between items-center text-xs",children:[e.jsxs("span",{className:"font-bold text-gray-900",children:["₦",x(r.amount)]}),e.jsx("span",{className:"text-gray-400 font-medium",children:new Date(r.paymentDate).toLocaleDateString()})]})]}),e.jsx("button",{onClick:()=>es(r.id),className:"p-2 text-gray-400 hover:text-primary transition-colors",title:"Print (Alternative)",children:e.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"})})})]},r.id))})]})]})]})})]},s.id))})]})})]},a.id))})]},t.id))})]}),W&&e.jsx("div",{className:"fixed inset-0 bg-gray-600 bg-opacity-75 overflow-y-auto h-full w-full flex justify-center items-end sm:items-center z-50 p-0 pb-24 sm:p-4",children:e.jsxs("div",{className:"bg-white rounded-t-2xl sm:rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] sm:max-h-[85vh] flex flex-col transform transition-all",children:[e.jsxs("div",{className:"flex justify-between items-center p-4 border-b border-gray-100 shrink-0",children:[e.jsx("h2",{className:"text-lg font-black text-gray-900 uppercase tracking-tight",children:"Record Payment"}),e.jsx("button",{onClick:()=>ae(null),className:"p-2 hover:bg-gray-100 rounded-full transition-colors",children:e.jsx("svg",{className:"w-6 h-6 text-gray-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),e.jsxs("div",{className:"p-4 sm:p-6 overflow-y-auto flex-1",children:[e.jsxs("div",{className:"mb-6 p-4 bg-primary/5 rounded-2xl border border-primary/10",children:[e.jsx("p",{className:"text-[10px] font-black uppercase tracking-widest text-primary/60 mb-1",children:"Student Details"}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:"w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-black text-primary text-lg",children:[(Vt=(Zt=W.user)==null?void 0:Zt.firstName)==null?void 0:Vt[0],(ta=(ea=W.user)==null?void 0:ea.lastName)==null?void 0:ta[0]]}),e.jsxs("div",{className:"flex-1 min-w-0",children:[e.jsxs("p",{className:"font-black text-gray-900 text-base truncate leading-tight",children:[((aa=W.user)==null?void 0:aa.firstName)||""," ",((sa=W.user)==null?void 0:sa.lastName)||""]}),e.jsxs("p",{className:"text-gray-400 text-xs font-bold uppercase tracking-tighter",children:[W.admissionNumber," • ",((ra=W.classModel)==null?void 0:ra.name)||"N/A"]})]})]})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 ml-1",children:"Payment Session"}),e.jsx("select",{value:(ue==null?void 0:ue.id)||"",onChange:t=>{const a=J.find(s=>s.id===parseInt(t.target.value));Xe(a)},className:"w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary font-bold text-sm transition-all",children:(Array.isArray(J)?J:[]).map(t=>e.jsx("option",{value:t.id,children:t.name},t.id))})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 ml-1",children:"Payment Term"}),e.jsx("select",{value:(S==null?void 0:S.id)||"",onChange:t=>{const a=G.find(s=>s.id===parseInt(t.target.value));Qe(a)},className:"w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary font-bold text-sm transition-all",children:(Array.isArray(G)?G:[]).filter(t=>t.academicSessionId===(ue==null?void 0:ue.id)).map(t=>e.jsx("option",{value:t.id,children:t.name},t.id))})]})]}),Se?e.jsxs("div",{className:"p-4 bg-gray-50 rounded-2xl flex items-center justify-center gap-3",children:[e.jsx("div",{className:"w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"}),e.jsx("span",{className:"text-xs font-bold text-gray-400 uppercase tracking-widest",children:"Loading Balances..."})]}):((ia=P==null?void 0:P.outstandingTerms)==null?void 0:ia.length)>0&&e.jsxs("div",{className:"bg-orange-50 border border-orange-100 rounded-2xl p-4",children:[e.jsxs("h4",{className:"text-[10px] font-black text-orange-600 uppercase tracking-widest mb-3 flex items-center gap-2",children:[e.jsx("span",{className:"flex h-2 w-2 rounded-full bg-orange-500 animate-pulse"}),"Outstanding Balances"]}),e.jsx("div",{className:"grid grid-cols-1 gap-3 max-h-60 overflow-y-auto pr-1 custom-scrollbar",children:P.outstandingTerms.map((t,a)=>e.jsxs("div",{className:`p-4 rounded-2xl border-2 transition-all cursor-pointer transform active:scale-95 ${(S==null?void 0:S.id)===t.termId?"bg-orange-500 border-orange-600 shadow-xl text-white":"bg-white border-orange-100 hover:border-orange-300 hover:shadow-md"}`,onClick:()=>{const s=G.find(i=>i.id===t.termId),r=J.find(i=>i.id===t.sessionId);Qe(s),Xe(r)},children:[e.jsxs("div",{className:"flex justify-between items-start mb-3",children:[e.jsxs("div",{className:"flex flex-col",children:[e.jsx("span",{className:`text-[9px] font-black uppercase tracking-widest ${(S==null?void 0:S.id)===t.termId?"text-white/70":"text-gray-400"}`,children:t.sessionName}),e.jsx("span",{className:"text-base font-black italic tracking-tighter",children:t.termName})]}),e.jsx("div",{className:`px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-tighter ${(S==null?void 0:S.id)===t.termId?"bg-white/20 text-white":"bg-orange-100 text-orange-700"}`,children:"Debt Breakdown"})]}),e.jsxs("div",{className:`grid grid-cols-2 gap-4 pt-3 border-t ${(S==null?void 0:S.id)===t.termId?"border-white/20":"border-gray-50"}`,children:[e.jsxs("div",{children:[e.jsx("p",{className:`text-[9px] font-black uppercase tracking-widest mb-0.5 ${(S==null?void 0:S.id)===t.termId?"text-white/60":"text-gray-400"}`,children:"Term Outstanding"}),e.jsxs("p",{className:"text-sm font-black",children:["₦",x(t.balance)]})]}),e.jsxs("div",{className:"text-right",children:[e.jsx("p",{className:`text-[9px] font-black uppercase tracking-widest mb-0.5 ${(S==null?void 0:S.id)===t.termId?"text-white/60":"text-gray-400"}`,children:"Total (Cumulative)"}),e.jsxs("p",{className:"text-sm font-black",children:["₦",x(t.cumulativeBalance)]})]})]})]},a))})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between items-center mb-1.5 ml-1",children:[e.jsx("label",{className:"text-[10px] font-black text-gray-400 uppercase tracking-widest",children:"Amount to Pay"}),e.jsxs("div",{className:"flex flex-col items-end",children:[e.jsxs("span",{className:"text-[10px] font-black text-gray-400 uppercase tracking-widest",children:["Term Balance: ₦",x(((na=(la=P==null?void 0:P.outstandingTerms)==null?void 0:la.find(t=>t.termId===(S==null?void 0:S.id)))==null?void 0:na.balance)||0)]}),e.jsxs("span",{className:"text-[10px] font-black text-primary uppercase tracking-widest",children:["Max (Total Debt): ₦",x((P==null?void 0:P.grandTotal)||0)]})]})]}),e.jsxs("div",{className:"relative",children:[e.jsx("span",{className:"absolute left-3 top-1/2 -translate-y-1/2 font-bold text-gray-400",children:"₦"}),e.jsx("input",{type:"number",value:q,onChange:t=>pe(t.target.value),className:"w-full pl-8 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary font-black text-xl text-gray-900 transition-all placeholder:text-gray-200",placeholder:"0.00"})]})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 ml-1",children:"Method"}),e.jsxs("select",{value:he,onChange:t=>ie(t.target.value),className:"w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary font-bold text-sm transition-all",children:[e.jsx("option",{value:"cash",children:"Cash"}),e.jsx("option",{value:"bank_transfer",children:"Bank Transfer"}),e.jsx("option",{value:"pos",children:"POS"}),e.jsx("option",{value:"cheque",children:"Cheque"})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 ml-1",children:"Reference No."}),e.jsx("input",{type:"text",value:X,onChange:t=>le(t.target.value),className:"w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary font-bold text-sm transition-all",placeholder:"e.g. Teller #"})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 ml-1",children:"Notes"}),e.jsx("textarea",{value:ge,onChange:t=>ne(t.target.value),className:"w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary font-medium text-sm transition-all",rows:"2",placeholder:"Add additional details..."})]})]})]}),e.jsxs("div",{className:"p-4 bg-gray-50 flex justify-end gap-3 rounded-b-2xl sm:rounded-b-xl shrink-0",children:[e.jsx("button",{onClick:()=>ae(null),className:"flex-1 sm:flex-none px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-xl font-bold text-sm hover:bg-gray-50 transition-colors",children:"Cancel"}),!R&&e.jsx("button",{onClick:()=>rs(W.id),disabled:Se||Ze,className:`flex-1 sm:flex-none px-6 py-2.5 bg-primary text-white rounded-xl font-bold text-sm shadow-lg shadow-primary/20 hover:brightness-95 active:scale-95 transition-all flex items-center justify-center gap-2 ${Se||Ze?"opacity-70 cursor-not-allowed":""}`,children:Se||Ze?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"}),Ze?"Recording...":"Verifying..."]}):"Record Payment"})]})]})}),ve&&e.jsx("div",{className:"fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center z-[100] p-4 pb-24 sm:pb-4",children:e.jsxs("div",{className:"bg-white rounded-[32px] shadow-2xl w-full max-w-md max-h-[90vh] sm:max-h-[85vh] flex flex-col overflow-hidden animate-in zoom-in duration-300",children:[e.jsxs("div",{className:"p-6 bg-gradient-to-br from-primary to-primary/90 text-white shrink-0",children:[e.jsxs("div",{className:"flex justify-between items-start mb-4",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-2xl font-black italic tracking-tighter uppercase mb-1",children:"Record Payment"}),e.jsx("p",{className:"text-primary-100 text-xs font-bold uppercase tracking-widest",children:ve.fee.title})]}),e.jsx("button",{onClick:()=>rt(null),className:"p-2 hover:bg-white/10 rounded-full transition-colors",children:e.jsx("svg",{className:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),e.jsxs("div",{className:"bg-white/10 rounded-2xl p-4 border border-white/20",children:[e.jsx("p",{className:"text-[10px] font-black uppercase tracking-widest text-primary-100 mb-1",children:"Student"}),e.jsx("p",{className:"font-bold text-lg",children:ve.student.name}),e.jsxs("div",{className:"flex justify-between mt-2 pt-2 border-t border-white/10",children:[e.jsxs("div",{className:"text-xs",children:[e.jsx("span",{className:"text-primary-100",children:"Fee Amount:"}),e.jsxs("span",{className:"font-bold ml-1",children:["₦",x(ve.fee.amount||0)]})]}),e.jsxs("div",{className:"text-xs",children:[e.jsx("span",{className:"text-primary-100",children:"Balance:"}),e.jsxs("span",{className:"font-bold ml-1",children:["₦",x(ve.student.balance||0)]})]})]})]})]}),e.jsxs("form",{onSubmit:Va,className:"flex flex-col flex-1 overflow-hidden",children:[e.jsxs("div",{className:"p-6 sm:p-8 space-y-4 overflow-y-auto flex-1",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1",children:"Payment Amount (₦)"}),e.jsx("input",{type:"number",required:!0,value:oe.amount,onChange:t=>Ge({...oe,amount:t.target.value}),placeholder:"0.00",className:"w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-xl font-black focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all"})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1",children:"Method"}),e.jsxs("select",{value:oe.paymentMethod,onChange:t=>Ge({...oe,paymentMethod:t.target.value}),className:"w-full bg-gray-50 border border-gray-100 rounded-2xl px-4 py-3 text-sm font-bold focus:ring-4 focus:ring-primary/5 outline-none transition-all",children:[e.jsx("option",{value:"cash",children:"Cash"}),e.jsx("option",{value:"bank",children:"Bank Transfer"}),e.jsx("option",{value:"online",children:"Online"})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1",children:"Receipt No."}),e.jsx("input",{type:"text",value:oe.receiptNumber,onChange:t=>Ge({...oe,receiptNumber:t.target.value}),placeholder:"Optional",className:"w-full bg-gray-50 border border-gray-100 rounded-2xl px-4 py-3 text-sm font-bold focus:ring-4 focus:ring-primary/5 outline-none transition-all"})]})]})]}),e.jsxs("div",{className:"flex gap-4 p-6 sm:p-8 pt-4 border-t border-gray-100 shrink-0",children:[e.jsx("button",{type:"button",onClick:()=>rt(null),className:"flex-1 py-4 rounded-2xl font-black text-sm text-gray-500 hover:bg-gray-50 transition-all uppercase tracking-widest",children:"Cancel"}),!R&&e.jsx("button",{type:"submit",disabled:ut,className:"flex-3 bg-gray-900 text-white py-4 px-8 rounded-2xl font-black text-sm hover:bg-black active:scale-95 transition-all shadow-xl shadow-gray-200 uppercase tracking-widest disabled:opacity-50",children:ut?"Recording...":"Record Payment"})]})]})]})}),Ta&&ee&&e.jsx("div",{className:"fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[1000] p-2 sm:p-4 overflow-hidden",children:e.jsxs("div",{className:"bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[95vh] overflow-hidden flex flex-col border border-white/20",children:[e.jsxs("div",{className:"p-4 sm:p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50",children:[e.jsx("h2",{className:"text-xl font-black text-gray-900 italic tracking-tighter uppercase",children:"Payment History"}),e.jsx("button",{onClick:()=>tt(!1),className:"p-2 hover:bg-gray-100 rounded-full transition-colors",children:e.jsx("svg",{className:"w-6 h-6 text-gray-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),e.jsx("div",{className:"p-4 sm:p-6 bg-slate-50 border-b border-gray-100",children:e.jsxs("div",{className:"grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm",children:[e.jsxs("div",{className:"col-span-2 lg:col-span-1",children:[e.jsx("span",{className:"block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1",children:"Student Name"}),e.jsxs("span",{className:"font-bold text-gray-900 truncate block",children:[((oa=ee.user)==null?void 0:oa.firstName)||"Unknown"," ",((da=ee.user)==null?void 0:da.lastName)||""]})]}),e.jsxs("div",{children:[e.jsx("span",{className:"block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1",children:"Admission No"}),e.jsx("span",{className:"font-bold text-gray-900",children:ee.admissionNumber})]}),e.jsxs("div",{children:[e.jsx("span",{className:"block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1",children:"Total Paid"}),e.jsxs("span",{className:"font-black text-green-600",children:["₦",x(((ca=ee.feeRecords[0])==null?void 0:ca.paidAmount)||0)]})]}),e.jsxs("div",{children:[e.jsx("span",{className:"block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1",children:"Outstanding"}),e.jsxs("span",{className:"font-black text-red-600",children:["₦",x(((ma=ee.feeRecords[0])==null?void 0:ma.balance)||0)]})]})]})}),e.jsxs("div",{className:"p-4 sm:p-6 overflow-y-auto flex-1",children:[e.jsx("div",{className:"mb-4 flex items-center justify-between",children:e.jsxs("p",{className:"text-xs sm:text-sm text-gray-500 italic",children:["📝 Use ",e.jsx("strong",{children:"Edit"})," to update payment records."]})}),!Array.isArray(at)||at.length===0?e.jsxs("div",{className:"flex flex-col items-center justify-center py-16 text-gray-500 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 mx-4",children:[e.jsx("div",{className:"text-4xl mb-2",children:"💸"}),e.jsx("p",{className:"font-bold text-gray-600",children:"No Payment History Found"}),e.jsx("p",{className:"text-sm",children:"No recorded payments match the current filter criteria."})]}):e.jsx("div",{className:"overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0",children:e.jsxs("table",{className:"min-w-full divide-y divide-gray-200",children:[e.jsx("thead",{className:"bg-gray-50",children:e.jsxs("tr",{children:[e.jsx("th",{className:"px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase",children:"Date"}),e.jsx("th",{className:"px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase",children:"Term"}),e.jsx("th",{className:"px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase",children:"Amount"}),e.jsx("th",{className:"px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase",children:"Method"}),e.jsx("th",{className:"px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase",children:"Ref"}),e.jsx("th",{className:"px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase",children:"Recorder"}),e.jsx("th",{className:"px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase",children:"Actions"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-200",children:(Array.isArray(at)?at:[]).map(t=>{var a,s,r,i;return e.jsxs("tr",{children:[e.jsx("td",{className:"px-6 py-4 whitespace-nowrap text-sm text-gray-900",children:new Date(t.paymentDate).toLocaleDateString()}),e.jsx("td",{className:"px-6 py-4 whitespace-nowrap text-sm text-indigo-600 font-bold",children:((s=(a=t.FeeRecord)==null?void 0:a.Term)==null?void 0:s.name)||"-"}),e.jsxs("td",{className:"px-6 py-4 whitespace-nowrap text-sm font-bold text-green-600",children:["₦",x(t.amount)]}),e.jsx("td",{className:"px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize",children:t.paymentMethod}),e.jsx("td",{className:"px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono",children:t.reference||"-"}),e.jsxs("td",{className:"px-6 py-4 whitespace-nowrap text-sm text-gray-500",children:[(r=t.recordedByUser)==null?void 0:r.firstName," ",(i=t.recordedByUser)==null?void 0:i.lastName]}),e.jsxs("td",{className:"px-6 py-4 whitespace-nowrap text-right text-sm font-medium flex justify-end gap-2",children:[e.jsxs("button",{onClick:()=>ps(t,ee),className:"inline-flex items-center px-3 py-1 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition-colors border border-indigo-100",title:"Regenerate payment receipt",children:[e.jsx("span",{className:"mr-1",children:"📄"})," Receipt"]}),!R&&e.jsxs(e.Fragment,{children:[e.jsxs("button",{onClick:()=>{console.log("Editing payment:",t),os(t)},className:"inline-flex items-center px-4 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all shadow-sm font-bold text-xs",children:[e.jsx("span",{className:"mr-1",children:"✏️"})," Edit"]}),e.jsxs("button",{onClick:()=>ls(t.id),className:"inline-flex items-center px-4 py-1.5 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-600 hover:text-white transition-all border border-rose-100 font-bold text-xs",title:"Delete this payment",children:[e.jsx("span",{className:"mr-1",children:"🗑️"})," Delete"]})]})]})]},t.id)})})]})})]}),e.jsx("div",{className:"p-6 border-t border-gray-200 bg-gray-50 flex justify-end",children:e.jsx("button",{onClick:()=>tt(!1),className:"px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300",children:"Close"})})]})}),Ke&&e.jsx("div",{className:"fixed inset-0 bg-slate-900/80 backdrop-blur-md overflow-y-auto h-full w-full flex justify-center items-center z-[2000] p-4",children:e.jsxs("div",{className:"bg-white p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-md border border-white/20 transform transition-all",children:[e.jsx("h2",{className:"text-xl font-bold mb-4",children:"Edit Payment"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-1",children:"Amount (₦)"}),e.jsx("input",{type:"number",value:q,onChange:t=>pe(t.target.value),className:"w-full p-2 border rounded focus:ring-primary focus:border-primary"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-1",children:"Payment Method"}),e.jsxs("select",{value:he,onChange:t=>ie(t.target.value),className:"w-full p-2 border rounded focus:ring-primary focus:border-primary",children:[e.jsx("option",{value:"cash",children:"Cash"}),e.jsx("option",{value:"bank_transfer",children:"Bank Transfer"}),e.jsx("option",{value:"pos",children:"POS"}),e.jsx("option",{value:"cheque",children:"Cheque"}),e.jsx("option",{value:"online",children:"Online"})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-1",children:"Reference No."}),e.jsx("input",{type:"text",value:X,onChange:t=>le(t.target.value),className:"w-full p-2 border rounded focus:ring-primary focus:border-primary"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-1",children:"Notes"}),e.jsx("textarea",{value:ge,onChange:t=>ne(t.target.value),className:"w-full p-2 border rounded focus:ring-primary focus:border-primary",rows:"2"})]})]}),e.jsxs("div",{className:"mt-6 flex justify-end gap-3",children:[e.jsx("button",{onClick:()=>xt(null),className:"px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300",children:"Cancel"}),!R&&e.jsx("button",{onClick:is,className:"px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700",children:"Update Payment"})]})]})}),Oa&&ze&&e.jsx("div",{className:"fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex justify-center items-center z-[70]",children:e.jsxs("div",{className:"bg-white p-6 rounded-lg shadow-xl w-full max-w-md",children:[e.jsx("h2",{className:"text-xl font-bold mb-4 text-red-600",children:"🛑 Examination Card Restriction"}),e.jsxs("p",{className:"text-gray-600 mb-4",children:["Manage restriction for ",e.jsxs("strong",{children:[((xa=ze.user)==null?void 0:xa.firstName)||"Unknown"," ",((pa=ze.user)==null?void 0:pa.lastName)||""]})," (",ze.admissionNumber,")."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-2 p-3 bg-red-50 rounded-md border border-red-100",children:[e.jsx("input",{type:"checkbox",id:"isExamRestricted",checked:Bt,onChange:t=>Ha(t.target.checked),className:"w-5 h-5 text-red-600 rounded focus:ring-red-500"}),e.jsx("label",{htmlFor:"isExamRestricted",className:"font-medium text-red-900 cursor-pointer",children:"Block Examination Card Access"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-1",children:"Reason for Restriction"}),e.jsx("textarea",{value:Dt,onChange:t=>Ua(t.target.value),className:"w-full p-2 border rounded focus:ring-red-500 focus:border-red-500",rows:"3",placeholder:"e.g. Outstanding Fees, Disciplinary Action, etc."}),e.jsx("p",{className:"text-xs text-gray-500 mt-1",children:"This reason will be visible to the student when they try to print their card."})]})]}),e.jsxs("div",{className:"mt-6 flex justify-end gap-3",children:[e.jsx("button",{onClick:()=>Lt(!1),className:"px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300",children:"Cancel"}),!R&&e.jsx("button",{onClick:_a,className:"px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 font-medium",children:"Save Restriction"})]})]})}),O&&e.jsx("div",{className:"fixed inset-0 bg-gray-900/60 backdrop-blur-sm overflow-y-auto h-full w-full flex justify-center items-end sm:items-center z-[80] p-0 sm:p-4",children:e.jsxs("div",{className:"bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col",children:[e.jsxs("div",{className:"p-5 border-b border-gray-100 flex justify-between items-center shrink-0",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-lg font-black text-gray-900 uppercase tracking-tight flex items-center gap-2",children:[e.jsx("span",{className:"text-orange-500",children:"⚙️"})," Adjust Term Fee"]}),e.jsxs("p",{className:"text-xs text-gray-400 font-bold mt-0.5",children:[(ha=O.student.user)==null?void 0:ha.firstName," ",(ga=O.student.user)==null?void 0:ga.lastName," • ",O.student.admissionNumber]})]}),e.jsx("button",{onClick:()=>He(null),className:"p-2 hover:bg-gray-100 rounded-full transition-colors",children:e.jsx("svg",{className:"w-5 h-5 text-gray-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),e.jsxs("div",{className:"p-5 overflow-y-auto flex-1 space-y-5",children:[e.jsxs("div",{className:"bg-slate-50 rounded-xl p-4 border border-slate-100",children:[e.jsx("h4",{className:"text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3",children:"Current Fee Breakdown"}),e.jsxs("div",{className:"space-y-2 text-sm",children:[e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-gray-500",children:"Previous Balance (Arrears):"}),e.jsxs("span",{className:"font-bold text-gray-700",children:["₦",x(((ua=O.record)==null?void 0:ua.openingBalance)||0)]})]}),e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-gray-500",children:"Current Term Fee:"}),e.jsxs("span",{className:"font-bold text-gray-700",children:["₦",x(((fa=O.record)==null?void 0:fa.expectedAmount)||0)]})]}),e.jsxs("div",{className:"flex justify-between border-t pt-2 border-slate-200",children:[e.jsx("span",{className:"text-gray-600 font-semibold",children:"Total Due:"}),e.jsxs("span",{className:"font-black text-gray-900",children:["₦",x((((ba=O.record)==null?void 0:ba.openingBalance)||0)+(((ya=O.record)==null?void 0:ya.expectedAmount)||0))]})]}),e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-green-600 font-semibold",children:"Total Paid:"}),e.jsxs("span",{className:"font-black text-green-600",children:["₦",x(((va=O.record)==null?void 0:va.paidAmount)||0)]})]}),e.jsxs("div",{className:"flex justify-between border-t pt-2 border-slate-200",children:[e.jsx("span",{className:"text-gray-600 font-bold",children:"Current Balance:"}),e.jsxs("span",{className:`font-black ${(((wa=O.record)==null?void 0:wa.balance)||0)>0?"text-red-600":"text-emerald-600"}`,children:["₦",x(((ja=O.record)==null?void 0:ja.balance)||0)]})]})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 ml-1",children:"New Term Fee Amount (₦)"}),e.jsxs("div",{className:"relative",children:[e.jsx("span",{className:"absolute left-4 top-1/2 -translate-y-1/2 font-bold text-gray-400",children:"₦"}),e.jsx("input",{type:"number",value:gt,onChange:t=>Tt(t.target.value),className:"w-full pl-10 pr-4 py-3 bg-white border-2 border-orange-200 rounded-xl focus:ring-4 focus:ring-orange-100 focus:border-orange-400 font-black text-xl transition-all",placeholder:"0.00"})]})]}),(()=>{var u,c,d,n;const t=parseFloat(gt)||0,a=((u=O.record)==null?void 0:u.openingBalance)||0,s=((c=O.record)==null?void 0:c.paidAmount)||0,r=a+t-s,i=((d=O.record)==null?void 0:d.balance)||0,l=r-i;return e.jsxs("div",{className:`rounded-xl p-4 border-2 transition-all ${l===0?"bg-gray-50 border-gray-100":l<0?"bg-emerald-50 border-emerald-200":"bg-orange-50 border-orange-200"}`,children:[e.jsx("h4",{className:"text-[10px] font-black uppercase tracking-widest mb-3 text-gray-500",children:"Preview After Adjustment"}),e.jsxs("div",{className:"grid grid-cols-3 gap-3 text-center",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-[9px] font-black text-gray-400 uppercase mb-1",children:"Old Fee"}),e.jsxs("p",{className:"text-sm font-black text-gray-600",children:["₦",x(((n=O.record)==null?void 0:n.expectedAmount)||0)]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-[9px] font-black text-gray-400 uppercase mb-1",children:"New Fee"}),e.jsxs("p",{className:"text-sm font-black text-orange-600",children:["₦",x(t)]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-[9px] font-black text-gray-400 uppercase mb-1",children:"New Balance"}),e.jsxs("p",{className:`text-sm font-black ${r>0?"text-red-600":"text-emerald-600"}`,children:["₦",x(r)]})]})]}),l!==0&&e.jsxs("p",{className:`text-center text-xs font-bold mt-3 pt-2 border-t ${l<0?"text-emerald-600 border-emerald-200":"text-orange-600 border-orange-200"}`,children:["Balance will ",l<0?"decrease":"increase"," by ₦",x(Math.abs(l))]})]})})(),e.jsxs("div",{className:"bg-blue-50 border border-blue-100 rounded-xl p-3 flex gap-3 items-start",children:[e.jsx("svg",{className:"w-5 h-5 text-blue-500 shrink-0 mt-0.5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),e.jsxs("div",{children:[e.jsx("p",{className:"text-xs font-bold text-blue-800",children:"Need to correct a payment amount?"}),e.jsxs("p",{className:"text-[11px] text-blue-600 mt-0.5",children:["Use ",e.jsx("strong",{children:"Payment History → Edit"})," on the specific payment entry. This keeps your records accurate and maintains an audit trail."]})]})]})]}),e.jsxs("div",{className:"p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between shrink-0",children:[!R&&e.jsx("button",{onClick:()=>ns(O.student.id),className:"px-4 py-2.5 bg-rose-50 text-rose-600 text-[10px] font-black uppercase rounded-xl border border-rose-100 hover:bg-rose-600 hover:text-white transition-all shadow-sm shadow-rose-100",children:"Reset Student Ledger"}),e.jsxs("div",{className:"flex gap-3",children:[e.jsx("button",{onClick:()=>He(null),className:"px-5 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-xl font-bold text-sm hover:bg-gray-50 transition-colors",children:"Cancel"}),!R&&e.jsx("button",{onClick:Ja,disabled:be,className:"px-6 py-2.5 bg-orange-500 text-white rounded-xl font-bold text-sm shadow-lg shadow-orange-200 hover:bg-orange-600 active:scale-95 transition-all flex items-center gap-2",children:be?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"}),"Saving..."]}):"Update Fee Amount"})]})]})]})}),At&&St&&e.jsx(fs,{isOpen:At,onClose:()=>{Re(!1),Fe(null),Ie(null)},student:St,currentPayment:Ma,currentTerm:w,currentSession:j,allTerms:G,allSessions:J}),Et&&Ft&&e.jsx(bs,{isOpen:Et,onClose:()=>{Rt(!1),It(null)},student:Ft,currentTerm:w,currentSession:j}),qa&&e.jsx("div",{className:"fixed inset-0 bg-gray-900 bg-opacity-60 backdrop-blur-sm overflow-y-auto h-full w-full flex justify-center items-center z-[100] p-4",children:e.jsxs("div",{className:"bg-white rounded-2xl shadow-2xl w-full max-w-2xl transform transition-all animate-in fade-in zoom-in duration-200",children:[e.jsxs("div",{className:"flex justify-between items-center p-6 border-b border-gray-100",children:[e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-black text-gray-900 uppercase tracking-tight",children:"Create Fee Structure"}),e.jsx("p",{className:"text-xs font-bold text-gray-400 uppercase tracking-widest mt-1",children:"Configure new custom charge"})]}),e.jsx("button",{onClick:()=>it(!1),className:"p-2 hover:bg-gray-100 rounded-full transition-colors",children:e.jsx("svg",{className:"w-6 h-6 text-gray-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),e.jsxs("form",{onSubmit:Ka,className:"p-6",children:[e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 mb-6",children:[e.jsxs("div",{className:"md:col-span-2",children:[e.jsx("label",{className:"block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 ml-1",children:"Fee Title"}),e.jsx("input",{type:"text",required:!0,value:Y.title,onChange:t=>Ae({...Y,title:t.target.value}),className:"w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold focus:ring-4 focus:ring-primary/5 outline-none transition-all",placeholder:"e.g., Computer Lab Maintenance, Anniversary Cloth"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 ml-1",children:"Amount (₦)"}),e.jsx("input",{type:"number",required:!0,value:Y.amount,onChange:t=>Ae({...Y,amount:t.target.value}),className:"w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold focus:ring-4 focus:ring-primary/5 outline-none transition-all font-mono",placeholder:"0.00"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 ml-1",children:"Fee Type"}),e.jsx("div",{className:"flex gap-4 items-center h-[52px]",children:e.jsxs("label",{className:"inline-flex items-center cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:Y.isCompulsory,onChange:t=>Ae({...Y,isCompulsory:t.target.checked}),className:"sr-only peer"}),e.jsx("div",{className:"relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"}),e.jsx("span",{className:"ms-3 text-xs font-bold text-gray-700 uppercase tracking-tighter",children:"Compulsory Fee"})]})})]}),e.jsxs("div",{className:"md:col-span-2",children:[e.jsx("label",{className:"block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 ml-1",children:"Description (Optional)"}),e.jsx("textarea",{value:Y.description,onChange:t=>Ae({...Y,description:t.target.value}),className:"w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold focus:ring-4 focus:ring-primary/5 outline-none transition-all resize-none",rows:"2",placeholder:"Briefly describe what this fee covers..."})]}),e.jsxs("div",{className:"md:col-span-2",children:[e.jsx("label",{className:"block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1",children:"Applicable Classes"}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-100 max-h-60 overflow-y-auto",children:(Array.isArray(Pe)?Pe:[]).map(t=>e.jsxs("div",{onClick:()=>Za(t.id),className:`flex items-center gap-2 p-3 rounded-xl border cursor-pointer transition-all ${Y.classIds.includes(t.id.toString())?"bg-primary border-primary text-white shadow-md shadow-primary/20 scale-[1.02]":"bg-white border-gray-100 text-gray-600 hover:border-primary/30"}`,children:[e.jsx("div",{className:`w-4 h-4 rounded flex items-center justify-center border ${Y.classIds.includes(t.id.toString())?"bg-white border-white":"border-gray-300"}`,children:Y.classIds.includes(t.id.toString())&&e.jsx("svg",{className:"w-3 h-3 text-primary",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",clipRule:"evenodd"})})}),e.jsxs("span",{className:"text-[11px] font-black uppercase tracking-tighter",children:[t.name," ",t.arm]})]},t.id))})]})]}),e.jsxs("div",{className:"flex justify-end gap-3 mt-8",children:[e.jsx("button",{type:"button",onClick:()=>it(!1),className:"px-6 py-3 bg-gray-100 text-gray-900 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-gray-200 transition-all",children:"Cancel"}),e.jsx("button",{type:"submit",disabled:Wt,className:"px-8 py-3 bg-primary text-white rounded-xl font-black text-sm uppercase tracking-widest shadow-lg shadow-primary/20 hover:brightness-95 active:scale-95 transition-all disabled:opacity-50",children:Wt?"Processing...":"Create Basic Fee"})]})]})]})})]})}export{Ms as default};
