/* The drawings of /home5. Each one is drawn twice with the same positions: the finished product (outside)
   and the engineering under it (inside). They are examples, not client products. */
type Box = { x: number; y: number; w: number; h: number; r?: number; c?: string; tag?: string; line?: string };
type Word = { x: number; y: number; t?: string; code?: string; size?: number; bold?: boolean; c?: string };

const INK = "#10241a", FOREST = "#0f3a22", GREEN = "#367f23", BRIGHT = "#8be800", LIME = "#C2F440", MINT = "#dcedcf", WASH = "#f1f7ed", SOFT = "#5f6c65", DEEP = "#0c1d12";

const pen = (inside: boolean) => ({
  /** A surface outside, an outlined part with a name inside. */
  box: ({ x, y, w, h, r = 10, c = "#fff", tag, line = "#4c7a45" }: Box) =>
    inside ? (
      <g>
        <rect x={x} y={y} width={w} height={h} rx={r} fill={DEEP} stroke={tag ? LIME : line} strokeWidth="1.5" />
        {tag && <text x={x + 14} y={y + 26} fontSize="15" fontWeight="600" fill={LIME}>{tag}</text>}
      </g>
    ) : (
      <rect x={x} y={y} width={w} height={h} rx={r} fill={c} />
    ),
  /** `t` is what people read outside, `code` is what is written inside. */
  word: ({ x, y, t, code, size = 16, bold, c = INK }: Word) =>
    inside
      ? code && <text x={x} y={y} fontSize={Math.min(size, 15)} fill="#d3e6d0" style={{ fontFamily: "ui-monospace, Consolas, monospace" }}>{code}</text>
      : t && <text x={x} y={y} fontSize={size} fontWeight={bold ? 700 : 500} fill={c}>{t}</text>,
  out: (node: React.ReactNode) => (inside ? null : node),
  in: (node: React.ReactNode) => (inside ? node : null),
});

const wire = (d: string) => <path d={d} fill="none" stroke={BRIGHT} strokeWidth="2" />;
const node = (x: number, y: number) => <circle cx={x} cy={y} r="5" fill={LIME} />;

type Props = { inside?: boolean; className?: string };
const svg = (w: number, h: number, className: string | undefined, children: React.ReactNode, fit = "xMidYMid meet") => (
  <svg className={className} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio={fit} aria-hidden="true">{children}</svg>
);

