import React from 'react';
import { Lightbulb, Sparkles, BookOpen, CheckCircle2, Info } from 'lucide-react';

// Chooses a vibrant, topic-matched inline SVG picture + simple beginner concept guide for ANY question
function detectScene(subject = '', topic = '', text = '', explanation = '') {
  const blob = `${subject} ${topic} ${text} ${explanation}`.toLowerCase();

  if (blob.includes('isro') || blob.includes('navic') || blob.includes('sriharikota') || blob.includes('space') || blob.includes('satellite') || blob.includes('gaganyaan') || blob.includes('chandrayaan')) {
    return 'space_isro';
  }
  if (blob.includes('vitamin') || blob.includes('scurvy') || blob.includes('rickets') || blob.includes('sunlight') || blob.includes('deficiency')) {
    return 'vitamins';
  }
  if (blob.includes('blood') || blob.includes('heart') || blob.includes('cell') || blob.includes('mitochondria') || blob.includes('rbc') || blob.includes('wbc') || blob.includes('kidney') || blob.includes('biology')) {
    return 'biology_body';
  }
  if (blob.includes('acid') || blob.includes('ph ') || blob.includes('litmus') || blob.includes('soda') || blob.includes('chemistry') || blob.includes('metal') || blob.includes('alloy')) {
    return 'chemistry_ph';
  }
  if (blob.includes('mirror') || blob.includes('lens') || blob.includes('light') || blob.includes('myopia') || blob.includes('ohm') || blob.includes('sound') || blob.includes('newton') || blob.includes('physics') || blob.includes('heat') || blob.includes('ozone') || blob.includes('stratosphere')) {
    return 'physics_optics';
  }
  if (blob.includes('buddha') || blob.includes('jain') || blob.includes('ashoka') || blob.includes('indus') || blob.includes('lothal') || blob.includes('harappa') || blob.includes('vedic') || blob.includes('mughal') || blob.includes('panipat') || blob.includes('vijayanagara') || blob.includes('gandhi') || blob.includes('1857') || blob.includes('1947') || blob.includes('history') || blob.includes('satavahana') || blob.includes('alluri') || blob.includes('prakasam')) {
    return 'history_timeline';
  }
  if (blob.includes('river') || blob.includes('dam') || blob.includes('godavari') || blob.includes('krishna') || blob.includes('kolleru') || blob.includes('pulicat') || blob.includes('coast') || blob.includes('monsoon') || blob.includes('soil') || blob.includes('mountain') || blob.includes('pass') || blob.includes('port') || blob.includes('park') || blob.includes('tiger') || blob.includes('geography') || blob.includes('jindhagada')) {
    return 'geography_nature';
  }
  if (blob.includes('article') || blob.includes('constitution') || blob.includes('preamble') || blob.includes('parliament') || blob.includes('president') || blob.includes('court') || blob.includes('writ') || blob.includes('panchayat') || blob.includes('amendment') || blob.includes('polity') || blob.includes('fundamental') || blob.includes('election')) {
    return 'polity_constitution';
  }
  if (blob.includes('rbi') || blob.includes('gdp') || blob.includes('gst') || blob.includes('budget') || blob.includes('bank') || blob.includes('inflation') || blob.includes('economy') || blob.includes('bharosa') || blob.includes('vandanam') || blob.includes('sukhibhava') || blob.includes('deepam') || blob.includes('scheme')) {
    return 'economy_rupee';
  }
  if (blob.includes('andhra') || blob.includes('kuchipudi') || blob.includes('amaravati') || blob.includes('tirupati') || blob.includes('visakhapatnam') || blob.includes('etikoppaka') || blob.includes('award') || blob.includes('sport') || blob.includes('day') || blob.includes('current affairs')) {
    return 'ap_gk_awards';
  }
  if (blob.includes('percent') || blob.includes('%') || blob.includes('profit') || blob.includes('loss') || blob.includes('discount') || blob.includes('interest')) {
    return 'math_percent';
  }
  if (blob.includes('divid') || blob.includes('÷') || blob.includes('chocolate') || blob.includes('fraction') || blob.includes('bodmas') || blob.includes('lcm') || blob.includes('hcf') || blob.includes('train') || blob.includes('work') || blob.includes('average') || blob.includes('ratio') || blob.includes('math') || blob.includes('area') || blob.includes('square') || blob.includes('cube')) {
    return 'math_visual';
  }
  if (blob.includes('direction') || blob.includes('north') || blob.includes('clock') || blob.includes('angle') || blob.includes('blood relation') || blob.includes('series') || blob.includes('coding') || blob.includes('syllogism') || blob.includes('venn') || blob.includes('reasoning')) {
    return 'reasoning_logic';
  }
  if (blob.includes('english') || blob.includes('noun') || blob.includes('verb') || blob.includes('tense') || blob.includes('passive') || blob.includes('preposition') || blob.includes('article') || blob.includes('synonym') || blob.includes('antonym') || blob.includes('idiom') || blob.includes('grammar')) {
    return 'english_grammar';
  }
  return 'general_gk';
}

