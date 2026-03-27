import { useState, useEffect, useRef } from "react";

/* ─── Google Fonts injected once ─────────────────────────────────────────── */
const FontLoader = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap";
    document.head.appendChild(link);
  }, []);
  return null;
};

/* ─── Micro SVG icon ─────────────────────────────────────────────────────── */
const Ic = ({ d, s = 16 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const P = {
  grid:       "M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z",
  staff:      "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8",
  doctor:     "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8",
  patient:    "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75",
  card:       "M2 5h20v14H2V5zM2 10h20",
  appt:       "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  medicine:   "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0016.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 002 8.5c0 2.3 1.5 4.05 3 5.5l7 7 7-7z",
  tx:         "M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6",
  visit:      "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z",
  service:    "M13 10V3L4 14h7v7l9-11h-7z",
  spec:       "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  enquiry:    "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z",
  sub:        "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6",
  frontcms:   "M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z",
  settings:   "M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4 9.5-9.5z",
  bell:       "M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0",
  moon:       "M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z",
  sun:        "M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42M12 17a5 5 0 100-10 5 5 0 000 10z",
  menu:       "M3 12h18M3 6h18M3 18h18",
  chevron:    "M9 18l6-6-6-6",
  search:     "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0",
  plus:       "M12 5v14M5 12h14",
  filter:     "M22 3H2l8 9.46V19l4 2v-8.54L22 3z",
  edit:       "M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z",
  trash:      "M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6",
  toggle:     "M16 3H8a5 5 0 000 10h8a5 5 0 000-10zM8 8h.01",
  upload:     "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12",
  impersonate:"M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3",
  check:      "M20 6L9 17l-5-5",
  x:          "M18 6L6 18M6 6l12 12",
  eye:        "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 100 6 3 3 0 000-6z",
  role:       "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  qr:         "M5 3H3v2h2V3zM3 7h4V3H3v4zm1-3h2v2H4V4zM5 13H3v2h2v-2zM3 17h4v-4H3v4zm1-3h2v2H4v-2zM13 3h-2v2h2V3zM11 7h4V3h-4v4zm1-3h2v2h-2V4zM11 13h2v2h-2v-2zM11 17h2v2h-2v-2zM15 13h2v2h-2v-2zM13 19h4v-4h-4v4zm1-3h2v2h-2v-2z",
  globe:      "M12 2a10 10 0 100 20A10 10 0 0012 2zM2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20",
  currency:   "M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6",
  country:    "M3 3h18v18H3V3z",
  city:       "M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4",
};

/* ─── Nav config ─────────────────────────────────────────────────────────── */
const NAV_GROUPS = [
  { label: "CORE", items: [
    { id: "dashboard",    label: "Dashboard",         icon: "grid"       },
    { id: "staffs",       label: "Staffs",            icon: "staff"      },
    { id: "doctors",      label: "Doctors",           icon: "doctor"     },
    { id: "patients",     label: "Patients",          icon: "patient"    },
    { id: "smart-cards",  label: "Smart Patient Cards",icon: "card"      },
    { id: "appointments", label: "Appointments",      icon: "appt"       },
  ]},
  { label: "CLINIC", items: [
    { id: "medicines",    label: "Medicines",         icon: "medicine"   },
    { id: "transactions", label: "Transactions",      icon: "tx"         },
    { id: "visits",       label: "Visits",            icon: "visit"      },
    { id: "services",     label: "Services",          icon: "service"    },
    { id: "specializations",label:"Specializations",  icon: "spec"       },
  ]},
  { label: "COMMS", items: [
    { id: "enquiries",    label: "Enquiries",         icon: "enquiry"    },
    { id: "subscribers",  label: "Subscribers",       icon: "sub"        },
    { id: "front-cms",    label: "Front CMS",         icon: "frontcms"   },
  ]},
  { label: "CONFIG", items: [
    { id: "settings",     label: "Settings",          icon: "settings"   },
    { id: "roles",        label: "Roles",             icon: "role"       },
    { id: "currencies",   label: "Currencies",        icon: "currency"   },
    { id: "countries",    label: "Countries",         icon: "country"    },
    { id: "states",       label: "States",            icon: "city"       },
    { id: "cities",       label: "Cities",            icon: "city"       },
  ]},
];

/* ─── Animated counter ───────────────────────────────────────────────────── */
const Counter = ({ target, duration = 1200 }) => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setVal(target); clearInterval(timer); }
      else setVal(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target]);
  return <span>{val.toLocaleString()}</span>;
};

/* ─── Sparkline ──────────────────────────────────────────────────────────── */
const Spark = ({ data, color }) => {
  const max = Math.max(...data), min = Math.min(...data);
  const H = 40, W = 100;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * W;
    const y = H - ((v - min) / (max - min || 1)) * H;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100" height="40" preserveAspectRatio="none">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
};

/* ─── Earnings chart ─────────────────────────────────────────────────────── */
const EarningsChart = ({ dark }) => {
  const [year, setYear] = useState("2025");
  const [hovered, setHovered] = useState(null);
  const months = ["J","F","M","A","M","J","J","A","S","O","N","D"];
  const data2025 = [4200,5800,4100,7200,6300,8100,7400,9200,8600,10100,9400,11200];
  const data2024 = [3100,4200,3800,5500,5200,6800,6100,7900,7200,8400,8100,9600];
  const data = year === "2025" ? data2025 : data2024;
  const max = Math.max(...data);
  const W = 600, H = 180, PL = 40, PR = 16, PT = 10, PB = 28;
  const bw = (W - PL - PR) / 12;

  const scaleY = v => H - PB - ((v / max) * (H - PT - PB));
  const pts = data.map((v, i) => `${PL + i * bw + bw/2},${scaleY(v)}`).join(" ");

  const fillPts = `${PL + bw/2},${H-PB} ` + pts + ` ${PL + 11*bw + bw/2},${H-PB}`;

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <div>
          <div style={{ fontSize: 13, color: dark ? "#9ca3af" : "#6b7280", marginBottom: 2 }}>Earnings From Appointments</div>
          <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "'Syne', sans-serif", color: dark ? "#f9fafb" : "#111827" }}>
            ${data.reduce((a,b)=>a+b,0).toLocaleString()}
            <span style={{ fontSize: 12, fontWeight: 400, color: "#10b981", marginLeft: 8 }}>↑ 18.4% vs last year</span>
          </div>
        </div>
        <select value={year} onChange={e => setYear(e.target.value)}
          style={{ background: dark ? "#1f2937" : "#f3f4f6", border: "none", borderRadius: 8, padding: "6px 10px", fontSize: 12, color: dark ? "#e5e7eb" : "#374151", cursor: "pointer" }}>
          <option>2025</option><option>2024</option>
        </select>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ overflow: "visible" }}>
        {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
          const y = scaleY(max * (1 - t));
          return (
            <g key={i}>
              <line x1={PL} y1={y} x2={W-PR} y2={y}
                stroke={dark ? "#374151" : "#f3f4f6"} strokeWidth={0.5} strokeDasharray="4 4" />
              <text x={PL-6} y={y+4} textAnchor="end" fontSize={9}
                fill={dark ? "#6b7280" : "#9ca3af"}>
                ${Math.round(max*(1-t)/1000)}k
              </text>
            </g>
          );
        })}
        {/* Fill area */}
        <defs>
          <linearGradient id="fillGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points={fillPts} fill="url(#fillGrad)" />
        {/* Bars */}
        {data.map((v, i) => {
          const bH = scaleY(0) - scaleY(v);
          return (
            <rect key={i}
              x={PL + i * bw + bw * 0.25} y={scaleY(v)}
              width={bw * 0.5} height={bH}
              rx={3} fill="#6366f1"
              opacity={hovered === i ? 0.35 : 0.12}
              style={{ transition: "opacity 0.15s" }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            />
          );
        })}
        {/* Line */}
        <polyline points={pts} fill="none" stroke="#6366f1" strokeWidth={2.5} strokeLinejoin="round" />
        {/* Dots */}
        {data.map((v, i) => (
          <circle key={i}
            cx={PL + i * bw + bw/2} cy={scaleY(v)} r={hovered === i ? 5 : 3.5}
            fill={hovered === i ? "#6366f1" : (dark ? "#1f2937" : "#fff")}
            stroke="#6366f1" strokeWidth={2}
            style={{ transition: "r 0.15s, fill 0.15s", cursor: "pointer" }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          />
        ))}
        {/* Tooltip */}
        {hovered !== null && (() => {
          const cx = PL + hovered * bw + bw/2;
          const cy = scaleY(data[hovered]);
          return (
            <g>
              <rect x={cx - 28} y={cy - 30} width={56} height={22} rx={6}
                fill={dark ? "#374151" : "#1f2937"} />
              <text x={cx} y={cy - 14} textAnchor="middle" fontSize={10}
                fill="#fff" fontWeight={600}>
                ${(data[hovered]/1000).toFixed(1)}k
              </text>
            </g>
          );
        })()}
        {/* X labels */}
        {months.map((m, i) => (
          <text key={i} x={PL + i * bw + bw/2} y={H - 6}
            textAnchor="middle" fontSize={10}
            fill={hovered === i ? "#6366f1" : (dark ? "#6b7280" : "#9ca3af")}
            fontWeight={hovered === i ? 600 : 400}>
            {m}
          </text>
        ))}
      </svg>
    </div>
  );
};

/* ─── KPI Card ───────────────────────────────────────────────────────────── */
const KpiCard = ({ label, value, sub, icon, color, bg, spark, dark, delay }) => (
  <div style={{
    background: bg,
    borderRadius: 16,
    padding: "20px 22px",
    display: "flex",
    flexDirection: "column",
    gap: 10,
    position: "relative",
    overflow: "hidden",
    animation: `kpiIn 0.5s ease both`,
    animationDelay: `${delay}ms`,
    border: dark ? "1px solid rgba(255,255,255,0.06)" : "none",
  }}>
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
      <div style={{
        width: 40, height: 40, borderRadius: 12,
        background: "rgba(255,255,255,0.18)",
        display: "flex", alignItems: "center", justifyContent: "center",
        color: "#fff",
      }}>
        <Ic d={P[icon]} s={18} />
      </div>
      <div style={{ opacity: 0.7 }}>
        <Spark data={spark} color="rgba(255,255,255,0.7)" />
      </div>
    </div>
    <div>
      <div style={{ fontSize: 30, fontWeight: 800, fontFamily: "'Syne',sans-serif", color: "#fff", lineHeight: 1.1 }}>
        <Counter target={value} />
      </div>
      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.75)", marginTop: 4, fontWeight: 500 }}>{label}</div>
    </div>
    {sub && <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>{sub}</div>}
  </div>
);

