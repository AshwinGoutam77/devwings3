import React from "react";

/*
  Device mockups for the service heroes, drawn as inline SVG so they stay sharp,
  use the site fonts and colours, and weigh almost nothing.
  Canvas: 680 x 520. Laptop screen area: x 36–564, y 36–364. Phone screen: x 512–640, y 214–486.
*/

const C = {
  ink: "#10241a",
  green: "#367f23",
  mid: "#5aa82d",
  lime: "#c2f440",
  soft: "#eef6e9",
  line: "#e3ebe0",
  muted: "#8a978f",
  body: "#4f5c55",
};

type Kind = "product" | "digital" | "seo" | "ai";

function Frame({ children, phone }: { children: React.ReactNode; phone: React.ReactNode }) {
  return (
    <>
      {/* glow */}
      <ellipse cx="320" cy="430" rx="280" ry="40" fill={C.green} opacity="0.12" filter="url(#hm-blur)" />
      {/* laptop */}
      <rect x="22" y="22" width="556" height="358" rx="18" fill="#13261a" />
      <rect x="36" y="36" width="528" height="328" rx="8" fill="#ffffff" />
      <path d="M0 384 H600 L584 404 Q580 410 570 410 H30 Q20 410 16 404 Z" fill="url(#hm-base)" />
      <rect x="250" y="384" width="100" height="6" rx="3" fill="#b9c4bc" />
      <g clipPath="url(#hm-screen)">{children}</g>
      {/* phone */}
      <rect x="500" y="200" width="152" height="300" rx="26" fill="#13261a" filter="url(#hm-shadow)" />
      <rect x="510" y="210" width="132" height="280" rx="19" fill="#ffffff" />
      <rect x="556" y="216" width="40" height="8" rx="4" fill="#13261a" />
      <g clipPath="url(#hm-phone)">{phone}</g>
    </>
  );
}

const Bar = ({ x, y, w, h = 6, c = C.line, r = 3 }: { x: number; y: number; w: number; h?: number; c?: string; r?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={c} />
);

const T = ({ x, y, s = 9, w = 600, c = C.ink, children, a }: { x: number; y: number; s?: number; w?: number; c?: string; children: React.ReactNode; a?: "start" | "middle" | "end" }) => (
  <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} textAnchor={a} fontFamily="var(--font-display)">{children}</text>
);

function Sidebar({ items }: { items: string[] }) {
  return (
    <>
      <rect x="36" y="36" width="104" height="328" fill="#f6faf3" />
      <circle cx="54" cy="58" r="8" fill={C.green} />
      <T x={68} y={61} s={9}>devwings</T>
      {items.map((it, i) => (
        <g key={it}>
          {i === 0 && <rect x="44" y={78 + i * 24} width="88" height="20" rx="6" fill={C.green} />}
          <rect x="52" y={84 + i * 24} width="8" height="8" rx="2" fill={i === 0 ? "#fff" : C.muted} opacity={i === 0 ? 1 : 0.6} />
          <T x={66} y={91 + i * 24} s={8} w={500} c={i === 0 ? "#fff" : C.body}>{it}</T>
        </g>
      ))}
    </>
  );
}

function Kpi({ x, y, label, value, delta }: { x: number; y: number; label: string; value: string; delta: string }) {
  return (
    <g>
      <rect x={x} y={y} width="96" height="52" rx="8" fill="#fff" stroke={C.line} />
      <T x={x + 10} y={y + 16} s={7} w={500} c={C.muted}>{label}</T>
      <T x={x + 10} y={y + 35} s={14} w={700}>{value}</T>
      <T x={x + 10} y={y + 46} s={7} w={600} c={C.green}>{delta}</T>
    </g>
  );
}