/** First screen: an order dashboard. */
export function Dashboard({ inside = false, className }: Props) {
  const p = pen(inside);
  const rows = [["Oak chair", "On the way", LIME, "id           uuid"], ["Table lamp", "Packed", MINT, "customer_id  uuid"], ["Desk shelf", "Delivered", "#cbe8b8", "status       text"]];
  return svg(1200, 620, className, <>
    {p.box({ x: 1, y: 1, w: 1198, h: 640, r: 18 })}
    {p.box({ x: 1, y: 1, w: 208, h: 640, r: 18, c: FOREST, tag: "Roles and access" })}
    {["Overview", "Orders", "Customers", "Products", "Reports"].map((t, i) => (
      <g key={t}>
        {p.out(i === 1 && <rect x="16" y={136} width="178" height="42" rx="9" fill="#1f5a37" />)}
        {p.word({ x: 34, y: 114 + i * 50, t, code: ["admin", "manager", "staff", "partner", "viewer"][i], size: 17, c: i === 1 ? LIME : "#d6e6da" })}
        {p.in(<><path d={`M126 ${109 + i * 50}h44`} stroke="#4c7a45" strokeWidth="1.5" />{node(176, 109 + i * 50)}</>)}
      </g>
    ))}
    {p.out(<><circle cx="44" cy="44" r="13" fill={LIME} /><circle cx="60" cy="44" r="13" fill={BRIGHT} opacity=".75" /></>)}
    {p.word({ x: 244, y: 62, t: "Today's orders", code: "<OrdersPage />", size: 32, bold: true })}
    {p.box({ x: 1014, y: 26, w: 154, h: 52, r: 26, c: LIME, tag: "" })}
    {p.word({ x: 1050, y: 58, t: "New order", size: 17, bold: true })}
    {p.word({ x: 1031, y: 57, code: "POST /orders" })}

    {p.box({ x: 240, y: 104, w: 556, h: 252, r: 14, c: WASH, tag: "Reports service" })}
    {p.word({ x: 264, y: 142, t: "Orders this week", size: 18, bold: true })}
    {p.out(<>
      <path d="M264 312C320 300 340 262 392 268S470 292 520 246 604 214 650 210 730 176 772 170V332H264Z" fill="#cfe9bb" />
      <path d="M264 312C320 300 340 262 392 268S470 292 520 246 604 214 650 210 730 176 772 170" fill="none" stroke={GREEN} strokeWidth="5" strokeLinecap="round" />
      <circle cx="650" cy="210" r="9" fill={FOREST} stroke="#fff" strokeWidth="4" />
    </>)}
    {["SELECT day, COUNT(*)", "FROM orders", "WHERE store_id = $1", "GROUP BY day"].map((c, i) => <g key={c}>{p.word({ x: 264, y: 176 + i * 28, code: c })}</g>)}
    {p.box({ x: 566, y: 176, w: 200, h: 62, r: 10, c: "none", tag: "Cache" })}
    {p.in(<>{wire("M666 238V286")}{node(666, 238)}</>)}
    {p.box({ x: 566, y: 286, w: 200, h: 50, r: 10, c: "none", tag: "Database" })}

    {p.box({ x: 820, y: 104, w: 348, h: 252, r: 14, c: MINT, tag: "Delivery service" })}
    {p.out(<>
      <path d="M820 220H1168M930 104V356M1068 104V356M820 300L1168 150" stroke="#fff" strokeWidth="14" />
      <path d="M864 300 930 272V220H1068V192" fill="none" stroke={GREEN} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="864" cy="300" r="10" fill={FOREST} />
      <path d="M1068 196c-26-30-30-40-30-52a30 30 0 0 1 60 0c0 12-4 22-30 52Z" fill={FOREST} /><circle cx="1068" cy="144" r="11" fill={LIME} />
    </>)}
    {p.in(<>{wire("M864 300 930 272V220H1068V170")}{node(864, 300)}{node(930, 220)}{node(1068, 220)}</>)}
    {p.word({ x: 1020, y: 160, code: "Maps API" })}
    {p.word({ x: 944, y: 208, code: "route()" })}
    {p.word({ x: 880, y: 324, code: "Driver app" })}
    {p.in(wire("M1091 78V104"))}

    {p.box({ x: 240, y: 380, w: 928, h: 262, r: 14, c: WASH, tag: "orders" })}
    {rows.map(([name, status, colour, col], i) => (
      <g key={name}>
        {p.out(<rect x="264" y={400 + i * 66} width="44" height="44" rx="9" fill={[GREEN, BRIGHT, FOREST][i]} />)}
        {p.word({ x: 326, y: 428 + i * 66, t: name, size: 18, bold: true })}
        {p.word({ x: 264, y: 440 + i * 32, code: col })}
        {p.out(<rect x="1010" y={404 + i * 66} width="134" height="36" rx="18" fill={colour} />)}
        {p.word({ x: 1077 - status.length * 4.4, y: 428 + i * 66, t: status })}
        {p.out(<path d={`M264 ${455 + i * 66}H1144`} stroke="#d8e6cf" strokeWidth="1.5" />)}
      </g>
    ))}
    {p.box({ x: 566, y: 408, w: 200, h: 62, c: "none", tag: "Order queue" })}
    {p.box({ x: 566, y: 514, w: 200, h: 62, c: "none", tag: "Payments" })}
    {p.box({ x: 900, y: 460, w: 230, h: 62, c: "none", tag: "Email and SMS" })}
    {p.in(<>{wire("M666 470V514")}{wire("M766 440H830V491H900")}{node(666, 470)}{node(766, 440)}{node(900, 491)}</>)}
  </>);
}