/* ─── Status badge ───────────────────────────────────────────────────────── */
const Badge = ({ label, color }) => {
  const map = {
    green:  ["#d1fae5", "#065f46"],
    red:    ["#fee2e2", "#991b1b"],
    yellow: ["#fef3c7", "#92400e"],
    blue:   ["#dbeafe", "#1e40af"],
    purple: ["#ede9fe", "#5b21b6"],
    gray:   ["#f3f4f6", "#374151"],
  };
  const [bg, tc] = map[color] || map.gray;
  return (
    <span style={{
      background: bg, color: tc,
      fontSize: 11, fontWeight: 600,
      padding: "3px 9px", borderRadius: 20,
      whiteSpace: "nowrap",
    }}>{label}</span>
  );
};

/* ─── Toggle ─────────────────────────────────────────────────────────────── */
const Toggle = ({ on }) => {
  const [active, setActive] = useState(on);
  return (
    <button onClick={() => setActive(a => !a)}
      style={{
        width: 36, height: 20, borderRadius: 10, border: "none", cursor: "pointer",
        background: active ? "#6366f1" : "#d1d5db",
        position: "relative", transition: "background 0.2s",
      }}>
      <span style={{
        position: "absolute", top: 2,
        left: active ? 18 : 2,
        width: 16, height: 16, borderRadius: "50%",
        background: "#fff", transition: "left 0.2s",
        boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
      }} />
    </button>
  );
};

/* ─── Table skeleton ─────────────────────────────────────────────────────── */
const TableWrap = ({ cols, rows, dark, title, actions, children }) => (
  <div style={{
    background: dark ? "#111827" : "#fff",
    borderRadius: 16,
    border: dark ? "1px solid rgba(255,255,255,0.06)" : "1px solid #f3f4f6",
    overflow: "hidden",
  }}>
    {title && (
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "16px 20px",
        borderBottom: dark ? "1px solid rgba(255,255,255,0.06)" : "1px solid #f9fafb",
      }}>
        <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14, color: dark ? "#f9fafb" : "#111827" }}>{title}</span>
        {actions}
      </div>
    )}
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'DM Sans',sans-serif", fontSize: 13 }}>
        <thead>
          <tr style={{ background: dark ? "#1f2937" : "#f9fafb" }}>
            {cols.map((c, i) => (
              <th key={i} style={{
                padding: "10px 16px", textAlign: "left",
                fontSize: 11, fontWeight: 600, letterSpacing: "0.06em",
                color: dark ? "#6b7280" : "#9ca3af", textTransform: "uppercase",
                whiteSpace: "nowrap",
              }}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>{rows}</tbody>
      </table>
    </div>
    {children}
  </div>
);

const Tr = ({ cells, dark }) => (
  <tr style={{ borderTop: dark ? "1px solid rgba(255,255,255,0.04)" : "1px solid #f9fafb" }}
    onMouseEnter={e => e.currentTarget.style.background = dark ? "#1f2937" : "#fafafa"}
    onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
    {cells.map((c, i) => (
      <td key={i} style={{ padding: "11px 16px", color: dark ? "#d1d5db" : "#374151", whiteSpace: "nowrap" }}>{c}</td>
    ))}
  </tr>
);

/* ─── Avatar ─────────────────────────────────────────────────────────────── */
const Av = ({ name, size = 32, color = "#6366f1" }) => {
  const initials = name.split(" ").map(w => w[0]).join("").slice(0,2).toUpperCase();
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: color + "22", color, border: `1.5px solid ${color}40`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.36, fontWeight: 700, fontFamily: "'Syne',sans-serif",
      flexShrink: 0,
    }}>{initials}</div>
  );
};

/* ─── Search + filter bar ─────────────────────────────────────────────────── */
const SearchBar = ({ dark, placeholder = "Search…", right }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
    <div style={{
      flex: 1, display: "flex", alignItems: "center", gap: 8,
      background: dark ? "#1f2937" : "#f9fafb",
      border: dark ? "1px solid rgba(255,255,255,0.08)" : "1px solid #e5e7eb",
      borderRadius: 10, padding: "8px 12px",
    }}>
      <span style={{ color: "#9ca3af" }}><Ic d={P.search} s={14} /></span>
      <input placeholder={placeholder}
        style={{ background: "none", border: "none", outline: "none", fontSize: 13,
          color: dark ? "#e5e7eb" : "#374151", width: "100%",
          fontFamily: "'DM Sans',sans-serif" }} />
    </div>
    {right}
  </div>
);

/* ─── Add button ─────────────────────────────────────────────────────────── */
const AddBtn = ({ label, onClick }) => (
  <button onClick={onClick} style={{
    background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
    color: "#fff", border: "none", borderRadius: 10,
    padding: "9px 16px", fontSize: 12, fontWeight: 600,
    fontFamily: "'DM Sans',sans-serif",
    cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
    whiteSpace: "nowrap", flexShrink: 0,
    boxShadow: "0 4px 12px rgba(99,102,241,0.35)",
    transition: "transform 0.15s, box-shadow 0.15s",
  }}
    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 6px 16px rgba(99,102,241,0.45)"; }}
    onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 12px rgba(99,102,241,0.35)"; }}>
    <Ic d={P.plus} s={13} />{label}
  </button>
);

/* ─── Field + Input helpers for forms ───────────────────────────────────── */
const F = ({ label, req, children, span = 1 }) => (
  <div style={{ gridColumn: `span ${span}`, display: "flex", flexDirection: "column", gap: 6 }}>
    <label style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", fontFamily: "'DM Sans',sans-serif" }}>
      {label}{req && <span style={{ color: "#f87171", marginLeft: 2 }}>*</span>}
    </label>
    {children}
  </div>
);

const inp = (dark) => ({
  width: "100%", background: dark ? "#1f2937" : "#f9fafb",
  border: dark ? "1px solid rgba(255,255,255,0.1)" : "1px solid #e5e7eb",
  borderRadius: 10, padding: "10px 12px", fontSize: 13,
  color: dark ? "#e5e7eb" : "#374151", outline: "none",
  fontFamily: "'DM Sans',sans-serif", boxSizing: "border-box",
  transition: "border-color 0.15s",
});

const Inp = ({ dark, ...props }) => (
  <input {...props} style={inp(dark)}
    onFocus={e => e.target.style.borderColor = "#6366f1"}
    onBlur={e => e.target.style.borderColor = dark ? "rgba(255,255,255,0.1)" : "#e5e7eb"} />
);

const Sel = ({ dark, options = [], ...props }) => (
  <select {...props} style={{ ...inp(dark), cursor: "pointer" }}>
    <option value="">— Select —</option>
    {options.map(o => <option key={o}>{o}</option>)}
  </select>
);