function getSimpleConceptTip(scene, subject, topic) {
  switch (scene) {
    case 'space_isro':
      return 'Remember: India launches rockets from Sriharikota (Tirupati dist, AP). NavIC is India’s own GPS constellation.';
    case 'vitamins':
      return 'Easy Memory Trick: Water-soluble vitamins = B & C. Fat-soluble = K, E, D, A ("KEDA").';
    case 'biology_body':
      return 'Body Picture Tip: RBC = Oxygen delivery vans, WBC = Body Police fighting germs, Mitochondria = Powerhouse.';
    case 'chemistry_ph':
      return 'pH Picture Rule: Below 7 = Acid (sour, turns Blue litmus Red). 7 = Neutral water. Above 7 = Base (soapy, Red → Blue).';
    case 'physics_optics':
      return 'Mirror Picture Rule: Convex = Wide view (Bike side mirror). Concave = Focused beam (Headlight/Torch).';
    case 'history_timeline':
      return 'History Story Tip: Place every event on the timeline: Ancient (Indus → Buddha/Ashoka) → Medieval (Vijayanagara/Mughals) → Modern (1857–1947).';
    case 'geography_nature':
      return 'Map Picture Tip: East-flowing rivers (Godavari, Krishna) build fertile Deltas; West-flowing (Narmada, Tapi) form Estuaries.';
    case 'polity_constitution':
      return 'Polity Tip: Fundamental Rights (Art 14–32) protect citizens; Article 32 lets you go straight to Supreme Court.';
    case 'economy_rupee':
      return 'Economy Tip: Link every rule to ₹100 or a bank: Higher Repo Rate makes loans costlier and cools down inflation.';
    case 'ap_gk_awards':
      return 'AP GK Tip: Remember 3 anchor dates: 1 Oct 1953 (Andhra State, Kurnool) → 1 Nov 1956 (AP) → 2 June 2014 (Bifurcation).';
    case 'math_percent':
      return 'Easy Maths Tip: Always picture ₹100! 10% = divide by 10, 25% = quarter (÷4), 50% = half (÷2).';
    case 'math_visual':
      return 'Zero-to-Hero Tip: Break big numbers into chocolates, equal groups, or simple steps without skipping any line.';
    case 'reasoning_logic':
      return 'Reasoning Tip: Never solve in your head — draw a quick compass, circle, or arrow jump in 5 seconds!';
    case 'english_grammar':
      return 'Grammar Tip: Always check Subject (who) + Verb (action) + Sound (for A/An) + Time word (for Tense).';
    default:
      return `Concept Focus (${subject || 'GK'}${topic ? ` • ${topic}` : ''}): Connect the key fact to one clear mental picture so you never forget it.`;
  }
}

