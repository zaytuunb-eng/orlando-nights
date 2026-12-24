import{n as e,r as t,s as n,t as r}from"./units-Dw7dXkS9.js";var{cars:i,parts:a}={cars:[{name:`Honda Civic Si`,year:1993,drive:`FWD`,body:`hatch`,color:`#ff503b`,price:3200,kg:1080,nm:144,red:7200,final:4.25,ratios:[3.25,1.9,1.36,1.03,.75]},{name:`Nissan 240SX`,year:1995,drive:`RWD`,body:`coupe`,color:`#79d2cc`,price:4100,kg:1260,nm:217,red:6500,final:4.08,ratios:[3.32,1.9,1.31,1,.76]},{name:`Mitsubishi Eclipse GSX`,year:1997,drive:`AWD`,body:`lift`,color:`#f9bf47`,price:6400,kg:1480,nm:290,red:7e3,final:4.93,ratios:[3.08,1.68,1.12,.83,.66]},{name:`Ford Mustang GT`,year:1999,drive:`RWD`,body:`muscle`,color:`#ee6045`,price:8600,kg:1470,nm:409,red:5900,final:3.27,ratios:[3.37,1.99,1.33,1,.67]},{name:`Subaru Impreza WRX STI`,year:2004,drive:`AWD`,body:`sedan`,color:`#538afa`,price:13500,kg:1485,nm:407,red:7e3,final:3.9,ratios:[3.64,2.38,1.76,1.35,.97]},{name:`Toyota Supra Turbo`,year:1998,drive:`RWD`,body:`supra`,color:`#c798ff`,price:16800,kg:1550,nm:427,red:7100,final:3.27,ratios:[3.83,2.36,1.69,1.31,1]}],parts:[{id:`intake`,name:`Cold air intake`,price:350,effect:`+6% torque`,type:`Engine`},{id:`tires`,name:`Drag radials`,price:750,effect:`+28% grip`,type:`Tires`},{id:`box`,name:`Close-ratio kit`,price:950,effect:`Tighter gears 2–4 · 140 ms shifts`,type:`Gearbox`},{id:`final`,name:`Short final drive`,price:500,effect:`+10% final ratio`,type:`Gearbox`,needs:`box`},{id:`weight`,name:`Carbon panels`,price:1200,effect:`−9% curb weight`,type:`Body`},{id:`ecu`,name:`Street ECU`,price:850,effect:`+10% torque`,type:`Engine`,needs:`intake`},{id:`lsd`,name:`Helical LSD`,price:1050,effect:`+13% front grip`,type:`FWD`,drive:`FWD`},{id:`rear`,name:`Drag springs`,price:1050,effect:`+15% rear grip`,type:`RWD`,drive:`RWD`},{id:`center`,name:`Center diff kit`,price:1050,effect:`+10% launch grip`,type:`AWD`,drive:`AWD`},{id:`nitro`,name:`Wet nitrous kit`,price:1400,effect:`+36% torque · 3 s per race`,type:`Boost`,needs:`ecu`},{id:`turbo`,name:`Turbo kit`,price:2750,effect:`+45% torque`,type:`Boost`,needs:`ecu`},{id:`built`,name:`Forged long block`,price:4100,effect:`+35% torque`,type:`Engine`,needs:`turbo`}]},o=[{name:`Lake Eola`,area:`Downtown`,grip:.96,surface:`Street asphalt`},{name:`Port Canaveral`,area:`The docks`,grip:1.03,surface:`Concrete`},{name:`Orlando Speed World`,area:`Bithlo`,grip:1.14,surface:`Prepped strip`}],s=[{rival:`Tino`,car:0,target:18.5,prize:650},{rival:`Ana`,car:1,target:17.1,prize:880},{rival:`Dom`,car:2,target:16.4,prize:1150},{rival:`Vee`,car:1,target:15.8,prize:1400},{rival:`Luis`,car:3,target:14.9,prize:1680},{rival:`Emi`,car:2,target:14.1,prize:2e3},{rival:`Cruz`,car:4,target:13.5,prize:2450},{rival:`Nina`,car:5,target:12.8,prize:3100},{rival:`Ace`,car:4,target:11.9,prize:5e3}];function c(){return{cash:4500,active:-1,garage:[],wins:0,runs:0,cleared:[],history:[]}}function l(e,t,n){e.cash+=n,e.history.unshift({label:t,value:n}),e.history.length=Math.min(20,e.history.length)}function u(e,t){let n=i[t];return!n||e.cash<n.price||e.garage.some(e=>e.model===t)?!1:(l(e,n.name,-n.price),e.active=e.garage.push({model:t,paint:n.color,owned:[],fitted:[],rpm:3400,clutch:.52,auto:!0})-1,!0)}function d(e){return Math.floor(i[e.model].price*.75+a.filter(t=>e.owned.includes(t.id)).reduce((e,t)=>e+t.price*.5,0))}function f(e){if(e.garage.length<2)return!1;let[t]=e.garage.splice(e.active,1);return l(e,`Sold `+i[t.model].name,d(t)),e.active=0,!0}function p(e,t){if(t.drive&&t.drive!==i[e.model].drive)return t.drive+` only`;if(t.needs&&!e.fitted.includes(t.needs))return`Fit `+a.find(e=>e.id===t.needs).name;let n=a.find(n=>n.needs===t.id&&e.fitted.includes(n.id));return n?`Remove `+n.name:``}function ee(e,t){let n=e.garage[e.active],r=a.find(e=>e.id===t);if(!n||!r||p(n,r))return!1;if(!n.owned.includes(t)){if(e.cash<r.price)return!1;l(e,r.name,-r.price),n.owned.push(t)}return n.fitted.includes(t)?n.fitted.splice(n.fitted.indexOf(t),1):n.fitted.push(t),!0}function m(e){let t=i[e.model],r=t=>e.fitted.includes(t),a=(e,t)=>r(e)?1+t:1,o=t.nm*a(`intake`,.06)*a(`ecu`,.1)*a(`turbo`,.45)*a(`built`,.35),s=n([[900,.56],[2400,.78],[.64*t.red,1],[.86*t.red,.92],[t.red,.68]].map(([e,t])=>({rpm:e,torqueNm:o*t}))),c=(t.drive===`FWD`?.5:t.drive===`RWD`?.61:.96)*a(`tires`,.28)*a(`lsd`,.13)*a(`rear`,.15)*a(`center`,.1),l=t.ratios.map((e,t)=>r(`box`)&&t>0&&t<4?e*(1+.03*(4-t)):e);return{motor:s,vehicle:{massKg:t.kg*a(`weight`,-.09),drivetrain:{gearRatio:l[0],engineTorqueNm:o,finalDrive:t.final*a(`final`,.1),efficiency:t.drive===`AWD`?.82:.89,tireRadiusM:.306}},grip:c,ratios:l,shiftMs:r(`box`)?140:270,nitrous:r(`nitro`)}}function h(e,t){return!!s[t]&&(t===0||e.cleared.includes(t-1))}function g(e,t){if(!h(e,t.event)||t.rt<0||!(t.et>0))return;let n=s[t.event],r=e.garage[e.active],i=t.rt+t.et<n.target,a=i&&!e.cleared.includes(t.event),o=!r.best||t.et<r.best,c=r.last,u=i?n.prize+(a?500:0):Math.round(n.prize*.25);return a&&e.cleared.push(t.event),i&&e.wins++,e.runs++,o&&(r.best=t.et),r.last=t,l(e,`vs `+n.rival+(i?` · Win`:` · Finish`),u),{win:i,first:a,pb:o,previous:c,cash:u}}async function _(){let e=await new Promise((e,t)=>{let n=indexedDB.open(`orlando-nights`,1);n.onupgradeneeded=()=>n.result.createObjectStore(`career`),n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)});return{initial:await new Promise((t,n)=>{let r=e.transaction(`career`).objectStore(`career`).get(1);r.onsuccess=()=>t(r.result),r.onerror=()=>n(r.error)}),write:function(t){return new Promise((n,r)=>{let i=e.transaction(`career`,`readwrite`);i.oncomplete=()=>n(),i.onabort=()=>r(i.error),i.objectStore(`career`).put(t,1)})}}}var v=(e,t)=>Array.from({length:e},(e,n)=>t(n)).join(``),y={hatch:[`M26 96L80 24Q98 15 255 20Q289 20 313 37L397 86`,`M66 83L95 33Q169 24 260 30L274 35L360 84Z`,`M166 29L169 87H188L179 29Z`,`M78 22L34 24L39 33L84 32Z`],coupe:[`M26 89L103 82L198 32Q234 18 302 27Q322 30 398 84`,`M122 82L207 38Q239 28 299 35L368 82Z`,`M216 34L205 86H221L226 34Z`,`M39 87L36 68L20 67L17 60H93L98 67L58 68L65 87Z`],lift:[`M24 96Q154 20 255 24Q310 23 402 88`,`M98 84Q210 21 281 35Q318 44 374 86Z`,`M211 37L189 88H203L220 35Z`,`M34 94Q-7 23 128 68L122 74Q29 50 56 89Z`],muscle:[`M22 79L121 75L201 31L291 29L398 83`,`M140 75L210 38L285 37L365 82Z`,`M218 34L211 84H227L231 34Z`,`M28 79L26 64H15L13 56H108L97 65H55L61 79Z`],sedan:[`M23 76L99 71L162 19Q194 9 286 17L383 78`,`M119 72L172 28Q225 19 281 26L353 77Z`,`M230 20L225 80H240L241 20Z`,`M22 80L13 19L79 19L73 27H39L53 78Z`],supra:[`M26 95Q143 69 187 40Q220 19 285 27Q309 28 395 88`,`M128 81L196 44Q233 26 283 35L365 84Z`,`M220 36L202 85H216L229 35Z`,`M37 96L19 36Q45 22 95 35L89 43L52 42L68 90Z`]};function b(e,t){return`<g transform="translate(${e} 153)">
    <circle r="47" fill="#0c0b18"/><circle r="44" stroke="#222132" stroke-width="2" fill="none"/>
    <circle r="36" fill="#a6a5bb"/><circle r="33" fill="#181729" stroke="#ffebd6" stroke-width="2"/>
    <circle r="24" fill="#444155"/><path d="M-22 -15Q-35 0 -24 18L-13 11V-12Z" fill="#ea5138"/>
    <g class="spokes" fill="${t?`#f8c169`:`#c8c4d6`}">
      ${v(10,e=>`<path transform="rotate(${36*e})" d="M-4 -6L-2 -32L2 -32L4 -6L0 1Z" stroke="#131221" stroke-width=".7"/>`)}
      <circle r="10"/><circle r="5" fill="#242035"/>${v(5,e=>`<circle transform="rotate(${e*72})" cy="7.5" r="1.5" fill="#292639"/>`)}
    </g></g>`}function x(e,t=i[e].color,n=!1){let r=i[e],[a,o,s,c]=y[r.body],l=r.body===`sedan`?238:r.body===`hatch`?171:208,u=r.body===`muscle`?`L495 80L566 94L574 109`:r.body===`supra`||r.body===`lift`?`Q536 89 571 118`:`L490 88L553 99L574 113`;return`<svg class="car" viewBox="0 0 600 210" xmlns="http://www.w3.org/2000/svg" aria-label="${r.name}" role="img">
    <ellipse cx="302" cy="186" rx="295" ry="17" fill="#09081b" opacity=".65"/>
    <ellipse cx="300" cy="187" rx="245" ry="11" fill="#090813"/>
    <path d="M20 152H70V166H20Z" fill="#9994ab" stroke="#100f20" stroke-width="3"/>
    <path d="M15 119L570 121V169L57 176Z" fill="#0e0e1b"/>
    <g fill="${t}" stroke="#121022" stroke-width="3" stroke-linejoin="round">
      <path d="${c}"/>
      <path d="${a}${u}L580 137L577 152L585 169L522 173Q525 100 470 100Q416 100 418 175L175 175Q179 100 123 100Q67 100 71 170L23 161L14 136L21 124Z"/>
    </g>
    <path d="${o}" fill="#201e39" stroke="#11101d" stroke-width="6"/>
    <path d="${o}" fill="#383554"/>
    <path d="M203 77L269 34L287 35L235 78Z M246 78L294 39L300 43L263 78Z" fill="#a092af" opacity=".28"/>
    <path d="M122 77L341 65L364 83Z" fill="#151628"/>
    <path d="${s}" fill="#141428"/>
    <path d="M292 30L316 39L396 86L378 84Z" fill="#242038"/>
    <path d="M302 34L394 84L386 84Z" fill="#ffceb0"/>
    <path d="M25 95L400 89L505 92L447 96L21 105Z" fill="#fff1d3" opacity=".46"/>
    <path d="M25 119L72 113L65 163L27 156Z M172 114L425 109L411 158L179 163Z M523 120L574 118L577 161L528 166Z" fill="#17102d" opacity=".28"/>
    <path d="M18 136L65 140L67 168L21 160Z M175 155L415 146L415 173L176 173Z M527 147L576 145L584 169L526 171Z" fill="#13102a" opacity=".48"/>
    <path d="M174 163L414 158L418 168L177 171Z M31 152L64 156V160Z" fill="${t}"/>
    <path d="M177 162L409 158M186 119L402 113M408 85L484 89L551 101" stroke="#fff4cf" stroke-width="2" opacity=".62"/>
    <path d="M${l} 86L${l-7} 142L${l+2} 157L350 154Q370 118 356 86 M28 127L67 127M175 126L412 121" fill="none" stroke="#221c36" stroke-width="1.6" opacity=".78"/>
    ${r.body===`sedan`?`<path d="M135 75L145 92L180 150L239 155" fill="none" stroke="#28213a"/><rect x="152" y="94" width="19" height="5" rx="2"/>`:``}
    <rect x="${l+6}" y="97" width="24" height="6" rx="3" fill="#292238"/>
    <path d="M365 89L348 76L323 75L326 87L350 91Z" fill="${t}" stroke="#1a1727" stroke-width="3"/>
    <path d="M325 80H345L356 88L328 86Z" fill="#17162b" opacity=".5"/>
    <path d="M21 101L61 103L53 122L20 122Z" fill="#c11a48" stroke="#241528" stroke-width="3"/>
    <path d="M22 106H56L52 112H22Z" fill="#ff826a"/>
    <path d="M521 104L561 107L576 120L540 119Z" fill="#ffe9bd" stroke="#292039" stroke-width="3"/>
    <path d="M542 111L562 109L571 116H544Z" fill="white"/>
    <path d="M551 135H579L576 151H562Z M523 166L588 163L592 171L520 175Z M173 172L421 168L419 178H174Z" fill="#12111f"/>
    <path d="M69 149Q76 89 130 98Q171 102 177 150M416 145Q428 87 485 100Q519 109 524 149" stroke="#ffe1c5" stroke-width="3" fill="none" opacity=".65"/>
    ${r.body===`sedan`?`<path d="M414 84L428 71L475 78L478 86Z" fill="#171931"/>`:``}
    ${r.body===`supra`||r.body===`muscle`?`<path d="M166 112L201 114L186 148Z" fill="#201b35"/>`:``}
    ${n?`<path d="M180 138L405 122L401 129L180 145Z M180 148L375 137L180 152Z" fill="#fff3cf" opacity=".75"/>`:``}
    <rect x="396" y="105" width="13" height="5" rx="2" fill="#ffb14c"/>
    ${b(123,n||e===4)}${b(470,n||e===4)}
  </svg>`}function S(e,t,n){return`<g transform="translate(${e} ${t}) scale(${n})">
    <path d="M-14 10Q10 -99 -12 -213L-5 -217Q20 -95 7 10Z"/>
    <g transform="translate(-9 -208)">${v(9,e=>`<path transform="rotate(${e*29-120}) scale(${.7+e%3*.27/2})" d="M0 4Q3 -94 105 -69L77 -62L65 -50L66 -60L47 -39L48 -52L32 -29L34 -42L21 -17L22 -31L14 -4Z"/>`)}</g>
  </g>`}function C(e){let[t,n,r,i,a]=[[`#513467`,`#ff9464`,`#b65d76`,`#41264c`,`#ffe4a1`],[`#171f47`,`#5585ab`,`#405681`,`#212644`,`#a6eaf2`],[`#241b48`,`#c55b88`,`#713d72`,`#341f45`,`#ffd4ac`]][e],o=v(36,t=>{let n=t*46,r=25+Math.round((1+Math.sin(t*47))*(e===0?65:24));return`<g transform="translate(${n} ${345-r})"><rect width="49" height="${r}"/><rect x="13" y="-9" width="29" height="10"/>
      ${v(4,e=>`<path d="M${6+e*10} 7v${r-12}" stroke="${a}" opacity="${(t+e)%3==0?.6:.17}" stroke-width="4" stroke-dasharray="3 8"/>`)}</g>`}),s=`sky`+e;return`<svg class="scene" viewBox="0 0 1600 620" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="${s}" x2="0" y2="1"><stop stop-color="${t}"/><stop offset="1" stop-color="${n}"/></linearGradient></defs>
    <rect width="1600" height="380" fill="url(#${s})"/>
    ${v(50,e=>`<circle cx="${e*523%1600}" cy="${e*41%135}" r="${e%2+.4}" fill="#fff" opacity=".6"/>`)}
    <circle cx="1110" cy="${e?113:195}" r="${e?52:110}" fill="${a}"/>
    <g fill="${n}" opacity=".6">${v(14,e=>`<path transform="translate(${e*317%1600} ${93+e*79%150})" d="M-143 0L15 -5L64 -4L98 -11L248 -6L302 0Z"/>`)}</g>
    <g fill="${r}">${o}</g>
    <rect y="342" width="1600" height="60" fill="${i}"/>
    ${v(68,e=>`<rect x="${e*361%1600}" y="${344+e*37%47}" width="${10+e%8*12}" height="2" fill="${n}" opacity=".45"/>`)}
    <g fill="${i}">
    ${e===1?v(4,e=>`<g transform="translate(${120+e*410} 372)"><path d="M0 0L70 -189H95L127 0H104L83 -154L18 0Z M-40 -156L301 -238L304 -225L-40 -135Z"/><path d="M-32 -146L83 -248L291 -228V-121" fill="none" stroke="${i}" stroke-width="4"/><rect x="244" y="-123" width="82" height="34"/></g>`):e===2?v(5,e=>`<g transform="translate(${90+e*340} 360)"><path d="M0 0V-234H6V0Z"/><rect x="-58" y="-244" width="122" height="40"/>${v(5,e=>`<circle cx="${e*23-44}" cy="-223" r="9" fill="#ffe7ca"/>`)}<path d="M-80 -79L-10 -121H220L260 -79Z M-48 -79V0H228V-79Z"/><path d="M-46 -70H224" stroke="#ff7378" stroke-width="7"/></g>`):S(80,385,1.45)+S(215,385,.82)+S(1445,390,1.3)+S(1320,390,.9)+S(700,375,.53)}
    </g>
    <g fill="#18152e">${S(27,401,1.2)}${S(1568,392,1.53)}
    <rect y="391" width="1600" height="229"/>
    <path d="M0 378H1600M0 386H1600" stroke="#1b1732" stroke-width="6"/></g>
    <path d="M0 398H1600" stroke="${n}" stroke-width="4"/>
    <path d="M0 410H1600M0 610H1600" stroke="#45334d" stroke-width="8"/>
    <path d="M0 503H1600" stroke="#ffebd6" stroke-width="4" opacity=".4" stroke-dasharray="100 60"/>
    ${v(44,e=>`<path d="M${e*389%1600} ${420+e*31%185}h${15+e%7*11}" stroke="${n}" opacity=".16" stroke-width="2"/>`)}
  </svg>`}var w,te,T=!1;function E(){(w||=new AudioContext).resume(),(T=!T)?D(660):O()}function D(e=420){if(!T||!w)return;let t=w.createOscillator(),n=w.createGain();t.connect(n).connect(w.destination),t.frequency.value=e,n.gain.value=.06,n.gain.exponentialRampToValueAtTime(1e-4,w.currentTime+.18),t.start(),t.stop(w.currentTime+.19)}function ne(e){let t=e.createGain();t.connect(e.destination);let n=[];function r(n){let r=e.createGain();return r.gain.value=0,n.connect(r).connect(t),r.gain}let i=e.createBiquadFilter();i.type=`lowpass`;let a=r(i),o=[.5,1,2.01].map(t=>{let r=e.createOscillator();return r.type=t===1?`sawtooth`:`triangle`,r.connect(i),r.start(),n.push(r),{osc:r,ratio:t}}),s=e.createBuffer(1,e.sampleRate,e.sampleRate),c=s.getChannelData(0);for(let e=0;e<c.length;e++)c[e]=Math.random()*2-1;let l=e.createBufferSource();l.buffer=s,l.loop=!0,l.start(),n.push(l);function u(t,n){let i=e.createBiquadFilter();return i.type=`bandpass`,i.frequency.value=t,i.Q.value=n,l.connect(i),{level:r(i),freq:i.frequency}}let d=u(1300,22),f=u(480,1);return{update(t){let n=e.currentTime,r=t.engineRpm*t.cylinders/120;for(let{osc:e,ratio:t}of o)e.frequency.setTargetAtTime(r*t,n,.026);i.frequency.setTargetAtTime(340+r*4,n,.04),a.setTargetAtTime(t.shifting?.018:t.limited?.044:.082,n,.015),d.freq.setTargetAtTime(920+t.engineRpm*.09+85*Math.sin(n*38),n,.012),d.level.setTargetAtTime(t.spinning?.85:0,n,.017),t.change&&(f.level.cancelScheduledValues(n),f.level.setValueAtTime(.75,n),f.level.exponentialRampToValueAtTime(1e-4,n+.15))},stop(){n.forEach(e=>e.stop()),t.disconnect()}}}function O(){te?.stop(),te=void 0}function re(n,a,c,l,u){let d=Math.floor(c/3),f=s[c],p=i[a.model],ee=function(t,n){let{motor:r,vehicle:i,grip:a,ratios:s,shiftMs:c,nitrous:l}=m(t);return e(i,r,{ratios:s,shiftMs:c,mode:t.auto?`automatic`:`manual`},{grip:a*o[n].grip,clutch:t.clutch,rpm:t.rpm,nitrous:l})}(a,d),h=i[f.car],g=a.auto?`Auto`:`Manual`,_=a.fitted.includes(`nitro`);n.innerHTML=`<div class="race">
    <header><div><small>${o[d].name} / ¼ mile</small><h3>vs. ${f.rival} · ${f.target.toFixed(1)} s</h3></div>
      <div class="bars"><div>You <span><i id="you"></i></span></div><div>${f.rival}<span><i id="them"></i></span></div></div>
      <div class="row"><button id="sound">Sound ${T?`on`:`off`}</button><button id="pause">Esc · Pause</button></div></header>
    <div class="strip">
      ${C(d)}
      <div class="rail"></div>
      <div class="marker"></div>
      <div class="line"></div><div class="stripes"></div>
      <div class="enemy">${x(f.car,f.car===a.model?`#ffbf51`:h.color,!0)}</div>
      <div class="driver ${p.drive}"><i></i><i></i>${x(a.model,a.paint,a.fitted.includes(`tires`))}</div>
      <svg class="dial" viewBox="-100 -100 200 200" role="img" aria-label="Tachometer and shift light">
        <circle r="96" fill="#100f1eee" stroke="#ffffff50" stroke-width="2"/>
        <g transform="rotate(140)" fill="none" stroke-width="9">
          <circle r="83" stroke="#474358" pathLength="360" stroke-dasharray="260 100"/>
          <circle r="83" stroke="#ff523e" pathLength="360" stroke-dasharray="26 334" transform="rotate(234)"/>
          <circle id="sweep" r="83" stroke="#70ecc0" pathLength="360" stroke-dasharray="0 360"/>
        </g>
        ${Array.from({length:41},(e,t)=>`<path transform="rotate(${-130+t*6.5})" d="M0 -76v${t%5?4:10}" stroke="#fff5dc" stroke-width="${t%5?1:2}"/>`).join(``)}
        <g fill="#fff5dc" text-anchor="middle">
          <text y="-35" font-size="12">RPM</text><text id="digital" y="3" font-size="35" font-weight="bold"></text>
          <text x="-51" y="60" font-size="12">0</text><text x="51" y="60" font-size="12">${p.red}</text>
        </g>
        <path id="needle" d="M-3 -47L0 -88L3 -47Z" fill="#fff"/>
        <circle id="lamp" cy="32" r="14" fill="#413c50" stroke="#ffffff50" stroke-width="2"/>
      </svg>
      <div class="signal"><small id="lights"></small><h2 id="call">Stage</h2><span id="prompt">Press Space when ready</span></div>
    </div>
    <div class="panel">
      <div class="readouts">
        <div><small>${g} · Gear</small><strong id="gear">1</strong></div>
        <div><small>RPM / ${p.red}</small><strong id="rpmLive">${a.rpm}</strong><div class="tach"><i></i></div></div>
        <div><small>mph</small><strong id="speed">0.0</strong></div>
        <div><small>Time · s</small><strong id="et">0.000</strong></div>
        <div><small>Feet</small><strong id="feet">0</strong></div>
      </div>
      <div class="row controls"><button class="primary" id="launch">Space · Stage</button>
        ${a.auto?``:`<button id="down" disabled>↓ Down</button><button id="up" disabled>↑ Up</button>`}
        ${_?`<button id="spray" disabled>N · Nitrous</button>`:``}
        <button id="leave">Back to events</button>
      </div>
    </div>
    <div class="paused" hidden><article><h2>Paused</h2><p>Ready to get back on the strip?</p><div class="row"><button id="resume" class="primary">Resume</button><button id="exit">Leave race</button></div></article></div>
  </div>`;let v=e=>n.querySelector(e),y=e=>v(`#`+e),b=y(`launch`),S=v(`.driver`),re=v(`.enemy`),k=S.querySelectorAll(`.spokes`),A=re.querySelectorAll(`.spokes`),j=v(`#lights`),M=v(`#call`),N=v(`#prompt`),P=v(`.tach i`),F=1;function ie(e,t=!1,n=!1){let r=260*e/p.red;v(`#digital`).textContent=String(Math.round(e)),v(`#needle`).setAttribute(`transform`,`rotate(`+(r-130)+`)`),v(`#sweep`).setAttribute(`stroke-dasharray`,r+` 360`);let i=n?`#ff4232`:t?`#ffe44d`:``;v(`#lamp`).style.fill=i,v(`#lamp`).style.filter=i?`drop-shadow(0 0 10px `+i+`)`:``,v(`#sweep`).style.stroke=i}ie(a.rpm),y(`sound`).onclick=()=>{E(),y(`sound`).textContent=T?`Sound on`:`Sound off`};let I=1/0,L=1/0,R=0,z=0,B=!1,V=0,H=-1,U=0,W=()=>{if(R||B||isFinite(L))return;let e=performance.now();isFinite(I)?e<I?(B=!0,l()):(L=e,b.hidden=!0,j.textContent=`RT `+((e-I)/1e3).toFixed(3)+` s`,j.style.color=`#6df9bf`):(I=e+2300+Math.random()*650,b.textContent=`Space · Launch`,y(`leave`).hidden=!0)};function G(e,i=!1){if(R||B)return;let o=performance.now();if(!isFinite(I))return;let s=(o-I)/1e3,u=ee(Math.max(0,(o-L)/1e3),e,i),d=u.finished?(L-I)/1e3+u.time:s,m=Math.max(0,(d-.28)/(f.target-.28)),h=t*m**1.55,b=u.metres/t,x=isFinite(L);v(`#you`).style.width=b*100+`%`,v(`#them`).style.width=Math.min(1,m**1.55)*100+`%`;let C=17+b*23,E=(h-u.metres)*5,z=E>0?68-C:C;if(S.style.left=C+`%`,re.style.left=C+3+z*Math.tanh(E/z)+`%`,v(`.line`).style.left=C+29+Math.min(70,(t-u.metres)*5)+`%`,v(`.rail`).style.backgroundPositionX=-u.metres*23+`px`,v(`.marker`).style.left=106-u.metres%50*2.4+`%`,v(`.stripes`).style.backgroundPositionX=-u.metres*5*n.clientWidth/100+`px`,v(`.scene`).style.transform=`translateX(`+-b*30+`%)`,k.forEach(e=>e.setAttribute(`transform`,`rotate(`+(u.metres*187+u.spin*450)+`)`)),A.forEach(e=>e.setAttribute(`transform`,`rotate(`+h*187+`)`)),S.classList.toggle(`smoke`,u.spinning),S.classList.toggle(`boost`,u.boost),function(e){w&&T&&(te??=ne(w)).update(e)}({...u,change:F!==u.gear,cylinders:a.model===3?8:a.model===5?6:4}),F=u.gear,ie(u.engineRpm,u.shiftLight,u.limited),!x){let e=Math.max(0,Math.ceil(-s*1.45));e!==H&&(H=e,j.textContent=e?`● `.repeat(Math.min(e,3)):`● ● ●`,j.style.color=e?`#ffc246`:`#61ffc2`,M.textContent=e?`Wait`:`GO!`,M.style.color=e?`#fff3de`:`#61ffc2`,N.textContent=e?`Launch on green`:`Press Space`,D(e?370:880))}else u.rejected&&(U=o+400),a.auto||(y(`up`).disabled=u.shifting||u.gear===5,y(`down`).disabled=u.shifting||u.gear===1),_&&(y(`spray`).disabled=!u.available),M.textContent=o<U?`Blocked`:u.spinning?`Wheelspin`:u.boost?`Nitrous`:``,M.style.color=u.limited?`#ff5743`:u.shiftLight?`#ffdb54`:`#fff6df`,N.textContent=u.split?`60 ft · `+u.split.toFixed(3)+` s`:``,v(`#gear`).textContent=u.shifting?u.gear+`→`+u.target:String(u.gear),v(`#rpmLive`).textContent=String(Math.round(u.engineRpm)),v(`#speed`).textContent=(u.speedMps/r.mph).toFixed(1),v(`#et`).textContent=u.time.toFixed(3),v(`#feet`).textContent=String(Math.round(u.metres/r.foot)),P.style.width=u.engineRpm/p.red*100+`%`,P.style.background=u.limited?`#ff5047`:u.shiftLight?`#ffdb54`:`#6df9bf`,u.finished&&(B=!0,O(),M.textContent=`Finish`,M.style.color=`#fff5dc`,n.querySelectorAll(`button`).forEach(e=>e.disabled=!0),V=window.setTimeout(()=>l({rt:(L-I)/1e3,et:u.time,split:u.split,speed:u.speedMps,spin:u.spin,limiter:u.limiter,event:c,build:g+` · `+a.rpm+` rpm · `+a.clutch+` s · `+(a.fitted.join(` / `)||`Stock`)}),800))}function K(){G(),B||(z=requestAnimationFrame(K))}function q(){if(B)return;let e=performance.now();R?(I+=e-R,L+=e-R,R=0):(R=e,O()),v(`.paused`).hidden=!R}let J=()=>{!R&&isFinite(I)&&q()},Y=e=>{[`Escape`,`Space`,`ArrowUp`,`ArrowDown`,`KeyN`].includes(e.code)&&(e.preventDefault(),e.repeat||(e.code===`Escape`?q():e.code===`Space`?W():isFinite(L)&&(e.code===`KeyN`?G(void 0,!0):a.auto||G(e.code===`ArrowUp`?1:-1))))};return y(`pause`).onclick=y(`resume`).onclick=q,y(`leave`).onclick=y(`exit`).onclick=u,b.onclick=W,a.auto||(y(`up`).onclick=()=>G(1),y(`down`).onclick=()=>G(-1)),_&&(y(`spray`).onclick=()=>G(void 0,!0)),P.style.width=a.rpm/p.red*100+`%`,window.addEventListener(`keydown`,Y),window.addEventListener(`blur`,J),K(),()=>{O(),cancelAnimationFrame(z),clearTimeout(V),window.removeEventListener(`keydown`,Y),window.removeEventListener(`blur`,J)}}var k=document.querySelector(`main`),A=document.querySelector(`dialog`),j=document.querySelector(`#notice`),M=e=>`$`+Math.abs(e).toLocaleString(`en-US`),N=`<svg width="25" height="20" viewBox="0 0 25 20" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M1 10H23M14 1L23 10L14 19"/></svg>`,P=`<span class="brand"><i></i>DragRaceSim</span>`,F=`<span class="wordmark">Orlando <em>Nights</em></span>`,ie=[`#fff4dd`,`#ff523b`,`#febf46`,`#60d9be`,`#4882ff`,`#a98be8`,`#ef82b6`,`#4a4965`],I=(e,t,n=``,r=!1)=>`<button data-do="${e}" class="${n}" ${r?`disabled`:``}>${t}</button>`,L=(e,t,n=!1)=>I(e,t+N,`primary`,n),R=(e,t)=>`<div><small>${e}</small><strong>${t}</strong></div>`,z=e=>e?e.toFixed(3)+` s`:`—`,B=()=>I(`audio`,`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9H6L12 4V20L6 15H3Z"/><path d="${T?`M16 8Q20 12 16 16M19 5Q26 12 19 19`:`M16 9L22 15M22 9L16 15`}"/></svg> Sound ${T?`on`:`off`}`,`sound`),V=c(),H,U=`home`,W=0,G=0,K,q,J=()=>V.garage[V.active],Y=()=>I(`wallet`,M(V.cash),`cash`),ae=()=>{H?.write(V).catch(()=>{j.textContent=`Save failed · Keep this tab open and check browser storage.`})};function X(e){A.innerHTML=e,A.showModal()}function Z(e,t,n,r){X(`<small>Orlando Nights</small><h2>${e}</h2><p>${t}</p><div class="row">${I(`close`,`Cancel`)}${L(n,r)}</div>`)}function oe(){return`<header class="nav">${I(`home`,F,`plain`)}<nav>
    ${[[`garage`,`Garage`],[`events`,`Race`],[`parts`,`Parts shop`],[`market`,`Car lot`]].map(([e,t])=>I(e,t,e===U?`here`:``)).join(``)}
  </nav><div class="row">${Y()}${I(`guide`,`?`,`help`)}${B()}</div></header>`}function Q(e,t,n=``){return`<div class="heading"><div><small class="eyebrow">${e}</small><h2>${t}</h2></div>${n}</div>`}function se(e){let{motor:t,vehicle:n}=m(e);return R(`Drive`,i[e.model].drive)+R(`Power`,Math.round(t.peakPower.watts/r.horsepower)+` hp`)+R(`Torque`,Math.round(t.peakTorque.torqueNm/r.poundFoot)+` lb-ft`)+R(`Weight`,Math.round(n.massKg/r.pound)+` lb`)}function ce(){return`${Q(J()?`Used imports & domestics`:`Choose your first ride`,`Car lot`,J()?``:I(`home`,`← Back`))}
    <div class="grid">${i.map((e,t)=>{let n=V.garage.findIndex(e=>e.model===t),r=V.garage[n],i=e.price-V.cash;return`<article class="listing"><div class="row spread"><small>${e.year} &nbsp; / &nbsp; ${e.drive}</small><b>${r?`Owned`:M(e.price)}</b></div>
        ${x(t,r?.paint)}<h3>${e.name}</h3>
        <div class="stats">${se(r??{model:t,fitted:[]})}</div>
        ${r?I(`drive:`+n,n===V.active?`Current car`:`Drive`,`wide`,n===V.active):I(`offer:`+t,i>0?M(i)+` short`:`Buy car `+N,`wide primary`,i>0)}
      </article>`}).join(``)}</div>`}function le(){let e=J(),t=i[e.model],n=s[V.cleared.length];return`${Q(`My garage  /  `+V.garage.length+` of 6`,t.name,L(`events`,`Select race`))}
  <div class="showroom">${C(0)}${x(e.model,e.paint,e.fitted.includes(`tires`))}
    <div class="paint"><small>Paint</small>${[...new Set([t.color,...ie])].map(t=>`<button aria-label="Paint ${t}" style="background:${t}" data-do="color:${t}" class="${e.paint===t?`picked`:``}"></button>`).join(``)}</div>
  </div>
  <article class="row spread build"><div class="stats">${se(e)}${R(`Best ¼ mi`,z(e.best))}</div>
    <div class="row">${I(`parts`,`Parts shop · `+e.fitted.length+` fitted`)}${I(`market`,`Car lot`)}</div>
  </article>
  <div class="twocol">
    <article><small>${n?`Next rival`:`All rivals beaten`} · ${V.cleared.length} / 9</small>
      <h3>${n?n.rival+` at `+o[Math.floor(V.cleared.length/3)].name:`Orlando champion`}</h3>
      <div class="progress"><i style="width:${V.cleared.length/9*100}%"></i></div>
      <p>${V.wins} wins &nbsp; / &nbsp; ${V.runs} runs &nbsp; · &nbsp; ${n?`Beat `+z(n.target)+` including reaction`:`Keep racing for cash and personal bests.`}</p>
    </article>
    <article><div class="row spread"><small>My cars</small>${V.garage.length>1?I(`sell`,`Sell current · `+M(d(e)),`link`):``}</div>
    <div class="row fleet">${V.garage.map((e,t)=>I(`drive:`+t,x(e.model,e.paint),V.active===t?`selected`:``)).join(``)}${I(`market`,`+`)}</div></article>
  </div>`}function ue(){let e=J();return`${Q(i[e.model].name,`Parts shop`,I(`garage`,`← Garage`))}
    <article class="row spread summary">${x(e.model,e.paint,e.fitted.includes(`tires`))}<div class="stats">${se(e)}</div>${I(`stock`,`Restore stock`,``,!e.fitted.length)}</article>
    <p>Prices include installation. Keep removed parts and refit them for free on this car.</p>
    <div class="grid parts">${a.map(t=>{let n=p(e,t),r=e.owned.includes(t.id),i=e.fitted.includes(t.id),a=!r&&t.price>V.cash;return`<article class="${i?`installed`:``}"><div class="row spread"><small>${t.type}</small><b>${i?`✓ Fitted`:r?`Owned`:M(t.price)}</b></div>
        <h3>${t.name}</h3><p>${t.effect}</p>
        ${I((r?`fit:`:`quote:`)+t.id,n||(a?M(t.price-V.cash)+` short`:i?`Remove`:r?`Install`:`Buy & install`),`wide`,!!n||a)}</article>`}).join(``)}</div>`}function de(){let e=J(),t=s[W],n=Math.floor(W/3);return`${Q(`Underground series   /   ¼ mile`,`Race select`,I(`garage`,`← Garage`))}
    <div class="grid tracks">${o.map((e,t)=>`<article class="${n===t?`selected`:``}">
      <div class="place">${C(t)}<div><small>0${t+1} / ${e.area}</small><h3>${e.name}</h3></div></div>
      <p>${e.surface} · ${Math.round(e.grip*100)}% grip</p>
      ${s.slice(3*t,3*t+3).map((e,n)=>{let r=t*3+n,i=h(V,r);return I(`event:`+r,`<span>${V.cleared.includes(r)?`✓ `:``}${e.rival}</span> <span>${e.target.toFixed(1)} s</span><span>${i?M(e.prize):`Locked`}</span>`,r===W?`selected`:``,!i)}).join(``)}</article>`).join(``)}</div>
    <article class="prep">
      <div><small>${i[e.model].name} vs. ${t.rival}</small><h3>Beat ${t.target.toFixed(1)} s</h3>
        <p>Includes reaction · ${M(t.prize)} win ${V.cleared.includes(W)?``:`+ $500 first win`} · ${M(Math.round(t.prize*.25))} loss</p></div>
      <div class="tune">
        <label>Launch RPM <output>${e.rpm}</output><input type="range" min="1500" max="${i[e.model].red-500}" step="100" value="${e.rpm}" id="rpm"></label>
        <label>Clutch feather <output>${e.clutch.toFixed(2)} s</output><input type="range" min=".12" max="1.32" step=".04" value="${e.clutch}" id="clutch"></label>
      </div>
      <div><div class="row">${I(`auto`,`Auto`,e.auto?`selected`:``)}${I(`manual`,`Manual`,e.auto?``:`selected`)}</div>${L(`stage`,`Go to line`)}</div>
    </article>
    <p>Win to unlock the next rival. Entry is free. Lower launch RPM or extend clutch engagement to reduce wheelspin.</p>`}function et(e){q?.(),q=void 0;let t=s[W],n=e&&g(V,e),a=J();n&&ae();let c=n?.first&&V.cleared.length===s.length,l=n?c?`Orlando champion`:n.win?`You win`:`Outrun`:`False start`,u=e?e.et+e.rt:0;D(n?.win?880:180);let d=e=>`<div class="stats">${R(`Reaction`,z(e.rt))}${R(`60 ft`,z(e.split))}${R(`¼ mile`,z(e.et))}${R(`Trap`,(e.speed/r.mph).toFixed(1)+` mph`)}</div>`;U=`result`,k.innerHTML=oe()+`<section class="wrap slip">${Q(o[Math.floor(W/3)].name+` / Time slip`,l,n?`<h3>+`+M(n.cash)+`</h3>`:``)}
    <article>${e&&n?`<small>${a.best===e.et?`Personal best  /  `:``}${i[a.model].name} · ${e.build}</small>
      ${d(e)}<div class="row spread"><h3>You &nbsp; ${z(u)}</h3><em>${Math.abs(u-t.target).toFixed(3)} s margin</em><h3>${t.rival} &nbsp; ${z(t.target)}</h3></div>
      <p>Wheelspin ${e.spin.toFixed(2)} s · Limiter ${e.limiter.toFixed(2)} s · ${e.limiter>.3?`Shift on the yellow cue to avoid the limiter.`:e.spin>1?`Try drag radials or a gentler launch.`:e.rt>.45?`React sooner on green.`:`Try a power upgrade for a faster pass.`}</p>
      ${n.previous?`<hr><small>Previous · ${n.previous.build}</small>${d(n.previous)}`:``}`:`<h3>You left before green.</h3><p>No payout or time recorded. Wait for GO, then press Space.</p>`}
      <hr><div class="row spread">${I(`garage`,`Garage`)}${I(`parts`,`Parts shop`)}${I(`events`,`Events`)}${L(`stage`,`Retry`)}
      ${n?.win&&W<8?L(`event:`+(W+1),`Next rival`):``}</div></article></section>`}function $(e){if(q?.(),q=void 0,U=e,e===`stage`){q=re(k,J(),W,et,()=>$(`events`));return}let t=e===`market`?ce:e===`garage`?le:e===`parts`?ue:de;k.innerHTML=e===`home`?`<div class="home">
    <header>${P}${B()}</header>
    <section class="intro">
      <small class="eyebrow">Orlando, FL &nbsp; / &nbsp; 2004</small>
      <h1>Orlando<br><em>Nights</em></h1>
      <div class="subtitle"><i></i> Street drag racing</div>
      <div class="menu">
        ${J()?L(`garage`,`Continue career`):L(`new`,`Start career`)}
        ${J()?I(`new`,`New career`,`alt`):``}
        ${I(`guide`,`<span class="question">?</span> How to play`,`alt`)}
      </div>
    </section>
    <footer><span>01 &nbsp; / &nbsp; Title screen</span><i></i><span>¼ mile &nbsp; • &nbsp; Single player</span></footer>
  </div>`:(J()?oe():`<header>${P}${Y()}</header>`)+`<section class="wrap">${t()}</section>`,!J()&&e!==`home`&&k.querySelector(`.cash`).setAttribute(`disabled`,``),window.scrollTo(0,G),G=0}function tt(e){let[t,n]=e.split(`:`),r=Number(n),o=J();switch(A.close(),D(),t){case`close`:return;case`audio`:E(),k.querySelector(`.sound`).outerHTML=B();return;case`guide`:return X(`<small>Driver briefing</small><h2>How to play</h2>
      <p>Buy a car with your $4,500. Beat all nine rivals to become Orlando champion. Race again for cash and quicker times.</p>
      <p><kbd>Space</kbd> Stage, then press again on green. Your reaction plus quarter-mile time must beat the rival. Jump the lights and the pass is void.</p>
      <p><kbd>↑</kbd> Shift up on yellow in manual. <kbd>↓</kbd> Downshift. Auto shifts for you.</p>
      <p><kbd>N</kbd> Fire installed nitrous once per run. <kbd>Esc</kbd> Pause.</p>
      <p>Progress saves in this browser. Clearing site data erases your career.</p>${L(`close`,`Got it`)}`);case`wallet`:return X(`<small>Last 20 transactions</small><h2>${M(V.cash)}</h2><div class="ledger">${V.history.map(e=>`<div class="row spread"><span>${e.label}</span><b>${e.value<0?`−`:`+`}${M(e.value)}</b></div>`).join(``)}</div>${I(`close`,`Close`)}`);case`new`:return o?Z(`Start over?`,`Buying your first car will replace the current career in this browser.`,`restart`,`Choose car`):$(`market`);case`restart`:K=V;break;case`offer`:return Z(i[r].name,`${M(i[r].price)} · ${M(V.cash-i[r].price)} remaining${K?` · Replaces your saved career`:``}`,`buy:`+r,`Confirm purchase`);case`buy`:if(!u(V,r))return;K=void 0,W=Math.min(8,V.cleared.length);break;case`sell`:return Z(`Sell `+i[o.model].name+`?`,`Includes all parts and removes this car’s records.`,`sold`,`Sell · `+M(d(o)));case`sold`:f(V);break;case`drive`:V.active=r;break;case`color`:o.paint=n;break;case`quote`:{let e=a.find(e=>e.id===n);return Z(e.name,e.effect+` · `+M(V.cash-e.price)+` remaining`,`fit:`+n,`Install · `+M(e.price))}case`fit`:ee(V,n);break;case`stock`:o.fitted=[];break;case`auto`:case`manual`:o.auto=t===`auto`;break;case`event`:return h(V,r)?(W=r,$(`events`)):void 0;case`home`:return K&&(V=K),K=void 0,$(`home`);case`events`:return W=Math.min(8,V.cleared.length),$(`events`);default:return $(t)}if(t===`restart`)return V=c(),$(`market`);ae(),[`fit`,`stock`,`color`,`auto`,`manual`].includes(t)?(G=window.scrollY,$(U)):$(`garage`)}document.addEventListener(`click`,e=>{let t=e.target.closest(`button`)?.dataset.do;t&&tt(t)}),k.oninput=e=>{let t=e.target;(t.id===`rpm`||t.id===`clutch`)&&(J()[t.id]=t.valueAsNumber,t.previousElementSibling.textContent=t.id===`rpm`?t.value:t.valueAsNumber.toFixed(2)+` s`,ae())},async function(){try{H=await _(),V=H.initial??c(),W=Math.min(8,V.cleared.length)}catch{j.textContent=`Storage unavailable · This session will not save.`}$(`home`)}();