function Product() {
  const pts = "160,300 190,288 220,292 250,270 280,276 310,250 340,258 370,232 400,238 430,214";
  return (
    <Frame
      phone={
        <>
          <T x={522} y={244} s={10} w={700}>My Products</T>
          <rect x="520" y="254" width="112" height="56" rx="10" fill={C.green} />
          <T x={530} y={272} s={7} w={500} c="#d9efcf">Monthly revenue</T>
          <T x={530} y={292} s={15} w={700} c="#fff">$48.2K</T>
          <polyline points="580,300 592,294 602,297 614,286 626,280" fill="none" stroke={C.lime} strokeWidth="2" />
          {["Orders", "Customers", "Reports"].map((l, i) => (
            <g key={l}>
              <rect x="520" y={320 + i * 40} width="112" height="32" rx="8" fill={C.soft} />
              <circle cx="536" cy={336 + i * 40} r="7" fill="#fff" />
              <T x={550} y={339 + i * 40} s={8} w={600}>{l}</T>
              <Bar x={598} y={333 + i * 40} w={24} c="#cfe3c5" />
            </g>
          ))}
        </>
      }
    >
      <Sidebar items={["Dashboard", "Products", "Orders", "Analytics", "Customers", "Settings"]} />
      <T x={156} y={62} s={12} w={700}>Product Dashboard</T>
      <T x={156} y={76} s={7} w={500} c={C.muted}>Overview of your product performance</T>
      <Kpi x={156} y={88} label="Active users" value="12.4K" delta="+18.2%" />
      <Kpi x={260} y={88} label="Conversion" value="4.6%" delta="+0.8%" />
      <Kpi x={364} y={88} label="Uptime" value="99.98%" delta="Stable" />
      <rect x="156" y="150" width="300" height="172" rx="8" fill="#fff" stroke={C.line} />
      <T x={168} y={168} s={8}>Product performance</T>
      {[0, 1, 2, 3].map((i) => <line key={i} x1="166" x2="446" y1={190 + i * 32} y2={190 + i * 32} stroke={C.line} />)}
      <polygon points={`${pts} 430,310 160,310`} fill={C.lime} opacity="0.25" />
      <polyline points={pts} fill="none" stroke={C.green} strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="430" cy="214" r="4" fill={C.green} />
      <rect x="466" y="88" width="88" height="234" rx="8" fill="#fff" stroke={C.line} />
      <T x={476} y={106} s={8}>Workflow</T>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <circle cx="482" cy={126 + i * 36} r="6" fill={i < 3 ? C.green : C.line} />
          {i < 4 && <line x1="482" x2="482" y1={132 + i * 36} y2={156 + i * 36} stroke={C.line} strokeWidth="2" />}
          <Bar x={494} y={122 + i * 36} w={50} c={i < 3 ? "#cfe3c5" : C.line} />
        </g>
      ))}
      <Bar x={156} y={334} w={300} h={18} c="#f6faf3" r={6} />
      <Bar x={166} y={340} w={80} c="#d5e6cd" />
      <Bar x={300} y={340} w={40} c={C.lime} />
    </Frame>
  );
}

function Digital() {
  return (
    <Frame
      phone={
        <>
          <rect x="510" y="230" width="132" height="110" fill={C.soft} />
          <circle cx="576" cy="285" r="34" fill="#fff" />
          <path d="M560 300 l10 -30 h12 l10 30 z" fill={C.green} />
          <T x={520} y={356} s={10} w={700}>Everyday Pack</T>
          <T x={520} y={370} s={8} w={500} c={C.muted}>Recycled, water-resistant</T>
          <T x={520} y={392} s={13} w={700} c={C.green}>$89</T>
          <rect x="520" y="404" width="112" height="26" rx="13" fill={C.lime} />
          <T x={576} y={421} s={8} w={700} a="middle">Add to cart</T>
          <Bar x={520} y={444} w={70} />
          <Bar x={520} y={456} w={96} />
        </>
      }
    >
      <rect x="36" y="36" width="528" height="26" fill="#f6faf3" />
      {[50, 62, 74].map((x) => <circle key={x} cx={x} cy="49" r="3.5" fill="#cfd9cb" />)}
      <rect x="150" y="43" width="300" height="12" rx="6" fill="#fff" stroke={C.line} />
      <T x={300} y={52} s={6.5} w={500} c={C.muted} a="middle">yourbrand.com</T>
      <T x={56} y={84} s={10} w={700}>yourbrand</T>
      {["Shop", "Stories", "About", "Contact"].map((l, i) => <T key={l} x={300 + i * 52} y={84} s={8} w={500} c={C.body}>{l}</T>)}
      <rect x="500" y="72" width="48" height="18" rx="9" fill={C.green} />
      <rect x="56" y="102" width="488" height="128" rx="12" fill={C.soft} />
      <T x={76} y={138} s={18} w={700}>Built for the way</T>
      <T x={76} y={160} s={18} w={700}>your customers shop.</T>
      <T x={76} y={180} s={8} w={500} c={C.body}>Fast pages, clear journeys and checkout that converts.</T>
      <rect x="76" y="194" width="84" height="22" rx="11" fill={C.lime} />
      <T x={118} y={209} s={8} w={700} a="middle">Shop now</T>
      <circle cx="440" cy="166" r="52" fill="#fff" />
      <circle cx="440" cy="166" r="34" fill={C.mid} opacity="0.25" />
      <path d="M418 186 l14 -44 h16 l14 44 z" fill={C.green} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={56 + i * 166} y="244" width="156" height="108" rx="10" fill="#fff" stroke={C.line} />
          <rect x={64 + i * 166} y="252" width="140" height="56" rx="8" fill={i === 1 ? "#e4f4c4" : C.soft} />
          <Bar x={64 + i * 166} y={318} w={90} c="#d5e6cd" />
          <Bar x={64 + i * 166} y={330} w={60} />
          <T x={196 + i * 166} y={340} s={9} w={700} c={C.green} a="end">{["$64", "$89", "$120"][i]}</T>
        </g>
      ))}
    </Frame>
  );
}