const Txta = ({ dark, ...props }) => (
  <textarea {...props} rows={3} style={{ ...inp(dark), resize: "vertical" }}
    onFocus={e => e.target.style.borderColor = "#6366f1"}
    onBlur={e => e.target.style.borderColor = dark ? "rgba(255,255,255,0.1)" : "#e5e7eb"} />
);

const SectionHead = ({ children }) => (
  <div style={{
    fontSize: 11, fontWeight: 700, color: "#6366f1",
    letterSpacing: "0.1em", textTransform: "uppercase",
    fontFamily: "'Syne',sans-serif", marginBottom: 14, marginTop: 4,
    paddingBottom: 8, borderBottom: "1px solid rgba(99,102,241,0.15)",
  }}>{children}</div>
);

const FormCard = ({ children, dark }) => (
  <div style={{
    background: dark ? "#111827" : "#fff",
    borderRadius: 16, padding: 24,
    border: dark ? "1px solid rgba(255,255,255,0.06)" : "1px solid #f3f4f6",
    marginBottom: 16,
  }}>{children}</div>
);

const SaveBtn = () => (
  <button style={{
    background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
    color: "#fff", border: "none", borderRadius: 10,
    padding: "10px 24px", fontSize: 13, fontWeight: 600,
    fontFamily: "'DM Sans',sans-serif", cursor: "pointer",
    boxShadow: "0 4px 12px rgba(99,102,241,0.35)",
  }}>Save</button>
);
const CancelBtn = ({ dark }) => (
  <button style={{
    background: "none", color: dark ? "#9ca3af" : "#6b7280",
    border: dark ? "1px solid rgba(255,255,255,0.1)" : "1px solid #e5e7eb",
    borderRadius: 10, padding: "10px 20px", fontSize: 13,
    fontFamily: "'DM Sans',sans-serif", cursor: "pointer",
  }}>Cancel</button>
);

/* ══════════════════════════════════════════════════════════════════════════
   PAGES
══════════════════════════════════════════════════════════════════════════ */

/* ─── DASHBOARD ─────────────────────────────────────────────────────────── */
const DashboardPage = ({ dark }) => {
  const kpis = [
    { label:"Total Active Doctors",   value:24,   icon:"doctor",  color:"#6366f1", bg:"linear-gradient(135deg,#6366f1,#4f46e5)", spark:[10,14,12,18,15,20,24], sub:"↑ 2 this month" },
    { label:"Total Patients",         value:1284, icon:"patient", color:"#10b981", bg:"linear-gradient(135deg,#10b981,#059669)", spark:[800,900,950,1050,1100,1200,1284], sub:"18 new today" },
    { label:"Today's Appointments",   value:47,   icon:"appt",    color:"#f59e0b", bg:"linear-gradient(135deg,#f59e0b,#d97706)", spark:[30,28,35,40,38,44,47], sub:"12 pending" },
    { label:"Today's Registrations",  value:18,   icon:"patient", color:"#ef4444", bg:"linear-gradient(135deg,#ef4444,#dc2626)", spark:[8,10,12,9,14,16,18], sub:"↑ vs 14 yesterday" },
  ];

  const appts = [
    ["Sara Malik","Dr. Ahmed","Today 10:30","Booked","$80","blue"],
    ["James T.","Dr. Priya","Today 11:00","Check-In","$120","green"],
    ["Amina L.","Dr. Chen","Today 11:30","Check-Out","$95","purple"],
    ["Rohan P.","Dr. Ahmed","Today 14:00","Cancelled","—","red"],
    ["Fatima Z.","Dr. Priya","Today 15:30","Booked","$110","blue"],
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 22, color: dark ? "#f9fafb" : "#111827" }}>Dashboard</div>
        <div style={{ fontSize: 13, color: "#9ca3af", marginTop: 2 }}>Welcome back, Super Admin</div>
      </div>

      {/* KPI cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 14 }}>
        {kpis.map((k, i) => <KpiCard key={i} {...k} dark={dark} delay={i * 80} />)}
      </div>

      {/* Earnings chart */}
      <div style={{
        background: dark ? "#111827" : "#fff",
        borderRadius: 16, padding: "24px 24px 18px",
        border: dark ? "1px solid rgba(255,255,255,0.06)" : "1px solid #f3f4f6",
      }}>
        <EarningsChart dark={dark} />
      </div>

      {/* Recent appointments */}
      <TableWrap dark={dark} title="Recent Appointments"
        cols={["PATIENT","DOCTOR","DATE & TIME","STATUS","AMOUNT","ACTION"]}
        actions={<AddBtn label="Add Appointment" />}
        rows={appts.map(([pat, doc, dt, st, amt, c], i) => (
          <Tr key={i} dark={dark} cells={[
            <div style={{ display:"flex",alignItems:"center",gap:8 }}>
              <Av name={pat} size={28} color={["#6366f1","#10b981","#8b5cf6","#ef4444","#f59e0b"][i]} />
              <span style={{ fontWeight:500, color: dark?"#f3f4f6":"#111827" }}>{pat}</span>
            </div>,
            doc, dt,
            <Badge label={st} color={c} />,
            <span style={{ fontWeight:600, color: dark?"#f3f4f6":"#111827" }}>{amt}</span>,
            <div style={{ display:"flex",gap:6 }}>
              <button style={{ background:"#6366f122",border:"none",borderRadius:6,padding:"4px 8px",cursor:"pointer",color:"#6366f1" }}><Ic d={P.edit} s={12} /></button>
              <button style={{ background:"#ef444422",border:"none",borderRadius:6,padding:"4px 8px",cursor:"pointer",color:"#ef4444" }}><Ic d={P.trash} s={12} /></button>
            </div>,
          ]} />
        ))}
      />
    </div>
  );
};

/* ─── STAFFS ────────────────────────────────────────────────────────────── */
const StaffsPage = ({ dark }) => (
  <div>
    <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:20,color:dark?"#f9fafb":"#111827",marginBottom:20 }}>Staffs</div>
    <SearchBar dark={dark} right={<AddBtn label="Add Staff" />} />
    <TableWrap dark={dark} cols={["FULL NAME","ROLE","EMAIL VERIFIED","ACTION"]}
      rows={[
        <Tr key={0} dark={dark} cells={[
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <Av name="John Doe" size={30} /><div><div style={{fontWeight:600,color:dark?"#f3f4f6":"#111827"}}>John Doe</div><div style={{fontSize:11,color:"#9ca3af"}}>john@gmail.com</div></div>
          </div>,
          <Badge label="Staff" color="blue" />,
          <Toggle on={true} />,
          <div style={{display:"flex",gap:6}}>
            <button style={{background:"#6366f122",border:"none",borderRadius:6,padding:"4px 8px",cursor:"pointer",color:"#6366f1"}}><Ic d={P.edit} s={12} /></button>
            <button style={{background:"#ef444422",border:"none",borderRadius:6,padding:"4px 8px",cursor:"pointer",color:"#ef4444"}}><Ic d={P.trash} s={12} /></button>
          </div>
        ]} />
      ]}
    />
  </div>
);

/* ─── ADD STAFF FORM ────────────────────────────────────────────────────── */
const AddStaffPage = ({ dark }) => (
  <div>
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}}>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:20,color:dark?"#f9fafb":"#111827"}}>Add Staff</div>
    </div>
    <FormCard dark={dark}>
      <SectionHead>Personal Details</SectionHead>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
        <F label="First Name" req><Inp dark={dark} placeholder="First Name" /></F>
        <F label="Last Name" req><Inp dark={dark} placeholder="Last Name" /></F>
        <F label="Email" req><Inp dark={dark} type="email" placeholder="Email" /></F>
        <F label="Contact No"><Inp dark={dark} placeholder="Contact No" /></F>
        <F label="Password" req><Inp dark={dark} type="password" placeholder="Password" /></F>
        <F label="Confirm Password" req><Inp dark={dark} type="password" placeholder="Confirm Password" /></F>
        <F label="Role" req><Sel dark={dark} options={["Admin","Doctor","Staff","Receptionist"]} /></F>
        <F label="Gender" req>
          <div style={{display:"flex",gap:16,alignItems:"center",paddingTop:8}}>
            {["Male","Female"].map(g => <label key={g} style={{display:"flex",alignItems:"center",gap:6,fontSize:13,cursor:"pointer",color:dark?"#d1d5db":"#374151"}}><input type="radio" name="gender" />{g}</label>)}
          </div>
        </F>
      </div>
    </FormCard>
    <FormCard dark={dark}>
      <SectionHead>Address Information</SectionHead>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
        <F label="Address 1"><Inp dark={dark} placeholder="Address 1" /></F>
        <F label="Address 2"><Inp dark={dark} placeholder="Address 2" /></F>
        <F label="Country"><Sel dark={dark} options={["India","USA","UK","Canada"]} /></F>
        <F label="State"><Sel dark={dark} options={["Rajasthan","Maharashtra","Delhi"]} /></F>
        <F label="City"><Sel dark={dark} options={["Jaipur","Mumbai","Delhi"]} /></F>
        <F label="Postal Code"><Inp dark={dark} placeholder="Postal Code" /></F>
      </div>
    </FormCard>
    <div style={{display:"flex",gap:10}}><SaveBtn /><CancelBtn dark={dark} /></div>
  </div>
);