/** Product Engineering: a booking app and what connects it. */
export function Booking({ inside = false, className }: Props) {
  const p = pen(inside);
  return svg(640, 430, className, <>
    {p.box({ x: 40, y: 40, w: 410, h: 350, r: 14, tag: "Web app" })}
    {p.word({ x: 64, y: 84, t: "October", size: 26, bold: true })}
    {p.out(Array.from({ length: 20 }, (_, i) => {
      const on = [3, 6, 7, 12, 17].indexOf(i);
      return <rect key={i} x={64 + (i % 5) * 74} y={108 + Math.floor(i / 5) * 66} width="64" height="56" rx="8" fill={on < 0 ? WASH : [LIME, GREEN, GREEN, BRIGHT, FOREST][on]} />;
    }))}
    {p.box({ x: 64, y: 108, w: 212, h: 122, c: "none", tag: "Booking API" })}
    {p.word({ x: 78, y: 168, code: "GET  /slots" })}{p.word({ x: 78, y: 196, code: "POST /bookings" })}
    {p.box({ x: 64, y: 270, w: 158, h: 92, c: "none", tag: "Database" })}
    {p.word({ x: 78, y: 328, code: "bookings" })}
    {p.box({ x: 252, y: 270, w: 172, h: 92, c: "none", tag: "Reminders" })}
    {p.word({ x: 266, y: 328, code: "every day" })}
    {p.box({ x: 420, y: 110, w: 176, h: 290, r: 24, c: FOREST, tag: "Mobile app" })}
    {p.out(<><rect x="432" y="122" width="152" height="266" rx="15" fill="#fff" /><circle cx="508" cy="196" r="30" fill={LIME} /><path d="m494 196 10 11 19-22" fill="none" stroke={FOREST} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /><rect x="450" y="330" width="116" height="38" rx="19" fill={GREEN} /></>)}
    {p.word({ x: 471, y: 264, t: "Booked", size: 21, bold: true })}
    {p.word({ x: 459, y: 290, t: "Tuesday 10:30", size: 15, c: SOFT })}
    {p.word({ x: 488, y: 355, t: "Done", bold: true, c: "#fff" })}
    {p.in(<>{wire("M276 169H420")}{wire("M143 230V270")}{wire("M222 316H252")}{node(276, 169)}{node(420, 169)}{node(143, 230)}{node(222, 316)}</>)}
  </>);
}

/** Websites: a product page and its HTML. */
export function Shop({ inside = false, className }: Props) {
  const p = pen(inside);
  return svg(640, 430, className, <>
    {p.box({ x: 40, y: 40, w: 560, h: 350, r: 14 })}
    {p.box({ x: 40, y: 40, w: 560, h: 52, r: 14, c: FOREST, tag: "<header>" })}
    {p.out(<><circle cx="70" cy="66" r="10" fill={LIME} /><path d="M400 66h42M462 66h42M524 66h42" stroke="#cfe0d4" strokeWidth="5" strokeLinecap="round" /></>)}
    {p.box({ x: 64, y: 114, w: 262, h: 252, r: 12, c: MINT, tag: "<img>" })}
    {p.word({ x: 78, y: 170, code: 'alt="Oak chair"' })}{p.word({ x: 78, y: 198, code: "width, height" })}{p.word({ x: 78, y: 226, code: 'type="webp"' })}
    {p.out(<g strokeLinecap="round" fill="none"><path d="M150 330 162 258M242 330 230 258" stroke={FOREST} strokeWidth="11" /><path d="M154 172Q196 154 238 172L230 234H162Z" fill={GREEN} /><rect x="144" y="236" width="104" height="26" rx="13" fill={FOREST} /></g>)}
    {p.box({ x: 350, y: 114, w: 226, h: 72, c: "none", tag: "<h1>" })}
    {p.word({ x: 350, y: 156, t: "Oak Chair", size: 38, bold: true })}
    {p.word({ x: 364, y: 168, code: "one per page" })}
    {p.box({ x: 350, y: 204, w: 226, h: 72, c: "none", tag: "<p>" })}
    {p.word({ x: 350, y: 210, t: "Solid oak, made to last.", size: 17, c: SOFT })}
    {p.out(<>{[GREEN, BRIGHT, FOREST].map((c, i) => <circle key={c} cx={364 + i * 40} cy="250" r="14" fill={c} />)}</>)}
    {p.box({ x: 350, y: 304, w: 226, h: 62, r: 31, c: LIME, tag: "" })}
    {p.word({ x: 414, y: 342, t: "Add to Cart", size: 18, bold: true })}
    {p.word({ x: 376, y: 340, code: "<button> 44px+" })}
  </>);
}