function Seo() {
  const pts = "160,300 196,296 232,282 268,286 304,262 340,248 376,236 412,214 448,196 484,170 520,150";
  return (
    <Frame
      phone={
        <>
          <rect x="520" y="234" width="112" height="22" rx="11" fill={C.soft} />
          <T x={532} y={249} s={8} w={500} c={C.muted}>best crm for teams</T>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="520" y={266 + i * 70} width="112" height="62" rx="10" fill={i === 0 ? "#f1f9e6" : "#fff"} stroke={i === 0 ? C.lime : C.line} />
              <T x={530} y={282 + i * 70} s={7} w={500} c={C.green}>{["yourbrand.com", "competitor.io", "review-site.com"][i]}</T>
              <T x={530} y={296 + i * 70} s={9} w={700}>{["#1 · CRM for growing teams", "CRM software", "Top 10 CRM tools"][i]}</T>
              <Bar x={530} y={304 + i * 70} w={90} />
              <Bar x={530} y={314 + i * 70} w={70} />
            </g>
          ))}
        </>
      }
    >
      <Sidebar items={["Overview", "Keywords", "Pages", "Backlinks", "Campaigns", "Reports"]} />
      <T x={156} y={62} s={12} w={700}>Growth Overview</T>
      <T x={156} y={76} s={7} w={500} c={C.muted}>Last 90 days · all channels</T>
      <Kpi x={156} y={88} label="Organic traffic" value="128.4K" delta="+24.6%" />
      <Kpi x={260} y={88} label="Top 3 keywords" value="8.9K" delta="+1.2K" />
      <Kpi x={364} y={88} label="Leads" value="3,210" delta="+28.4%" />
      <rect x="156" y="150" width="398" height="200" rx="8" fill="#fff" stroke={C.line} />
      <T x={168} y={168} s={8}>Organic sessions</T>
      <rect x="470" y="158" width="74" height="16" rx="8" fill={C.soft} />
      <T x={507} y={169} s={7} w={600} c={C.green} a="middle">↑ 24.6%</T>
      {[0, 1, 2, 3].map((i) => <line key={i} x1="166" x2="544" y1={196 + i * 34} y2={196 + i * 34} stroke={C.line} />)}
      <polygon points={`${pts} 520,330 160,330`} fill={C.lime} opacity="0.25" />
      <polyline points={pts} fill="none" stroke={C.green} strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="520" cy="150" r="5" fill={C.green} stroke="#fff" strokeWidth="2" />
      <rect x="464" y="88" width="90" height="52" rx="8" fill={C.green} />
      <T x={474} y={104} s={7} w={500} c="#d9efcf">Visibility score</T>
      <T x={474} y={126} s={16} w={700} c="#fff">92</T>
      <circle cx="532" cy="118" r="12" fill="none" stroke="#2c6a2f" strokeWidth="4" />
      <circle cx="532" cy="118" r="12" fill="none" stroke={C.lime} strokeWidth="4" strokeDasharray="69 76" transform="rotate(-90 532 118)" />
    </Frame>
  );
}