/* ─── DOCTORS ───────────────────────────────────────────────────────────── */
const DoctorsPage = ({ dark }) => {
  const rows = [
    ["Adam Doe","General Medicine","$50.00",true,"08 Nov 2023"],
    ["Dr. Priya S.","Dermatology","$80.00",true,"12 Jan 2024"],
    ["Dr. Chen L.","Cardiology","$120.00",false,"03 Mar 2024"],
  ];
  return (
    <div>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:20,color:dark?"#f9fafb":"#111827",marginBottom:20}}>Doctors</div>
      <SearchBar dark={dark} right={<><button style={{background:dark?"#1f2937":"#f3f4f6",border:"none",borderRadius:8,padding:"8px",cursor:"pointer",color:"#6b7280"}}><Ic d={P.filter} s={14}/></button><AddBtn label="Add Doctor" /></>} />
      <TableWrap dark={dark} cols={["DOCTOR","STATUS","EMAIL VERIFIED","IMPERSONATE","REGISTERED ON","ACTION"]}
        rows={rows.map(([name,spec,charge,active,reg],i) => (
          <Tr key={i} dark={dark} cells={[
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <Av name={name} size={30} color={["#6366f1","#10b981","#f59e0b"][i]} />
              <div><div style={{fontWeight:600,color:dark?"#f3f4f6":"#111827"}}>{name}</div><div style={{fontSize:11,color:"#9ca3af"}}>{spec}</div></div>
            </div>,
            <Toggle on={active} />,
            <Toggle on={true} />,
            <button style={{background:"#6366f115",color:"#6366f1",border:"1px solid #6366f130",borderRadius:8,padding:"4px 10px",fontSize:11,fontWeight:600,cursor:"pointer"}}>Impersonate</button>,
            reg,
            <div style={{display:"flex",gap:6}}>
              <button style={{background:"#6366f122",border:"none",borderRadius:6,padding:"4px 8px",cursor:"pointer",color:"#6366f1"}}><Ic d={P.edit} s={12} /></button>
              <button style={{background:"#ef444422",border:"none",borderRadius:6,padding:"4px 8px",cursor:"pointer",color:"#ef4444"}}><Ic d={P.trash} s={12} /></button>
            </div>
          ]} />
        ))}
      />
    </div>
  );
};

/* ─── ADD DOCTOR FORM ───────────────────────────────────────────────────── */
const AddDoctorPage = ({ dark }) => {
  const [charge, setCharge] = useState("");
  const [extra, setExtra] = useState("");
  const total = ((parseFloat(charge)||0)+(parseFloat(extra)||0)).toFixed(2);
  return (
    <div>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:20,color:dark?"#f9fafb":"#111827",marginBottom:20}}>Add Doctor</div>
      <FormCard dark={dark}>
        <SectionHead>Personal Info</SectionHead>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          <F label="First Name" req><Inp dark={dark} placeholder="First Name" /></F>
          <F label="Last Name" req><Inp dark={dark} placeholder="Last Name" /></F>
          <F label="Email" req><Inp dark={dark} type="email" placeholder="Email" /></F>
          <F label="Contact Number"><Inp dark={dark} placeholder="Contact Number" /></F>
          <F label="Password" req><Inp dark={dark} type="password" placeholder="Password" /></F>
          <F label="Confirm Password" req><Inp dark={dark} type="password" placeholder="Confirm Password" /></F>
          <F label="Specialization" req>
            <Sel dark={dark} options={["General Medicine","Cardiology","Dermatology","Neurology","Orthopedics","Pediatrics","Ophthalmology","Nuclear Medicine"]} />
          </F>
          <F label="Gender">
            <div style={{display:"flex",gap:16,alignItems:"center",paddingTop:8}}>
              {["Male","Female"].map(g=><label key={g} style={{display:"flex",alignItems:"center",gap:6,fontSize:13,cursor:"pointer",color:dark?"#d1d5db":"#374151"}}><input type="radio" name="gender2" />{g}</label>)}
            </div>
          </F>
          <F label="Blood Group"><Sel dark={dark} options={["A+","A−","B+","B−","AB+","AB−","O+","O−"]} /></F>
          <F label="Experience (years)"><Inp dark={dark} type="number" placeholder="e.g. 5" /></F>
          <F label="Twitter URL"><Inp dark={dark} placeholder="Twitter URL" /></F>
          <F label="Instagram"><Inp dark={dark} placeholder="Instagram URL" /></F>
          <F label="LinkedIn URL" span={2}><Inp dark={dark} placeholder="LinkedIn URL" /></F>
          <F label="Bio / About" span={2}><Txta dark={dark} placeholder="Short description..." /></F>
        </div>
      </FormCard>
      <FormCard dark={dark}>
        <SectionHead>Consultation Fees</SectionHead>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14}}>
          <F label="Base Charge ($)" req>
            <Inp dark={dark} type="number" value={charge} onChange={e=>setCharge(e.target.value)} placeholder="0.00" />
          </F>
          <F label="Extra Fees ($)">
            <Inp dark={dark} type="number" value={extra} onChange={e=>setExtra(e.target.value)} placeholder="0.00" />
          </F>
          <F label="Total Payable">
            <div style={{...inp(dark),background:dark?"#1c2a1c":"#f0fdf4",color:"#059669",fontWeight:700,border:"1px solid #6ee7b7"}}>${total}</div>
          </F>
        </div>
      </FormCard>
      <FormCard dark={dark}>
        <SectionHead>Address Information</SectionHead>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          <F label="Address 1"><Inp dark={dark} placeholder="Address 1" /></F>
          <F label="Address 2"><Inp dark={dark} placeholder="Address 2" /></F>
          <F label="Country"><Sel dark={dark} options={["India","USA","UK","Canada"]} /></F>
          <F label="State"><Sel dark={dark} options={["Rajasthan","Maharashtra","Delhi"]} /></F>
          <F label="City"><Sel dark={dark} options={["Jaipur","Mumbai","Delhi"]} /></F>
          <F label="Postal Code"><Inp dark={dark} placeholder="Postal Code" /></F>
        </div>
      </FormCard>
      <div style={{display:"flex",gap:10}}><SaveBtn /><CancelBtn dark={dark} /></div>
    </div>
  );
};

/* ─── PATIENTS ──────────────────────────────────────────────────────────── */
const PatientsPage = ({ dark }) => (
  <div>
    <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:20,color:dark?"#f9fafb":"#111827",marginBottom:20}}>Patients</div>
    <SearchBar dark={dark} right={<><button style={{background:dark?"#1f2937":"#f3f4f6",border:"none",borderRadius:8,padding:"8px",cursor:"pointer",color:"#6b7280"}}><Ic d={P.filter} s={14}/></button><AddBtn label="Add Patient" /></>} />
    <TableWrap dark={dark} cols={["NAME","TOTAL APPTS","EMAIL TOGGLE","MY PATIENTS","BLOOD GROUP TAB","ACTION"]}
      rows={[
        <Tr key={0} dark={dark} cells={[
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <Av name="Fatima Zahra" size={30} color="#10b981" />
            <div><div style={{fontWeight:600,color:dark?"#f3f4f6":"#111827"}}>Fatima Zahra</div><div style={{fontSize:11,color:"#9ca3af"}}>fatima@email.com</div></div>
          </div>,
          <span style={{fontWeight:600}}>0</span>,
          <Toggle on={false} />,
          <Badge label="Impersonate" color="purple" />,
          <button style={{background:"#6366f115",color:"#6366f1",border:"1px solid #6366f130",borderRadius:8,padding:"4px 10px",fontSize:11,fontWeight:600,cursor:"pointer"}}>Show Patient Card</button>,
          <div style={{display:"flex",gap:6}}>
            <button style={{background:"#6366f122",border:"none",borderRadius:6,padding:"4px 8px",cursor:"pointer",color:"#6366f1"}}><Ic d={P.edit} s={12} /></button>
            <button style={{background:"#ef444422",border:"none",borderRadius:6,padding:"4px 8px",cursor:"pointer",color:"#ef4444"}}><Ic d={P.trash} s={12} /></button>
          </div>
        ]} />
      ]}
    />
  </div>
);