/** SEO: a search result and the structure that earns it. */
export function Search({ inside = false, className }: Props) {
  const p = pen(inside);
  return svg(640, 430, className, <>
    {p.box({ x: 40, y: 40, w: 560, h: 62, r: 31, tag: "" })}
    {p.out(<><circle cx="76" cy="69" r="10" fill="none" stroke={GREEN} strokeWidth="4" /><path d="m83 77 9 9" stroke={GREEN} strokeWidth="4" strokeLinecap="round" /></>)}
    {p.word({ x: 108, y: 78, t: "oak chair near me", size: 20 })}
    {p.word({ x: 70, y: 77, code: "What is the person looking for?" })}
    {p.box({ x: 40, y: 126, w: 560, h: 126, r: 14, tag: "<title>" })}
    {p.word({ x: 66, y: 168, t: "Oak Chairs, Made Locally", size: 25, bold: true, c: GREEN })}
    {p.word({ x: 66, y: 200, t: "Solid oak chairs with free local delivery.", size: 17, c: SOFT })}
    {p.word({ x: 66, y: 228, t: "Open today", size: 16, c: INK })}
    {p.word({ x: 54, y: 182, code: 'meta name="description"' })}{p.word({ x: 54, y: 212, code: '"@type": "LocalBusiness"' })}
    {p.box({ x: 40, y: 276, w: 262, h: 114, r: 14, c: FOREST, tag: "Page links" })}
    {p.word({ x: 66, y: 318, t: "More visits", size: 19, bold: true, c: "#fff" })}
    {p.out(<path d="M66 366 122 354 168 358 214 334 276 306" fill="none" stroke={LIME} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />)}
    {p.in(<>{wire("M171 322V338M90 362V338H252V362M171 338V362")}{node(171, 320)}{node(90, 364)}{node(171, 364)}{node(252, 364)}</>)}
    {p.box({ x: 326, y: 276, w: 274, h: 114, r: 14, tag: "Page speed" })}
    {p.word({ x: 352, y: 318, t: "Opens quickly", size: 19, bold: true })}
    {p.out(<><rect x="352" y="342" width="222" height="14" rx="7" fill={MINT} /><rect x="352" y="342" width="196" height="14" rx="7" fill={BRIGHT} /></>)}
    {p.word({ x: 340, y: 332, code: "smaller images" })}{p.word({ x: 340, y: 360, code: "less JavaScript" })}
  </>);
}

/** AI: a chat and the steps behind the answer. */
export function Assistant({ inside = false, className }: Props) {
  const p = pen(inside);
  return svg(640, 430, className, <>
    {p.box({ x: 210, y: 40, w: 390, h: 76, r: 22, c: FOREST, tag: "1. Read the message" })}
    {p.word({ x: 240, y: 86, t: "Where is my order?", size: 22, bold: true, c: "#fff" })}
    {p.word({ x: 224, y: 94, code: 'intent = "order status"' })}
    {p.box({ x: 40, y: 140, w: 440, h: 146, r: 22, tag: "2. Look it up" })}
    {p.word({ x: 70, y: 184, t: "It arrives tomorrow", size: 22, bold: true })}
    {p.word({ x: 70, y: 214, t: "between 10:00 and 12:00.", size: 18, c: SOFT })}
    {p.out(<><rect x="70" y="240" width="380" height="16" rx="8" fill={MINT} /><rect x="70" y="240" width="270" height="16" rx="8" fill={BRIGHT} /></>)}
    {p.box({ x: 60, y: 188, w: 182, h: 76, c: "none", tag: "Order system" })}
    {p.box({ x: 270, y: 188, w: 182, h: 76, c: "none", tag: "Delivery API" })}
    {p.word({ x: 74, y: 242, code: "read only" })}{p.word({ x: 284, y: 242, code: "live status" })}
    {p.box({ x: 210, y: 310, w: 390, h: 80, r: 22, c: LIME, tag: "3. Check the rules" })}
    {p.word({ x: 240, y: 358, t: "Can I change the address?", size: 21, bold: true })}
    {p.word({ x: 224, y: 366, code: "changes need a person's OK" })}
    {p.in(<>{wire("M360 116V140")}{wire("M242 226H270")}{wire("M360 286V310")}{node(360, 116)}{node(242, 226)}{node(360, 286)}</>)}
  </>);
}