function renderPictureSvg(scene, subject, topic) {
  switch (scene) {
    case 'space_isro':
      return (
        <svg viewBox="0 0 260 150" className="w-full h-36 rounded-xl">
          <defs>
            <linearGradient id="skySpace" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#1e3a8a" />
            </linearGradient>
          </defs>
          <rect width="260" height="150" rx="12" fill="url(#skySpace)" />
          <circle cx="40" cy="30" r="2" fill="#fde047" />
          <circle cx="210" cy="25" r="2.5" fill="#fde047" />
          <circle cx="195" cy="70" r="18" fill="#38bdf8" opacity="0.25" stroke="#38bdf8" strokeWidth="1.5" />
          <path d="M90 120 Q150 40 225 48" fill="none" stroke="#f97316" strokeWidth="2" strokeDasharray="4 4" />
          {/* Rocket */}
          <g transform="translate(80,48) rotate(-25)">
            <rect x="0" y="15" width="16" height="42" rx="6" fill="#f8fafc" />
            <polygon points="8,0 -2,16 18,16" fill="#f97316" />
            <polygon points="0,45 -7,58 0,55" fill="#ea580c" />
            <polygon points="16,45 23,58 16,55" fill="#ea580c" />
            <circle cx="8" cy="30" r="4" fill="#0284c7" />
            <polygon points="4,58 8,72 12,58" fill="#facc15" />
          </g>
          {/* Satellite */}
          <rect x="184" y="64" width="22" height="12" rx="2" fill="#fbbf24" />
          <rect x="166" y="66" width="16" height="8" fill="#60a5fa" />
          <rect x="208" y="66" width="16" height="8" fill="#60a5fa" />
          <rect x="10" y="124" width="240" height="20" rx="6" fill="#064e3b" />
          <text x="130" y="138" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#a7f3d0">ISRO • SHAR Sriharikota • NavIC</text>
        </svg>
      );

    case 'vitamins':
      return (
        <svg viewBox="0 0 260 150" className="w-full h-36 rounded-xl">
          <defs>
            <linearGradient id="vitBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="100%" stopColor="#d1fae5" />
            </linearGradient>
          </defs>
          <rect width="260" height="150" rx="12" fill="url(#vitBg)" />
          {/* Sun (Vit D) */}
          <circle cx="52" cy="48" r="22" fill="#f59e0b" />
          <circle cx="52" cy="48" r="29" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="5 4" />
          <text x="52" y="52" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#fff">Vit D</text>
          <text x="52" y="90" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#92400e">Sunlight → Bones</text>
          {/* Orange/Citrus (Vit C) */}
          <circle cx="135" cy="50" r="22" fill="#fb923c" stroke="#ea580c" strokeWidth="2" />
          <text x="135" y="54" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#fff">Vit C</text>
          <text x="135" y="90" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#9a3412">Citrus → Scurvy</text>
          {/* Carrot (Vit A) */}
          <polygon points="205,28 228,28 216,74" fill="#ef4444" />
          <path d="M216,28 L210,16 M216,28 L222,16" stroke="#16a34a" strokeWidth="3" />
          <text x="216" y="46" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff">A</text>
          <text x="216" y="90" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#7f1d1d">Vision / Night</text>
          <rect x="14" y="106" width="232" height="32" rx="8" fill="#065f46" />
          <text x="130" y="121" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#fff">Water-Soluble: B &amp; C  |  Fat-Soluble: K, E, D, A</text>
          <text x="130" y="133" textAnchor="middle" fontSize="8.5" fill="#a7f3d0">Memory Trick: WB-C (Water) &amp; KEDA (Fat)</text>
        </svg>
      );

    case 'biology_body':
      return (
        <svg viewBox="0 0 260 150" className="w-full h-36 rounded-xl">
          <rect width="260" height="150" rx="12" fill="#fff1f2" />
          {/* RBC */}
          <circle cx="52" cy="52" r="22" fill="#e11d48" />
          <circle cx="52" cy="52" r="10" fill="#be123c" />
          <text x="52" y="56" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff">RBC</text>
          <text x="52" y="88" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#881337">Oxygen Van</text>
          {/* WBC */}
          <circle cx="130" cy="52" r="23" fill="#eff6ff" stroke="#2563eb" strokeWidth="3" />
          <path d="M122 46 Q130 38 138 46 Q142 56 130 62 Q118 56 122 46" fill="#3b82f6" />
          <text x="130" y="88" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#1e3a8a">WBC (Body Police)</text>
          {/* Cell / Mitochondria */}
          <ellipse cx="208" cy="52" rx="28" ry="18" fill="#fef08a" stroke="#ca8a04" strokeWidth="2.5" />
          <path d="M188 52 Q196 42 204 52 T220 52" fill="none" stroke="#a16207" strokeWidth="2" />
          <text x="208" y="88" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#854d0e">Powerhouse (ATP)</text>
          <rect x="14" y="106" width="232" height="32" rx="8" fill="#9f1239" />
          <text x="130" y="121" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#fff">Universal Donor: O-  |  Universal Recipient: AB+</text>
          <text x="130" y="133" textAnchor="middle" fontSize="8.5" fill="#fecdd3">Normal BP: 120/80 mmHg • Heart: 4 Chambers</text>
        </svg>
      );

    case 'chemistry_ph':
      return (
        <svg viewBox="0 0 260 150" className="w-full h-36 rounded-xl">
          <rect width="260" height="150" rx="12" fill="#f8fafc" />
          <text x="130" y="24" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0F2557">Visual pH Scale (0 to 14)</text>
          <rect x="20" y="38" width="75" height="24" rx="4" fill="#ef4444" />
          <rect x="95" y="38" width="70" height="24" fill="#22c55e" />
          <rect x="165" y="38" width="75" height="24" rx="4" fill="#3b82f6" />
          <text x="57" y="54" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff">0–6 ACID</text>
          <text x="130" y="54" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff">7 NEUTRAL</text>
          <text x="202" y="54" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff">8–14 BASE</text>
          <text x="57" y="82" textAnchor="middle" fontSize="9" fill="#b91c1c">Lemon • Vinegar</text>
          <text x="57" y="94" textAnchor="middle" fontSize="8.5" fill="#64748b">Blue Litmus → Red</text>
          <text x="130" y="82" textAnchor="middle" fontSize="9" fill="#15803d">Pure Water</text>
          <text x="130" y="94" textAnchor="middle" fontSize="8.5" fill="#64748b">Blood pH ≈ 7.4</text>
          <text x="202" y="82" textAnchor="middle" fontSize="9" fill="#1d4ed8">Soap • Baking Soda</text>
          <text x="202" y="94" textAnchor="middle" fontSize="8.5" fill="#64748b">Red Litmus → Blue</text>
          <rect x="14" y="108" width="232" height="30" rx="8" fill="#0F2557" />
          <text x="130" y="127" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#fde047">Baking Soda: NaHCO₃ • Bleaching: CaOCl₂</text>
        </svg>
      );

    case 'physics_optics':
      return (
        <svg viewBox="0 0 260 150" className="w-full h-36 rounded-xl">
          <rect width="260" height="150" rx="12" fill="#eff6ff" />
          <text x="130" y="22" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#1e3a8a">Light, Mirrors &amp; Science Visual</text>
          {/* Concave */}
          <path d="M55 40 Q38 70 55 100" fill="none" stroke="#0F2557" strokeWidth="4" />
          <line x1="95" y1="52" x2="45" y2="52" stroke="#f97316" strokeWidth="2" />
          <line x1="95" y1="88" x2="45" y2="88" stroke="#f97316" strokeWidth="2" />
          <line x1="45" y1="52" x2="78" y2="70" stroke="#ea580c" strokeWidth="2" />
          <line x1="45" y1="88" x2="78" y2="70" stroke="#ea580c" strokeWidth="2" />
          <circle cx="78" cy="70" r="3.5" fill="#dc2626" />
          <text x="68" y="114" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0F2557">Concave (Focus)</text>
          {/* Convex */}
          <path d="M180 40 Q198 70 180 100" fill="none" stroke="#0F2557" strokeWidth="4" />
          <line x1="225" y1="54" x2="188" y2="54" stroke="#10b981" strokeWidth="2" />
          <line x1="225" y1="86" x2="188" y2="86" stroke="#10b981" strokeWidth="2" />
          <line x1="188" y1="54" x2="225" y2="38" stroke="#059669" strokeWidth="2" />
          <line x1="188" y1="86" x2="225" y2="102" stroke="#059669" strokeWidth="2" />
          <text x="195" y="114" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#065f46">Convex (Wide View)</text>
          <rect x="14" y="122" width="232" height="22" rx="6" fill="#1e3a8a" />
          <text x="130" y="137" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#fff">Headlight = Concave | Rear Mirror = Convex | Force = Newton</text>
        </svg>
      );

    case 'history_timeline':
      return (
        <svg viewBox="0 0 260 150" className="w-full h-36 rounded-xl">
          <defs>
            <linearGradient id="histBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="100%" stopColor="#ffedd5" />
            </linearGradient>
          </defs>
          <rect width="260" height="150" rx="12" fill="url(#histBg)" />
          <text x="130" y="24" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#9a3412">Indian History Visual Timeline</text>
          <line x1="24" y1="68" x2="236" y2="68" stroke="#c2410c" strokeWidth="3" />
          {[
            { x: 35, yr: '2500 BC', lbl: 'Indus', c: '#ea580c' },
            { x: 92, yr: '261 BC', lbl: 'Ashoka', c: '#d97706' },
            { x: 155, yr: '1336', lbl: 'Vijaya.', c: '#b45309' },
            { x: 218, yr: '1947', lbl: 'Freedom', c: '#15803d' }
          ].map((pt) => (
            <g key={pt.yr}>
              <circle cx={pt.x} cy="68" r="14" fill={pt.c} />
              <text x={pt.x} y="71" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#fff">{pt.yr}</text>
              <text x={pt.x} y="96" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#7c2d12">{pt.lbl}</text>
            </g>
          ))}
          <rect x="14" y="108" width="232" height="30" rx="8" fill="#7c2d12" />
          <text x="130" y="127" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#fef3c7">1857 Revolt → 1885 INC → 1930 Dandi → 1942 Quit India</text>
        </svg>
      );

    case 'geography_nature':
      return (
        <svg viewBox="0 0 260 150" className="w-full h-36 rounded-xl">
          <rect width="260" height="150" rx="12" fill="#ecfeff" />
          {/* Sky & Sun */}
          <circle cx="222" cy="30" r="14" fill="#facc15" />
          {/* Mountains */}
          <polygon points="15,105 55,35 95,105" fill="#0f766e" />
          <polygon points="55,35 42,58 68,58" fill="#ffffff" />
          <polygon points="65,105 100,48 135,105" fill="#115e59" />
          {/* River flowing to sea */}
          <path d="M58 68 Q110 85 150 92 T215 105" fill="none" stroke="#0284c7" strokeWidth="7" strokeLinecap="round" />
          <rect x="180" y="92" width="68" height="24" rx="6" fill="#0369a1" />
          <text x="214" y="107" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#fff">Bay of Bengal</text>
          <text x="125" y="75" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0369a1">River → Delta</text>
          <rect x="14" y="120" width="232" height="22" rx="6" fill="#064e3b" />
          <text x="130" y="135" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#a7f3d0">AP Coast: 974 km • Jindhagada: 1,690 m • Kolleru: Freshwater</text>
        </svg>
      );

    case 'polity_constitution':
      return (
        <svg viewBox="0 0 260 150" className="w-full h-36 rounded-xl">
          <rect width="260" height="150" rx="12" fill="#eef2ff" />
          {/* Constitution Book */}
          <rect x="24" y="26" width="84" height="80" rx="6" fill="#1e3a8a" />
          <rect x="30" y="32" width="72" height="68" rx="4" fill="#312e81" stroke="#fbbf24" strokeWidth="1.5" />
          <text x="66" y="58" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#fde047">CONSTITUTION</text>
          <text x="66" y="72" textAnchor="middle" fontSize="8.5" fill="#fff">26 Nov 1949</text>
          <text x="66" y="85" textAnchor="middle" fontSize="8.5" fill="#a5b4fc">26 Jan 1950</text>
          {/* Pillars / Rights */}
          <rect x="124" y="26" width="116" height="24" rx="6" fill="#f97316" />
          <text x="182" y="42" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#fff">Art 14–32: Rights</text>
          <rect x="124" y="54" width="116" height="24" rx="6" fill="#059669" />
          <text x="182" y="70" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#fff">Art 36–51: DPSP</text>
          <rect x="124" y="82" width="116" height="24" rx="6" fill="#4f46e5" />
          <text x="182" y="98" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#fff">Art 51A: 11 Duties</text>
          <rect x="14" y="116" width="232" height="24" rx="6" fill="#0F2557" />
          <text x="130" y="132" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#fde047">Vote: 18 • Lok Sabha: 25 • Rajya Sabha: 30 • President: 35</text>
        </svg>
      );

    case 'economy_rupee':
      return (
        <svg viewBox="0 0 260 150" className="w-full h-36 rounded-xl">
          <rect width="260" height="150" rx="12" fill="#ecfdf5" />
          <circle cx="56" cy="58" r="28" fill="#10b981" stroke="#047857" strokeWidth="3" />
          <text x="56" y="66" textAnchor="middle" fontSize="24" fontWeight="bold" fill="#fff">₹</text>
          <rect x="102" y="28" width="138" height="20" rx="5" fill="#047857" />
          <text x="171" y="42" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#fff">RBI: Monetary Policy &amp; Repo</text>
          <rect x="102" y="54" width="138" height="20" rx="5" fill="#0284c7" />
          <text x="171" y="68" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#fff">GST (2017): Indirect Tax</text>
          <rect x="102" y="80" width="138" height="20" rx="5" fill="#f97316" />
          <text x="171" y="94" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#fff">Services = Largest GDP Share</text>
          <rect x="14" y="112" width="232" height="26" rx="6" fill="#064e3b" />
          <text x="130" y="129" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#a7f3d0">AP Budget FY27: ₹3,32,205 Cr • Bharosa ₹4,000 • Vandanam ₹15,000</text>
        </svg>
      );

    case 'ap_gk_awards':
      return (
        <svg viewBox="0 0 260 150" className="w-full h-36 rounded-xl">
          <defs>
            <linearGradient id="apBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff7ed" />
              <stop offset="100%" stopColor="#ffe4e6" />
            </linearGradient>
          </defs>
          <rect width="260" height="150" rx="12" fill="url(#apBg)" />
          <text x="130" y="24" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#9f1239">Andhra Pradesh &amp; Current Affairs</text>
          <rect x="20" y="38" width="70" height="58" rx="10" fill="#e11d48" />
          <text x="55" y="62" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#fff">26</text>
          <text x="55" y="78" textAnchor="middle" fontSize="8.5" fill="#ffe4e6">Districts</text>
          <rect x="96" y="38" width="70" height="58" rx="10" fill="#f97316" />
          <text x="131" y="62" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#fff">1953</text>
          <text x="131" y="78" textAnchor="middle" fontSize="8.5" fill="#fff">1956 • 2014</text>
          <rect x="172" y="38" width="70" height="58" rx="10" fill="#0F2557" />
          <text x="207" y="62" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fde047">Kuchipudi</text>
          <text x="207" y="78" textAnchor="middle" fontSize="8" fill="#cbd5e1">Neem • Blackbuck</text>
          <rect x="14" y="108" width="232" height="28" rx="8" fill="#881337" />
          <text x="130" y="126" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#fff">21 Oct: Police Day • 26 Nov: Constitution • 25 Jan: Voters Day</text>
        </svg>
      );

    case 'math_percent':
      return (
        <svg viewBox="0 0 260 150" className="w-full h-36 rounded-xl">
          <rect width="260" height="150" rx="12" fill="#fffbeb" />
          <text x="130" y="24" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#92400e">Easy Percentage Picture (Out of ₹100)</text>
          <rect x="24" y="40" width="212" height="26" rx="8" fill="#e2e8f0" />
          <rect x="24" y="40" width="106" height="26" rx="8" fill="#f97316" />
          <text x="77" y="57" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff">50% = ₹50</text>
          <text x="183" y="57" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#334155">50% = ₹50</text>
          <rect x="24" y="76" width="64" height="26" rx="6" fill="#10b981" />
          <text x="56" y="93" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#fff">10% = ÷10</text>
          <rect x="98" y="76" width="64" height="26" rx="6" fill="#3b82f6" />
          <text x="130" y="93" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#fff">25% = ÷4</text>
          <rect x="172" y="76" width="64" height="26" rx="6" fill="#8b5cf6" />
          <text x="204" y="93" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#fff">20% = ÷5</text>
          <rect x="14" y="114" width="232" height="24" rx="6" fill="#0F2557" />
          <text x="130" y="130" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#fde047">Formula: % = (Part ÷ Total) × 100  |  SI = (P×R×T) ÷ 100</text>
        </svg>
      );

    case 'math_visual':
      return (
        <svg viewBox="0 0 260 150" className="w-full h-36 rounded-xl">
          <rect width="260" height="150" rx="12" fill="#f0f9ff" />
          <text x="130" y="24" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0369a1">Visual Maths Step Card</text>
          <rect x="20" y="38" width="68" height="58" rx="8" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
          <text x="54" y="58" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#92400e">12 ÷ 3</text>
          <text x="54" y="74" textAnchor="middle" fontSize="9" fill="#78350f">4 each</text>
          <text x="54" y="87" textAnchor="middle" fontSize="12">🍫🍫</text>
          <rect x="96" y="38" width="68" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
          <text x="130" y="58" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#166534">BODMAS</text>
          <text x="130" y="74" textAnchor="middle" fontSize="8.5" fill="#15803d">B→O→÷→×</text>
          <text x="130" y="87" textAnchor="middle" fontSize="8.5" fill="#15803d">→ + → −</text>
          <rect x="172" y="38" width="68" height="58" rx="8" fill="#ede9fe" stroke="#7c3aed" strokeWidth="2" />
          <text x="206" y="58" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#5b21b6">A × B</text>
          <text x="206" y="74" textAnchor="middle" fontSize="8.5" fill="#6d28d9">= LCM ×</text>
          <text x="206" y="87" textAnchor="middle" fontSize="8.5" fill="#6d28d9">HCF</text>
          <rect x="14" y="108" width="232" height="28" rx="6" fill="#0F2557" />
          <text x="130" y="126" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#fff">Speed: km/h × 5/18 = m/s  |  Work = LCM(Days)</text>
        </svg>
      );

    case 'reasoning_logic':
      return (
        <svg viewBox="0 0 260 150" className="w-full h-36 rounded-xl">
          <rect width="260" height="150" rx="12" fill="#faf5ff" />
          {/* Compass */}
          <circle cx="58" cy="64" r="30" fill="#fff" stroke="#7c3aed" strokeWidth="2.5" />
          <line x1="58" y1="38" x2="58" y2="90" stroke="#4c1d95" strokeWidth="2" />
          <line x1="32" y1="64" x2="84" y2="64" stroke="#4c1d95" strokeWidth="2" />
          <text x="58" y="33" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#ea580c">N</text>
          <text x="58" y="103" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#4c1d95">S</text>
          <text x="91" y="67" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#4c1d95">E</text>
          <text x="25" y="67" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#4c1d95">W</text>
          {/* Venn */}
          <circle cx="155" cy="64" r="22" fill="#c4b5fd" fillOpacity="0.65" stroke="#6d28d9" strokeWidth="2" />
          <circle cx="184" cy="64" r="22" fill="#fed7aa" fillOpacity="0.65" stroke="#ea580c" strokeWidth="2" />
          <text x="169" y="103" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#5b21b6">Venn / Logic</text>
          <rect x="14" y="114" width="232" height="24" rx="6" fill="#581c87" />
          <text x="130" y="130" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#fde047">EJOTY: 5,10,15,20,25  |  Clock: |30H − 5.5M|</text>
        </svg>
      );

    case 'english_grammar':
      return (
        <svg viewBox="0 0 260 150" className="w-full h-36 rounded-xl">
          <rect width="260" height="150" rx="12" fill="#eef2ff" />
          <text x="130" y="24" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#312e81">English Grammar Visual Map</text>
          <rect x="18" y="38" width="70" height="32" rx="8" fill="#2563eb" />
          <text x="53" y="58" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff">Subject</text>
          <rect x="95" y="38" width="70" height="32" rx="8" fill="#f97316" />
          <text x="130" y="58" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff">Verb</text>
          <rect x="172" y="38" width="70" height="32" rx="8" fill="#059669" />
          <text x="207" y="58" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff">Object</text>
          <rect x="18" y="80" width="108" height="24" rx="6" fill="#fff" stroke="#6366f1" />
          <text x="72" y="96" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#3730a3">A / An = Check SOUND</text>
          <rect x="134" y="80" width="108" height="24" rx="6" fill="#fff" stroke="#f97316" />
          <text x="188" y="96" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#9a3412">Passive = be + V3</text>
          <rect x="14" y="114" width="232" height="24" rx="6" fill="#1e1b4b" />
          <text x="130" y="130" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#fde047">Since = Point | For = Period | Senior/Prefer + TO</text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 260 150" className="w-full h-36 rounded-xl">
          <defs>
            <linearGradient id="gkBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0B1F4D" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>
          <rect width="260" height="150" rx="12" fill="url(#gkBg)" />
          <circle cx="54" cy="58" r="24" fill="#f97316" />
          <text x="54" y="63" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#fff">GK</text>
          <rect x="92" y="34" width="148" height="24" rx="6" fill="#ffffff" fillOpacity="0.18" />
          <text x="166" y="50" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#fde047">{(subject || 'General Knowledge').slice(0, 26)}</text>
          <rect x="92" y="64" width="148" height="24" rx="6" fill="#ffffff" fillOpacity="0.14" />
          <text x="166" y="80" textAnchor="middle" fontSize="9" fill="#e2e8f0">{(topic || 'Key Exam Concept').slice(0, 28)}</text>
          <rect x="14" y="108" width="232" height="28" rx="8" fill="#f97316" />
          <text x="130" y="126" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#fff">Visual Concept Card • AP Constable 2027</text>
        </svg>
      );
  }
}