function Ai() {
  const node = (x: number, y: number, title: string, sub: string, accent = false) => (
    <g>
      <rect x={x} y={y} width="118" height="46" rx="10" fill={accent ? C.green : "#fff"} stroke={accent ? C.green : C.line} />
      <rect x={x + 10} y={y + 11} width="24" height="24" rx="7" fill={accent ? "#2c6a2f" : C.soft} />
      <circle cx={x + 22} cy={y + 23} r="5" fill={accent ? C.lime : C.green} />
      <T x={x + 42} y={y + 21} s={8.5} w={700} c={accent ? "#fff" : C.ink}>{title}</T>
      <T x={x + 42} y={y + 34} s={7} w={500} c={accent ? "#d9efcf" : C.muted}>{sub}</T>
    </g>
  );
  return (
    <Frame
      phone={
        <>
          <T x={522} y={244} s={10} w={700}>Assistant</T>
          <rect x="520" y="256" width="96" height="34" rx="10" fill={C.soft} />
          <Bar x={528} y={266} w={70} c="#cfe3c5" />
          <Bar x={528} y={277} w={50} c="#cfe3c5" />
          <rect x="540" y="300" width="92" height="44" rx="10" fill={C.green} />
          <Bar x={548} y={310} w={70} c="#5f9f4c" />
          <Bar x={548} y={321} w={60} c="#5f9f4c" />
          <Bar x={548} y={332} w={40} c="#5f9f4c" />
          <rect x="520" y="354" width="100" height="34" rx="10" fill={C.soft} />
          <Bar x={528} y={364} w={76} c="#cfe3c5" />
          <Bar x={528} y={375} w={40} c="#cfe3c5" />
          <rect x="518" y="448" width="116" height="28" rx="14" fill="#fff" stroke={C.line} />
          <circle cx="620" cy="462" r="9" fill={C.lime} />
        </>
      }
    >
      <rect x="36" y="36" width="528" height="328" fill="#f8fbf6" />
      <pattern id="hm-dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#d6e2d1" /></pattern>
      <rect x="36" y="36" width="528" height="328" fill="url(#hm-dots)" />
      <T x={56} y={64} s={12} w={700}>Lead qualification workflow</T>
      <rect x="440" y="50" width="104" height="20" rx="10" fill={C.soft} />
      <circle cx="454" cy="60" r="4" fill={C.green} />
      <T x={464} y={63} s={7.5} w={600} c={C.green}>Running · 1,284 today</T>
      <g fill="none" stroke={C.mid} strokeWidth="2" strokeDasharray="4 4">
        <path d="M174 128 C 200 128 200 190 226 190" />
        <path d="M344 190 C 370 190 370 128 396 128" />
        <path d="M344 190 C 370 190 370 252 396 252" />
        <path d="M455 274 C 455 296 455 300 455 314" />
      </g>
      {node(56, 105, "New enquiry", "Form · Email · Chat")}
      {node(226, 167, "AI agent", "Classify & score", true)}
      {node(396, 105, "Update CRM", "HubSpot")}
      {node(396, 229, "Notify sales", "Slack · priority")}
      {node(396, 314, "Follow-up", "Personalised email")}
      <rect x="56" y="250" width="290" height="96" rx="10" fill="#fff" stroke={C.line} />
      <T x={68} y={268} s={8}>Hours saved per week</T>
      {[38, 52, 46, 64, 58, 76, 88].map((h, i) => (
        <rect key={i} x={70 + i * 38} y={336 - h * 0.6} width="22" height={h * 0.6} rx="4" fill={i === 6 ? C.green : "#cfe3c5"} />
      ))}
    </Frame>
  );
}

export default function HeroMockup({ kind }: { kind: Kind }) {
  return (
    <svg viewBox="0 0 680 520" className="h-auto w-full" role="img" aria-label="Product interface preview">
      <defs>
        <linearGradient id="hm-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e6ece7" />
          <stop offset="1" stopColor="#c6d0c8" />
        </linearGradient>
        <clipPath id="hm-screen"><rect x="36" y="36" width="528" height="328" rx="8" /></clipPath>
        <clipPath id="hm-phone"><rect x="510" y="210" width="132" height="280" rx="19" /></clipPath>
        <filter id="hm-blur"><feGaussianBlur stdDeviation="18" /></filter>
        <filter id="hm-shadow" x="-30%" y="-20%" width="160%" height="150%"><feDropShadow dx="0" dy="16" stdDeviation="14" floodColor="#10241a" floodOpacity="0.25" /></filter>
      </defs>
      {kind === "product" && <Product />}
      {kind === "digital" && <Digital />}
      {kind === "seo" && <Seo />}
      {kind === "ai" && <Ai />}
    </svg>
  );
}