/* ─── SMART PATIENT CARDS ───────────────────────────────────────────────── */
const SmartCardsPage = ({ dark }) => {
  const [tab, setTab] = useState("templates");
  const [fields, setFields] = useState({ show_name:true, show_id:true, show_qr:true, show_blood:true, show_dob:true, show_phone:true, show_doctor:true, show_clinic:true });
  const toggle = k => setFields(f=>({...f,[k]:!f[k]}));

  return (
    <div>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:20,color:dark?"#f9fafb":"#111827",marginBottom:16}}>Smart Patient Cards</div>
      <div style={{display:"flex",gap:0,borderBottom:dark?"1px solid rgba(255,255,255,0.08)":"1px solid #e5e7eb",marginBottom:20}}>
        {[["templates","Smart Patient Card Templates"],["generate","Generate Patient Smart Cards"]].map(([id,label])=>(
          <button key={id} onClick={()=>setTab(id)} style={{
            background:"none",border:"none",cursor:"pointer",
            padding:"10px 20px",fontSize:13,fontWeight:tab===id?700:400,
            color:tab===id?"#6366f1":dark?"#9ca3af":"#6b7280",
            borderBottom:tab===id?"2px solid #6366f1":"2px solid transparent",
            fontFamily:"'DM Sans',sans-serif",
          }}>{label}</button>
        ))}
      </div>

      {tab === "templates" ? (
        <div>
          <SearchBar dark={dark} right={<AddBtn label="Add Smart Template" />} />
          <TableWrap dark={dark} cols={["TEMPLATE NAME","IMAGE SHOW","QR SHOW","PHONE SHOW","DOB SHOW","BLOOD GROUP SHOW","ADDRESS SHOW","UNIQUE ID SHOW","ACTION"]}
            rows={[
              <Tr key={0} dark={dark} cells={[
                "Name Template",
                ...[true,true,true,true,true,true,true].map((v,i)=><Toggle key={i} on={v} />),
                <div style={{display:"flex",gap:6}}>
                  <button style={{background:"#ef444422",border:"none",borderRadius:6,padding:"4px 8px",cursor:"pointer",color:"#ef4444"}}><Ic d={P.trash} s={12} /></button>
                </div>
              ]} />
            ]}
          />
        </div>
      ) : (
        <div>
          <SearchBar dark={dark} right={<AddBtn label="Generate Patient Card" />} />
          <TableWrap dark={dark} cols={["NAME","UNIQUE CARD ID","CARD IS USED","ACTION"]}
            rows={[]} />
          <div style={{textAlign:"center",padding:"40px",color:"#9ca3af",fontSize:13}}>No data available in table</div>
        </div>
      )}

      {/* Add Smart Card modal area */}
      <FormCard dark={dark} style={{marginTop:20}}>
        <SectionHead>Add Smart Card Template</SectionHead>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24,alignItems:"start"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr",gap:12}}>
            <F label="Template Name" req><Inp dark={dark} placeholder="Enter template name" /></F>
            <F label="Header Color"><Inp dark={dark} type="color" defaultValue="#1a1a2e" style={{height:40,padding:4}} /></F>
            {Object.entries({show_name:"Name Show",show_phone:"Phone Show",show_dob:"DOB Show",show_blood:"Blood Group Show",show_doctor:"Address Show",show_clinic:"Unique ID Show"}).map(([k,label])=>(
              <div key={k} style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <span style={{fontSize:13,color:dark?"#d1d5db":"#374151"}}>{label}</span>
                <Toggle on={fields[k]} />
              </div>
            ))}
          </div>
          {/* Card preview */}
          <div style={{
            borderRadius:16,overflow:"hidden",
            boxShadow:"0 8px 32px rgba(0,0,0,0.15)",
            border:"1px solid rgba(255,255,255,0.1)",
            maxWidth:300,
          }}>
            <div style={{background:"linear-gradient(135deg,#1a1a2e,#16213e)",padding:"14px 16px",display:"flex",alignItems:"center",gap:10}}>
              <div style={{width:32,height:32,borderRadius:8,background:"rgba(255,255,255,0.15)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <span style={{color:"#fff",fontSize:11,fontWeight:800,fontFamily:"'Syne',sans-serif"}}>TC</span>
              </div>
              <span style={{color:"#fff",fontWeight:700,fontFamily:"'Syne',sans-serif",fontSize:14}}>TCARE</span>
            </div>
            <div style={{background:"#fff",padding:"14px 16px",display:"flex",gap:12,alignItems:"flex-start"}}>
              <Av name="James Arov" size={44} color="#6366f1" />
              <div style={{flex:1}}>
                {fields.show_name && <div style={{fontWeight:700,fontSize:13,color:"#111827",fontFamily:"'Syne',sans-serif"}}>James Arov</div>}
                <div style={{fontSize:11,color:"#6b7280",marginTop:2}}>james@example.com</div>
                <div style={{display:"flex",gap:8,marginTop:6,flexWrap:"wrap"}}>
                  {fields.show_blood && <Badge label="O+" color="red" />}
                  {fields.show_dob && <span style={{fontSize:10,color:"#9ca3af"}}>1990-05-12</span>}
                </div>
                {fields.show_phone && <div style={{fontSize:11,color:"#6b7280",marginTop:4}}>+91 98765 43210</div>}
              </div>
              {fields.show_qr && (
                <div style={{width:52,height:52,background:"#f3f4f6",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <Ic d={P.qr} s={32} style={{color:"#374151"}} />
                </div>
              )}
            </div>
            <div style={{background:"linear-gradient(135deg,#1a1a2e,#16213e)",padding:"8px 16px",textAlign:"right"}}>
              <span style={{fontSize:9,color:"rgba(255,255,255,0.5)",fontFamily:"'DM Sans',sans-serif"}}>TCARE-2025-00847</span>
            </div>
          </div>
        </div>
        <div style={{display:"flex",gap:10,marginTop:20}}><SaveBtn /><CancelBtn dark={dark} /></div>
      </FormCard>
    </div>
  );
};

/* ─── APPOINTMENTS ──────────────────────────────────────────────────────── */
const AppointmentsPage = ({ dark }) => {
  const [form, setForm] = useState({ doctor:"", date:"", service:"", patient:"", charge:"", extra:"" });
  const total = ((parseFloat(form.charge)||0)+(parseFloat(form.extra)||0)).toFixed(2);
  return (
    <div>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:20,color:dark?"#f9fafb":"#111827",marginBottom:20}}>Appointments</div>
      <SearchBar dark={dark} right={<><button style={{background:dark?"#1f2937":"#f3f4f6",border:"none",borderRadius:8,padding:"8px",cursor:"pointer",color:"#6b7280"}}><Ic d={P.filter} s={14}/></button><AddBtn label="Add Appointment" /></>} />
      <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
        {[["Booked","blue"],["Check-In","green"],["Check-Out","purple"],["Cancelled","red"]].map(([l,c])=><Badge key={l} label={l} color={c} />)}
      </div>
      <TableWrap dark={dark} cols={["DOCTOR","PATIENT","APPOINTMENT ↑","STATUS","AMOUNT","ACTION"]}
        rows={[]} />
      <div style={{textAlign:"center",padding:"40px",color:"#9ca3af",fontSize:13}}>No data available in table</div>

      {/* Add Appointment form */}
      <FormCard dark={dark} style={{marginTop:20}}>
        <SectionHead>Add Appointment</SectionHead>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          <F label="Doctor" req><Sel dark={dark} options={["Dr. Ahmed","Dr. Priya","Dr. Chen"]} /></F>
          <F label="Date" req><Inp dark={dark} type="date" /></F>
          <F label="Service" req><Sel dark={dark} options={["Consultation","Surgery","Emergency","Dermatology"]} /></F>
          <F label="Patient" req><Sel dark={dark} options={["Fatima Zahra","James T.","Sara Malik"]} /></F>
        </div>
        <div style={{textAlign:"center",padding:"16px",fontSize:12,color:"#9ca3af",margin:"12px 0"}}>No time slots found</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          <F label="Description" span={2}><Txta dark={dark} placeholder="Description" /></F>
          <F label="Payment Method" req><Sel dark={dark} options={["Stripe","Razorpay","Paypal","Cash"]} /></F>
          <F label="Charge ($)" req>
            <Inp dark={dark} type="number" value={form.charge} onChange={e=>setForm(f=>({...f,charge:e.target.value}))} placeholder="Charge" />
          </F>
          <F label="Extra Fees ($)">
            <Inp dark={dark} type="number" value={form.extra} onChange={e=>setForm(f=>({...f,extra:e.target.value}))} placeholder="Extra fees" />
          </F>
          <F label="Total Payable Amount">
            <div style={{...inp(dark),background:dark?"#1c2a1c":"#f0fdf4",color:"#059669",fontWeight:700,border:"1px solid #6ee7b7"}}>${total}</div>
          </F>
        </div>
        <div style={{display:"flex",gap:10,marginTop:16}}><SaveBtn /><CancelBtn dark={dark} /></div>
      </FormCard>
    </div>
  );
};