/** Process: one web page, 1600 wide. Each stage shows its own quarter of it. */
export function Quarter({ stage, sketch }: { stage: number; sketch?: boolean }) {
  const k = sketch ? 0 : stage;
  const shape = (x: number, y: number, w: number, h: number, r: number, c: string) => {
    const style = [
      { fill: "none", stroke: "#8a9c8c", strokeWidth: 3, strokeDasharray: "10 9" },
      { fill: "#fff", stroke: GREEN, strokeWidth: 3 },
      { fill: "none", stroke: BRIGHT, strokeWidth: 2.5 },
      { fill: c },
    ][k];
    return <rect x={x} y={y} width={w} height={h} rx={k === 3 ? r : Math.min(r, 6)} {...style} />;
  };
  const label = (x: number, y: number, t: string, c: string, mono = false) => (
    <text x={x} y={y} fontSize="21" fontWeight={mono ? 400 : 600} fill={c} style={mono ? { fontFamily: "ui-monospace, Consolas, monospace" } : undefined}>{t}</text>
  );
  return (
    <svg viewBox={`${stage * 400} 0 400 460`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect x="-10" width="1700" height="460" fill={["#f1f7ed", "#dcedcf", DEEP, "#fff"][k]} />
      {k === 1 && Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${400 + i * 40} 0V460M400 ${i * 40}H800`} stroke="#c3dcb2" strokeWidth="1" />)}
      {shape(40, 30, 130, 34, 17, FOREST)}
      {[1240, 1350, 1460].map((x) => <g key={x}>{shape(x, 38, 84, 18, 9, MINT)}</g>)}
      {shape(40, 116, 480, 52, 8, INK)}
      {shape(40, 184, 410, 52, 8, INK)}
      {shape(40, 262, 450, 18, 9, MINT)}
      {shape(40, 292, 380, 18, 9, MINT)}
      {shape(40, 346, 190, 58, 29, LIME)}
      {shape(580, 104, 980, 320, 18, FOREST)}
      {k === 0 && !sketch && <>{label(64, 150, "Who will use it?", FOREST)}{label(64, 218, "What must it do?", FOREST)}{label(64, 382, "What exists?", FOREST)}</>}
      {k === 1 && <>{label(604, 146, "Main picture", FOREST)}{label(604, 178, "Links to orders", FOREST)}<path d="M580 74H800M580 64V84" stroke={FOREST} strokeWidth="3" /></>}
      {k === 2 && ["<section>", "  <Picture", "    src={hero}", "    alt={title}", "  />", "  <Orders live />", "</section>"].map((t, i) => <g key={t}>{label(836, 152 + i * 40, t, i % 6 ? "#d3e6d0" : LIME, true)}</g>)}
      {k === 3 && <><circle cx="1440" cy="190" r="46" fill={LIME} /><path d="M1100 424V330Q1210 230 1320 310T1560 270V406A18 18 0 0 1 1542 424Z" fill={GREEN} /><path d="M1100 424V390Q1240 310 1370 370T1560 350V406A18 18 0 0 1 1542 424Z" fill={BRIGHT} /></>}
    </svg>
  );
}