export default function QuestionVisualExplainer({
  subject = '',
  topic = '',
  questionText = '',
  correctAnswerKey = '',
  correctAnswerText = '',
  explanation = '',
  wrongOptionsExplanation = '',
  mathTrick = '',
  gkFact = '',
  relatedTopic = '',
  compact = false,
  stacked = false
}) {
  const scene = detectScene(subject, topic, questionText, explanation);
  const conceptTip = getSimpleConceptTip(scene, subject, topic);

  return (
    <div className="rounded-2xl bg-gradient-to-br from-slate-50 via-white to-orange-50/40 dark:from-slate-800/80 dark:via-slate-900 dark:to-slate-800/60 border border-orange-200/70 dark:border-slate-700 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-orange-600 dark:text-orange-400">
          <BookOpen className="w-4 h-4" /> Picture &amp; Easy Concept Explanation
        </span>
        {correctAnswerKey && (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 text-xs font-extrabold">
            <CheckCircle2 className="w-3.5 h-3.5" /> Answer: {correctAnswerKey}{correctAnswerText ? ` (${correctAnswerText})` : ''}
          </span>
        )}
      </div>

      <div className={`grid grid-cols-1 ${stacked ? '' : compact ? 'md:grid-cols-12' : 'lg:grid-cols-12'} gap-4 items-center`}>
        {/* Colourful Visual Picture */}
        <div className={`${stacked ? '' : compact ? 'md:col-span-5' : 'lg:col-span-5'} rounded-xl overflow-hidden shadow-xs border border-slate-200/80 dark:border-slate-700 bg-white dark:bg-slate-950 p-1.5`}>
          {renderPictureSvg(scene, subject, topic)}
        </div>

        {/* Simple & Clear Answer Details */}
        <div className={`${stacked ? '' : compact ? 'md:col-span-7' : 'lg:col-span-7'} space-y-2.5 text-xs sm:text-sm`}>
          <div className="p-3 rounded-xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-blue-950 dark:text-blue-100">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-300 mb-0.5 flex items-center gap-1">
              <Info className="w-3.5 h-3.5" /> Concept in Simple Words
            </p>
            <p className="text-xs leading-relaxed font-medium">{conceptTip}</p>
          </div>

          <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F2557] dark:text-orange-400 mb-1">
              Step-by-Step Answer Details
            </p>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {explanation}
            </p>
          </div>
        </div>
      </div>

      {wrongOptionsExplanation && (
        <div className="p-2.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 text-xs text-rose-900 dark:text-rose-200">
          <span className="font-extrabold">Why other options are wrong: </span>
          {wrongOptionsExplanation}
        </div>
      )}

      {(mathTrick || gkFact || relatedTopic) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {mathTrick && (
            <div className="flex items-start gap-2 bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800/60 rounded-xl p-2.5 text-xs text-orange-900 dark:text-orange-200">
              <Sparkles className="w-4 h-4 shrink-0 text-orange-500 mt-0.5" />
              <div><span className="font-bold">Easy Shortcut: </span>{mathTrick}</div>
            </div>
          )}
          {gkFact && (
            <div className="flex items-start gap-2 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 rounded-xl p-2.5 text-xs text-emerald-900 dark:text-emerald-200">
              <Lightbulb className="w-4 h-4 shrink-0 text-emerald-600 mt-0.5" />
              <div><span className="font-bold">Memory GK Fact: </span>{gkFact}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