/* ─── MEDICINES ─────────────────────────────────────────────────────────── */
const MedicinesPage = ({ dark }) => {
  const tabs = ["Medicine Categories","Medicine Brands","Medicine Salts","Purchase Medicines","Used Medicines","Used Medicine Stats"];
  const [tab, setTab] = useState(0);
  return (
    <div>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:20,color:dark?"#f9fafb":"#111827",marginBottom:16}}>Medicines</div>
      <div style={{display:"flex",gap:0,borderBottom:dark?"1px solid rgba(255,255,255,0.08)":"1px solid #e5e7eb",marginBottom:20,overflowX:"auto"}}>
        {tabs.map((t,i)=>(
          <button key={i} onClick={()=>setTab(i)} style={{
            background:"none",border:"none",cursor:"pointer",whiteSpace:"nowrap",
            padding:"10px 16px",fontSize:12,fontWeight:tab===i?700:400,
            color:tab===i?"#6366f1":dark?"#9ca3af":"#6b7280",
            borderBottom:tab===i?"2px solid #6366f1":"2px solid transparent",
            fontFamily:"'DM Sans',sans-serif",
          }}>{t}</button>
        ))}
      </div>
      <SearchBar dark={dark} right={<AddBtn label="New Medicine Category" />} />
      <TableWrap dark={dark} cols={["NAME","ACTION"]} rows={[]} />
      <div style={{textAlign:"center",padding:"40px",color:"#9ca3af",fontSize:13}}>No data available in table</div>
    </div>
  );
};

/* ─── TRANSACTIONS ──────────────────────────────────────────────────────── */
const TransactionsPage = ({ dark }) => (
  <div>
    <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:20,color:dark?"#f9fafb":"#111827",marginBottom:20}}>Transactions</div>
    <SearchBar dark={dark} />
    <TableWrap dark={dark} cols={["TX NO","DATE","PAYMENT METHOD","APPOINTMENT STATUS","AMOUNT","ACTION"]} rows={[]} />
    <div style={{textAlign:"center",padding:"40px",color:"#9ca3af",fontSize:13}}>No data available in table</div>
  </div>
);

/* ─── VISITS ────────────────────────────────────────────────────────────── */
const VisitsPage = ({ dark }) => (
  <div>
    <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:20,color:dark?"#f9fafb":"#111827",marginBottom:20}}>Visits</div>
    <SearchBar dark={dark} right={<AddBtn label="Add Visit" />} />
    <TableWrap dark={dark} cols={["VISIT TITLE","PATIENT","VISIT DATE","ACTION"]} rows={[]} />
    <div style={{textAlign:"center",padding:"40px",color:"#9ca3af",fontSize:13}}>No data available in table</div>

    <FormCard dark={dark} style={{marginTop:20}}>
      <SectionHead>Add Visit</SectionHead>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
        <F label="Visit Title" req><Inp dark={dark} placeholder="Visit Title" /></F>
        <F label="Doctor" req><Sel dark={dark} options={["Dr. Ahmed","Dr. Priya","Dr. Chen"]} /></F>
        <F label="Patient" req><Sel dark={dark} options={["Fatima Zahra","James T.","Sara Malik"]} /></F>
        <F label="Description"><Txta dark={dark} placeholder="Description" /></F>
      </div>
      <div style={{display:"flex",gap:10,marginTop:16}}><SaveBtn /><CancelBtn dark={dark} /></div>
    </FormCard>
  </div>
);

/* ─── SERVICES ──────────────────────────────────────────────────────────── */
const ServicesPage = ({ dark }) => {
  const services = [
    ["Consultation","General","$50.00",true],
    ["Treatment","Unlimited","$80.00",true],
    ["Surgery","General","$200.00",true],
    ["Emergency","Dermatologist","$150.00",true],
    ["General","Dermatologist","$60.00",true],
    ["Qualified Doctors","General","$90.00",true],
  ];
  return (
    <div>
      <div style={{display:"flex",gap:0,borderBottom:dark?"1px solid rgba(255,255,255,0.08)":"1px solid #e5e7eb",marginBottom:20}}>
        {["Services","Service Configuration"].map((t,i)=>(
          <button key={i} style={{background:"none",border:"none",cursor:"pointer",padding:"10px 20px",fontSize:13,fontWeight:i===0?700:400,color:i===0?"#6366f1":dark?"#9ca3af":"#6b7280",borderBottom:i===0?"2px solid #6366f1":"2px solid transparent",fontFamily:"'DM Sans',sans-serif"}}>{t}</button>
        ))}
      </div>
      <SearchBar dark={dark} right={<AddBtn label="Add Service" />} />
      <TableWrap dark={dark} cols={["ICON","NAME","CATEGORY","IMAGE SLIDER","STATUS","ACTION"]}
        rows={services.map(([name,cat,charge,active],i)=>(
          <Tr key={i} dark={dark} cells={[
            <Av name={name} size={28} color={["#6366f1","#10b981","#f59e0b","#ef4444","#8b5cf6","#06b6d4"][i]} />,
            <span style={{fontWeight:600,color:dark?"#f3f4f6":"#111827"}}>{name}</span>,
            cat, charge,
            <Toggle on={active} />,
            <div style={{display:"flex",gap:6}}>
              <button style={{background:"#6366f122",border:"none",borderRadius:6,padding:"4px 8px",cursor:"pointer",color:"#6366f1"}}><Ic d={P.edit} s={12} /></button>
              <button style={{background:"#ef444422",border:"none",borderRadius:6,padding:"4px 8px",cursor:"pointer",color:"#ef4444"}}><Ic d={P.trash} s={12} /></button>
            </div>
          ]} />
        ))}
      />
    </div>
  );
};

/* ─── SPECIALIZATIONS ───────────────────────────────────────────────────── */
const SpecializationsPage = ({ dark }) => {
  const specs = ["General Medicine","Immunology","Medical Genetics","Dermatology","Nuclear Medicine","Pediatrics","Pulmonary Medicine","Pathology","Pharmacology","Psychiatry","Proctology"];
  return (
    <div>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:20,color:dark?"#f9fafb":"#111827",marginBottom:20}}>Specializations</div>
      <SearchBar dark={dark} right={<AddBtn label="Add Specialization" />} />
      <TableWrap dark={dark} cols={["DETAIL","ACTION"]}
        rows={specs.map((s,i)=>(
          <Tr key={i} dark={dark} cells={[
            <span style={{fontWeight:500,color:dark?"#e5e7eb":"#374151"}}>{s}</span>,
            <div style={{display:"flex",gap:6}}>
              <button style={{background:"#6366f122",border:"none",borderRadius:6,padding:"4px 8px",cursor:"pointer",color:"#6366f1"}}><Ic d={P.edit} s={12} /></button>
              <button style={{background:"#ef444422",border:"none",borderRadius:6,padding:"4px 8px",cursor:"pointer",color:"#ef4444"}}><Ic d={P.trash} s={12} /></button>
            </div>
          ]} />
        ))}
      />
    </div>
  );
};

/* ─── ENQUIRIES ─────────────────────────────────────────────────────────── */
const EnquiriesPage = ({ dark }) => (
  <div>
    <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:20,color:dark?"#f9fafb":"#111827",marginBottom:20}}>Enquiries</div>
    <SearchBar dark={dark} />
    <TableWrap dark={dark} cols={["NAME","MESSAGE","STATUS","CREATED BY","ACTION"]} rows={[]} />
    <div style={{textAlign:"center",padding:"40px",color:"#9ca3af",fontSize:13}}>No data available in table</div>
  </div>
);

/* ─── SUBSCRIBERS ───────────────────────────────────────────────────────── */
const SubscribersPage = ({ dark }) => (
  <div>
    <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:20,color:dark?"#f9fafb":"#111827",marginBottom:20}}>Subscribers</div>
    <SearchBar dark={dark} />
    <TableWrap dark={dark} cols={["EMAIL","ACTION"]} rows={[]} />
    <div style={{textAlign:"center",padding:"40px",color:"#9ca3af",fontSize:13}}>No data available in table</div>
  </div>
);

/* ─── FRONT CMS ─────────────────────────────────────────────────────────── */
const FrontCMSPage = ({ dark }) => {
  const tabs = ["CMS","Banners","Find a Doctor","Doctor Info","Testimonials"];
  const [tab, setTab] = useState(0);
  return (
    <div>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:20,color:dark?"#f9fafb":"#111827",marginBottom:16}}>Front CMS</div>
      <div style={{display:"flex",gap:0,borderBottom:dark?"1px solid rgba(255,255,255,0.08)":"1px solid #e5e7eb",marginBottom:20}}>
        {tabs.map((t,i)=>(
          <button key={i} onClick={()=>setTab(i)} style={{background:"none",border:"none",cursor:"pointer",whiteSpace:"nowrap",padding:"10px 16px",fontSize:12,fontWeight:tab===i?700:400,color:tab===i?"#6366f1":dark?"#9ca3af":"#6b7280",borderBottom:tab===i?"2px solid #6366f1":"2px solid transparent",fontFamily:"'DM Sans',sans-serif"}}>{t}</button>
        ))}
      </div>
      <FormCard dark={dark}>
        {tab === 0 && (
          <>
            <SectionHead>About Section</SectionHead>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14,marginBottom:14}}>
              {[1,2,3].map(n=>(
                <F key={n} label={`About Image ${n}`}>
                  <label style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:100,border:dark?"1px dashed rgba(255,255,255,0.15)":"1px dashed #d1d5db",borderRadius:10,cursor:"pointer",gap:6,color:"#9ca3af",fontSize:12}}>
                    <Ic d={P.upload} s={20} />
                    <span>Allowed: jpg, jpeg, png</span>
                    <input type="file" style={{display:"none"}} />
                  </label>
                </F>
              ))}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
              <F label="About Title" req><Inp dark={dark} placeholder="What We Do At TCARE" /></F>
              <F label="About Experience" req><Inp dark={dark} placeholder="Experience" /></F>
              <F label="About Short Description" span={2}><Txta dark={dark} placeholder="Short description..." /></F>
              <F label="Terms & Conditions" span={2}><Txta dark={dark} placeholder="Terms..." /></F>
              <F label="Privacy Policy" span={2}><Txta dark={dark} placeholder="Privacy policy..." /></F>
            </div>
            <div style={{display:"flex",gap:10,marginTop:16}}><SaveBtn /></div>
          </>
        )}
        {tab !== 0 && <div style={{padding:"40px",textAlign:"center",color:"#9ca3af",fontSize:13}}>Content for {tabs[tab]} section</div>}
      </FormCard>
    </div>
  );
};

/* ─── ROLES ─────────────────────────────────────────────────────────────── */
const RolesPage = ({ dark }) => {
  const perms = [
    "Manage Doctor Activity","Manage Doctors","Manage Appointments","Manage Staff","Manage Settings","Manage Specializations","Manage Roles","Manage Area","Manage Front CMS",
    "Manage Medicine Area","Manage Patients","Manage Patient Data","Manage Doctor Sessions","Manage Services","Manage Countries","Manage Cities","Manage Currencies","Manage Transactions",
  ];
  return (
    <div>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:20,color:dark?"#f9fafb":"#111827",marginBottom:20}}>Add Role</div>
      <FormCard dark={dark}>
        <F label="Name" req><Inp dark={dark} placeholder="Role name" /></F>
        <div style={{marginTop:20}}>
          <SectionHead>Permissions</SectionHead>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
            {perms.map((perm,i)=>(
              <label key={i} style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer",padding:"6px 8px",borderRadius:8,background:dark?"rgba(255,255,255,0.02)":"#f9fafb"}}>
                <input type="checkbox" style={{accentColor:"#6366f1"}} />
                <span style={{fontSize:13,color:dark?"#d1d5db":"#374151"}}>{perm}</span>
              </label>
            ))}
          </div>
        </div>
        <div style={{display:"flex",gap:10,marginTop:20}}><SaveBtn /><CancelBtn dark={dark} /></div>
      </FormCard>
    </div>
  );
};

/* ─── CURRENCIES ────────────────────────────────────────────────────────── */
const CurrenciesPage = ({ dark }) => {
  const currencies = [["United States (USD)","$","1"],["Indian rupee","₹","INR"]];
  return (
    <div>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:20,color:dark?"#f9fafb":"#111827",marginBottom:20}}>Currencies</div>
      <SearchBar dark={dark} right={<AddBtn label="Add Currency" />} />
      <TableWrap dark={dark} cols={["CURRENCY NAME","CURRENCY ICON","CURRENCY CODE","ACTION"]}
        rows={currencies.map(([name,icon,code],i)=>(
          <Tr key={i} dark={dark} cells={[
            <span style={{fontWeight:500,color:dark?"#e5e7eb":"#374151"}}>{name}</span>,
            <span style={{fontWeight:700,fontSize:16,color:"#6366f1"}}>{icon}</span>,
            code,
            <div style={{display:"flex",gap:6}}>
              <button style={{background:"#6366f122",border:"none",borderRadius:6,padding:"4px 8px",cursor:"pointer",color:"#6366f1"}}><Ic d={P.edit} s={12} /></button>
              <button style={{background:"#ef444422",border:"none",borderRadius:6,padding:"4px 8px",cursor:"pointer",color:"#ef4444"}}><Ic d={P.trash} s={12} /></button>
            </div>
          ]} />
        ))}
      />
    </div>
  );
};

/* ─── SETTINGS ──────────────────────────────────────────────────────────── */
const SettingsPage = ({ dark }) => (
  <div>
    <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:20,color:dark?"#f9fafb":"#111827",marginBottom:20}}>Settings</div>
    <div style={{display:"flex",gap:0,borderBottom:dark?"1px solid rgba(255,255,255,0.08)":"1px solid #e5e7eb",marginBottom:20}}>
      {["General","Contact Information"].map((t,i)=>(
        <button key={i} style={{background:"none",border:"none",cursor:"pointer",padding:"10px 20px",fontSize:13,fontWeight:i===0?700:400,color:i===0?"#6366f1":dark?"#9ca3af":"#6b7280",borderBottom:i===0?"2px solid #6366f1":"2px solid transparent",fontFamily:"'DM Sans',sans-serif"}}>{t}</button>
      ))}
    </div>
    <FormCard dark={dark}>
      <SectionHead>General Details</SectionHead>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
        <F label="Clinic Name" req><Inp dark={dark} placeholder="TCARE Appointment Management" /></F>
        <F label="Contact No"><Inp dark={dark} placeholder="+91 0000000000" /></F>
        <F label="Default Country Code"><Inp dark={dark} placeholder="Default Country Code" /></F>
        <F label="Email"><Inp dark={dark} type="email" placeholder="clinic@email.com" /></F>
        <F label="Specialization" span={2}>
          <Sel dark={dark} options={["General Medicine","Medical Genetics","Immunology","Dermatology","Nuclear Medicine"]} />
        </F>
        <F label="Currency"><Sel dark={dark} options={["United States (USD)","Indian Rupee (INR)"]} /></F>
        <F label="Default Language"><Sel dark={dark} options={["English","Hindi","French"]} /></F>
      </div>
      <SectionHead style={{marginTop:20}}>Payment Methods</SectionHead>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
        {["Razorpay","Stripe","Paystack","Paypal","Mercadopago","Authorize","Mollie"].map(pm=>(
          <label key={pm} style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer",fontSize:13,color:dark?"#d1d5db":"#374151"}}>
            <input type="checkbox" defaultChecked style={{accentColor:"#6366f1"}} />{pm}
          </label>
        ))}
      </div>
      <div style={{display:"flex",gap:10,marginTop:20}}><SaveBtn /></div>
    </FormCard>
  </div>
);

/* ─── Generic placeholder ────────────────────────────────────────────────── */
const PlaceholderPage = ({ dark, label }) => (
  <div style={{textAlign:"center",padding:"80px 40px"}}>
    <div style={{fontSize:40,marginBottom:12,opacity:0.3}}>◎</div>
    <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:18,color:dark?"#6b7280":"#9ca3af"}}>{label}</div>
    <div style={{fontSize:13,color:"#9ca3af",marginTop:6}}>Module ready for implementation</div>
  </div>
);

/* ══════════════════════════════════════════════════════════════════════════
   ROOT
══════════════════════════════════════════════════════════════════════════ */
export default function App() {
  const [page, setPage] = useState("dashboard");
  const [dark, setDark] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState("");

  const bg   = dark ? "#0d1117" : "#f8fafc";
  const side  = dark ? "#111827" : "#ffffff";
  const text  = dark ? "#f9fafb" : "#111827";

  const renderPage = () => {
    switch(page) {
      case "dashboard":       return <DashboardPage dark={dark} />;
      case "staffs":          return <StaffsPage dark={dark} />;
      case "add-staff":       return <AddStaffPage dark={dark} />;
      case "doctors":         return <DoctorsPage dark={dark} />;
      case "add-doctor":      return <AddDoctorPage dark={dark} />;
      case "patients":        return <PatientsPage dark={dark} />;
      case "smart-cards":     return <SmartCardsPage dark={dark} />;
      case "appointments":    return <AppointmentsPage dark={dark} />;
      case "medicines":       return <MedicinesPage dark={dark} />;
      case "transactions":    return <TransactionsPage dark={dark} />;
      case "visits":          return <VisitsPage dark={dark} />;
      case "services":        return <ServicesPage dark={dark} />;
      case "specializations": return <SpecializationsPage dark={dark} />;
      case "enquiries":       return <EnquiriesPage dark={dark} />;
      case "subscribers":     return <SubscribersPage dark={dark} />;
      case "front-cms":       return <FrontCMSPage dark={dark} />;
      case "roles":           return <RolesPage dark={dark} />;
      case "currencies":      return <CurrenciesPage dark={dark} />;
      case "settings":        return <SettingsPage dark={dark} />;
      default:                return <PlaceholderPage dark={dark} label={NAV_GROUPS.flatMap(g=>g.items).find(n=>n.id===page)?.label || page} />;
    }
  };

  return (
    <>
      <FontLoader />
      <style>{`
        @keyframes kpiIn { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #6366f140; border-radius: 2px; }
      `}</style>

      <div style={{ display:"flex", height:"100vh", background:bg, fontFamily:"'DM Sans',sans-serif", overflow:"hidden", transition:"background 0.2s" }}>

        {/* ── Sidebar ── */}
        <aside style={{
          width: collapsed ? 60 : 224,
          background: side,
          borderRight: dark ? "1px solid rgba(255,255,255,0.06)" : "1px solid #f1f5f9",
          display:"flex", flexDirection:"column",
          transition:"width 0.2s", overflow:"hidden", flexShrink:0,
        }}>
          {/* Logo */}
          <div style={{
            height:56, display:"flex", alignItems:"center",
            padding: collapsed ? "0 14px" : "0 18px",
            gap:10, borderBottom: dark?"1px solid rgba(255,255,255,0.06)":"1px solid #f1f5f9",
            flexShrink:0,
          }}>
            <div style={{
              width:32, height:32, borderRadius:10, flexShrink:0,
              background:"linear-gradient(135deg,#6366f1,#8b5cf6)",
              display:"flex",alignItems:"center",justifyContent:"center",
            }}>
              <span style={{color:"#fff",fontSize:13,fontWeight:800,fontFamily:"'Syne',sans-serif"}}>TC</span>
            </div>
            {!collapsed && <span style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:17,color:text,letterSpacing:"-0.02em"}}>TCARE</span>}
          </div>

          {/* Search in sidebar */}
          {!collapsed && (
            <div style={{padding:"10px 12px",borderBottom:dark?"1px solid rgba(255,255,255,0.04)":"1px solid #f9fafb"}}>
              <div style={{display:"flex",alignItems:"center",gap:6,background:dark?"#1f2937":"#f8fafc",borderRadius:8,padding:"6px 10px"}}>
                <span style={{color:"#9ca3af",flexShrink:0}}><Ic d={P.search} s={12} /></span>
                <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search…"
                  style={{background:"none",border:"none",outline:"none",fontSize:12,color:dark?"#e5e7eb":"#374151",width:"100%",fontFamily:"'DM Sans',sans-serif"}} />
              </div>
            </div>
          )}

          {/* Nav */}
          <nav style={{flex:1,overflowY:"auto",padding:"8px 0"}}>
            {NAV_GROUPS.map(group => {
              const filtered = group.items.filter(n => !search || n.label.toLowerCase().includes(search.toLowerCase()));
              if (!filtered.length) return null;
              return (
                <div key={group.label}>
                  {!collapsed && (
                    <div style={{fontSize:9,fontWeight:700,letterSpacing:"0.12em",color:"#9ca3af",padding:"10px 18px 4px",fontFamily:"'Syne',sans-serif"}}>{group.label}</div>
                  )}
                  {filtered.map(({ id, label, icon }) => (
                    <button key={id} onClick={() => setPage(id)}
                      title={collapsed ? label : ""}
                      style={{
                        width:"100%", display:"flex", alignItems:"center",
                        gap:10, padding: collapsed ? "10px 14px" : "9px 18px",
                        background: page===id ? (dark?"rgba(99,102,241,0.15)":"rgba(99,102,241,0.08)") : "none",
                        border:"none", cursor:"pointer",
                        color: page===id ? "#6366f1" : dark?"#9ca3af":"#6b7280",
                        fontFamily:"'DM Sans',sans-serif", fontSize:13,
                        fontWeight: page===id ? 600 : 400,
                        transition:"all 0.15s",
                        borderRight: page===id ? "2px solid #6366f1" : "2px solid transparent",
                        textAlign:"left",
                      }}
                      onMouseEnter={e => { if(page!==id) e.currentTarget.style.background = dark?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.03)"; }}
                      onMouseLeave={e => { if(page!==id) e.currentTarget.style.background="none"; }}>
                      <span style={{flexShrink:0}}><Ic d={P[icon]} s={15} /></span>
                      {!collapsed && <span style={{truncate:true}}>{label}</span>}
                    </button>
                  ))}
                </div>
              );
            })}
          </nav>

          {/* Footer */}
          <div style={{padding:"12px",borderTop:dark?"1px solid rgba(255,255,255,0.06)":"1px solid #f1f5f9",flexShrink:0}}>
            {!collapsed && <div style={{fontSize:10,color:"#9ca3af",textAlign:"center",fontFamily:"'DM Sans',sans-serif"}}>© 2025 Clinic Appt. Mgmt.</div>}
          </div>
        </aside>

        {/* ── Main ── */}
        <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
          {/* Topbar */}
          <header style={{
            height:56, background: dark?"#111827":"#fff",
            borderBottom: dark?"1px solid rgba(255,255,255,0.06)":"1px solid #f1f5f9",
            display:"flex",alignItems:"center",padding:"0 20px",gap:12,flexShrink:0,
          }}>
            <button onClick={() => setCollapsed(c=>!c)}
              style={{background:"none",border:"none",cursor:"pointer",color:dark?"#9ca3af":"#6b7280",padding:4,borderRadius:6,transition:"color 0.15s"}}
              onMouseEnter={e=>e.currentTarget.style.color="#6366f1"}
              onMouseLeave={e=>e.currentTarget.style.color=dark?"#9ca3af":"#6b7280"}>
              <Ic d={P.menu} s={18} />
            </button>

            {/* Breadcrumb */}
            <div style={{flex:1,display:"flex",alignItems:"center",gap:6}}>
              <span style={{fontSize:12,color:"#9ca3af",fontFamily:"'DM Sans',sans-serif"}}>Dashboard</span>
              {page !== "dashboard" && <>
                <Ic d={P.chevron} s={12} style={{color:"#d1d5db"}} />
                <span style={{fontSize:12,color:dark?"#e5e7eb":"#374151",fontWeight:500,fontFamily:"'DM Sans',sans-serif"}}>
                  {NAV_GROUPS.flatMap(g=>g.items).find(n=>n.id===page)?.label}
                </span>
              </>}
            </div>

            {/* Quick sub-nav for some pages */}
            {page === "staffs" && (
              <button onClick={()=>setPage("add-staff")}
                style={{fontSize:12,color:"#6366f1",background:"none",border:"1px solid #6366f130",borderRadius:8,padding:"5px 12px",cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>
                + Add Staff
              </button>
            )}
            {page === "doctors" && (
              <button onClick={()=>setPage("add-doctor")}
                style={{fontSize:12,color:"#6366f1",background:"none",border:"1px solid #6366f130",borderRadius:8,padding:"5px 12px",cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>
                + Add Doctor
              </button>
            )}

            {/* Right actions */}
            <button style={{background:"none",border:"none",cursor:"pointer",color:dark?"#9ca3af":"#6b7280",position:"relative",padding:4}}>
              <Ic d={P.bell} s={18} />
              <span style={{position:"absolute",top:0,right:0,width:8,height:8,background:"#ef4444",borderRadius:"50%",border:dark?"2px solid #111827":"2px solid #fff"}} />
            </button>

            <button onClick={() => setDark(d=>!d)}
              style={{background:dark?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.05)",border:"none",cursor:"pointer",color:dark?"#fbbf24":"#6b7280",padding:7,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center"}}>
              <Ic d={dark?P.sun:P.moon} s={15} />
            </button>

            <div style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer",padding:"4px 8px",borderRadius:10,background:dark?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.03)"}}>
              <div style={{width:30,height:30,borderRadius:"50%",background:"linear-gradient(135deg,#6366f1,#8b5cf6)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <span style={{color:"#fff",fontSize:11,fontWeight:700,fontFamily:"'Syne',sans-serif"}}>SA</span>
              </div>
              <div style={{display:"flex",flexDirection:"column"}}>
                <span style={{fontSize:12,fontWeight:600,color:text,fontFamily:"'Syne',sans-serif",lineHeight:1.2}}>Super Admin</span>
                <span style={{fontSize:10,color:"#9ca3af"}}>Administrator</span>
              </div>
            </div>
          </header>

          {/* Page content */}
          <main style={{flex:1,overflowY:"auto",padding:"24px"}}>
            {renderPage()}
          </main>
        </div>
      </div>
    </>
  );
}
