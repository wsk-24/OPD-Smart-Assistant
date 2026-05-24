import { useState, useEffect } from "react";

const theme = {
  primary: "#1a7fc4",
  primaryLight: "#e8f4fd",
  primaryDark: "#0d5fa0",
  accent: "#f97316",
  accentLight: "#fff7ed",
  success: "#22c55e",
  successLight: "#f0fdf4",
  warning: "#f59e0b",
  danger: "#ef4444",
  bg: "#f5f8fc",
  card: "#ffffff",
  text: "#1e293b",
  textMid: "#475569",
  textLight: "#94a3b8",
  border: "#dde6f0"
};

const styles: { [key: string]: React.CSSProperties } = {
  app: {
    fontFamily: "'Sarabun', 'Noto Sans Thai', sans-serif",
    background: theme.bg,
    minHeight: "100vh",
    maxWidth: 420,
    margin: "0 auto",
    position: "relative",
    overflow: "hidden"
  },
  screen: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    animation: "fadeIn 0.4s ease"
  }
};

const screenStyle: React.CSSProperties = {
  ...styles.screen,
  background: "#fff",
  justifyContent: "center",
  padding: "32px 28px"
};

// ─── Animation CSS ───────────────────────────────────────────────────────────
const GlobalCSS = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Sarabun:wght@400;500;600;700;800&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #f5f8fc; }
    @keyframes fadeIn { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
    @keyframes slideUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
    @keyframes pulse { 0%,100% { transform:scale(1); } 50% { transform:scale(1.04); } }
    @keyframes spin { to { transform:rotate(360deg); } }
    @keyframes checkPop { 0% { transform:scale(0); } 70% { transform:scale(1.2); } 100% { transform:scale(1); } }
    @keyframes stepGlow { 0%,100% { box-shadow:0 0 0 0 rgba(26,127,196,0.3); } 50% { box-shadow:0 0 0 8px rgba(26,127,196,0); } }
    .btn-press:active { transform:scale(0.96); }
    .card-hover:hover { box-shadow:0 8px 24px rgba(26,127,196,0.13); transform:translateY(-2px); transition:all 0.2s; }
    input:focus { outline:none; }
  `}</style>
);

// ─── Icons (inline SVG) ──────────────────────────────────────────────────────
const Icon = ({ name, size = 24, color = "currentColor" }) => {
  const icons = {
    hospital: (
      <>
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="3"
          stroke={color}
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M12 7v10M7 12h10"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </>
    ),
    calendar: (
      <>
        <rect
          x="3"
          y="4"
          width="18"
          height="18"
          rx="2"
          stroke={color}
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M16 2v4M8 2v4M3 10h18"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </>
    ),
    clock: (
      <>
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke={color}
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M12 7v5l3 3"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </>
    ),
    building: (
      <>
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="2"
          stroke={color}
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M9 21V9h6v12M3 9l9-6 9 6"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
    map: (
      <>
        <path
          d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
          stroke={color}
          strokeWidth="2"
          fill="none"
        />
        <circle
          cx="12"
          cy="9"
          r="2.5"
          stroke={color}
          strokeWidth="2"
          fill="none"
        />
      </>
    ),
    check: (
      <path
        d="M5 12l5 5L20 7"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
    chevron: (
      <path
        d="M9 18l6-6-6-6"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
    chevronDown: (
      <path
        d="M6 9l6 6 6-6"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
    back: (
      <path
        d="M19 12H5M12 5l-7 7 7 7"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
    user: (
      <>
        <circle
          cx="12"
          cy="8"
          r="4"
          stroke={color}
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M4 20c0-4 3.58-7 8-7s8 3 8 7"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      </>
    ),
    bell: (
      <>
        <path
          d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      </>
    ),
    list: (
      <>
        <path
          d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </>
    ),
    steps: (
      <>
        <path
          d="M3 20h4v-4H3zM9 20h4v-8H9zM15 20h4v-14h-4z"
          stroke={color}
          strokeWidth="2"
          fill="none"
          strokeLinejoin="round"
        />
      </>
    ),
    logout: (
      <>
        <path
          d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </>
    ),
    doc: (
      <>
        <path
          d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"
          stroke={color}
          strokeWidth="2"
          fill="none"
        />
        <polyline
          points="14 2 14 8 20 8"
          stroke={color}
          strokeWidth="2"
          fill="none"
        />
        <line
          x1="16"
          y1="13"
          x2="8"
          y2="13"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="16"
          y1="17"
          x2="8"
          y2="17"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </>
    )
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {icons[name]}
    </svg>
  );
};

// ─── Header ──────────────────────────────────────────────────────────────────
interface HeaderProps {
  title: string;
  onBack?: () => void;
  action?: React.ReactNode;
}

const Header = ({ title, onBack, action }: HeaderProps) => (
  <div
    style={{
      background: "#fff",
      padding: "16px 20px",
      display: "flex",
      alignItems: "center",
      gap: 12,
      borderBottom: `1px solid ${theme.border}`,
      position: "sticky",
      top: 0,
      zIndex: 10
    }}
  >
    {onBack && (
      <button
        onClick={onBack}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: 4,
          color: theme.primary
        }}
      >
        <Icon name="back" size={26} color={theme.primary} />
      </button>
    )}

    <span
      style={{
        flex: 1,
        fontSize: 20,
        fontWeight: 700,
        color: theme.text
      }}
    >
      {title}
    </span>

    {action}
  </div>
);

// ─── Bottom Nav ──────────────────────────────────────────────────────────────
const BottomNav = ({ active, onNav }) => {
  const items = [
    { id: "dashboard", label: "หน้าหลัก", icon: "hospital" },
    { id: "appointment", label: "นัดหมาย", icon: "calendar" },
    { id: "checklist", label: "รายการ", icon: "list" },
    { id: "steps", label: "ขั้นตอน", icon: "steps" },
    { id: "map", label: "แผนที่", icon: "map" }
  ];
  return (
    <nav
      style={{
        position: "fixed",
        bottom: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: "100%",
        maxWidth: 420,
        background: "#fff",
        borderTop: `1px solid ${theme.border}`,
        display: "flex",
        zIndex: 100,
        boxShadow: "0 -2px 12px rgba(0,0,0,0.07)"
      }}
    >
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onNav(item.id)}
          className="btn-press"
          style={{
            flex: 1,
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "10px 4px 8px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4,
            color: active === item.id ? theme.primary : theme.textLight,
            transition: "color 0.2s"
          }}
        >
          <Icon
            name={item.icon}
            size={24}
            color={active === item.id ? theme.primary : theme.textLight}
          />
          <span
            style={{ fontSize: 11, fontWeight: active === item.id ? 700 : 500 }}
          >
            {item.label}
          </span>
          {active === item.id && (
            <span
              style={{
                position: "absolute",
                bottom: 0,
                width: 32,
                height: 3,
                background: theme.primary,
                borderRadius: 2
              }}
            />
          )}
        </button>
      ))}
    </nav>
  );
};

// ─── Screen: Login ───────────────────────────────────────────────────────────
const LoginScreen = ({ onLogin }) => {
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handle = () => {
    if (!id || !pw) {
      setError("กรุณากรอกข้อมูลให้ครบ");
      return;
    }
    setLoading(true);
    setError("");
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1200);
  };

  return (
    <div
      style={{
        ...styles.screen,
        background: "#fff",
        justifyContent: "center",
        padding: "32px 28px"
      }}
    >
      {/* Logo */}
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <div
          style={{
            width: 90,
            height: 90,
            borderRadius: 28,
            background: theme.primaryLight,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px",
            boxShadow: "0 4px 20px rgba(26,127,196,0.2)"
          }}
        >
          <Icon name="hospital" size={48} color={theme.primary} />
        </div>
        <div
          style={{
            fontSize: 28,
            fontWeight: 800,
            color: theme.primary,
            letterSpacing: -0.5
          }}
        >
          OPD Smart
        </div>
        <div style={{ fontSize: 16, color: theme.textMid, marginTop: 4 }}>
          ระบบนัดหมายอัจฉริยะ
        </div>
      </div>

      {/* Form */}
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div>
          <label
            style={{
              fontSize: 18,
              fontWeight: 600,
              color: theme.text,
              display: "block",
              marginBottom: 8
            }}
          >
            หมายเลขบัตรประชาชน
          </label>
          <input
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="X-XXXX-XXXXX-XX-X"
            style={{
              width: "100%",
              padding: "16px 18px",
              fontSize: 18,
              borderRadius: 16,
              border: `2px solid ${theme.border}`,
              background: theme.bg,
              color: theme.text,
              transition: "border 0.2s"
            }}
            onFocus={(e) => (e.target.style.borderColor = theme.primary)}
            onBlur={(e) => (e.target.style.borderColor = theme.border)}
          />
        </div>
        <div>
          <label
            style={{
              fontSize: 18,
              fontWeight: 600,
              color: theme.text,
              display: "block",
              marginBottom: 8
            }}
          >
            รหัสผ่าน
          </label>
          <input
            type="password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder="••••••"
            style={{
              width: "100%",
              padding: "16px 18px",
              fontSize: 18,
              borderRadius: 16,
              border: `2px solid ${theme.border}`,
              background: theme.bg,
              color: theme.text
            }}
            onFocus={(e) => (e.target.style.borderColor = theme.primary)}
            onBlur={(e) => (e.target.style.borderColor = theme.border)}
          />
        </div>

        {error && (
          <div
            style={{ color: theme.danger, fontSize: 16, textAlign: "center" }}
          >
            {error}
          </div>
        )}

        <button
          onClick={handle}
          disabled={loading}
          className="btn-press"
          style={{
            marginTop: 8,
            padding: "18px",
            borderRadius: 16,
            border: "none",
            background: loading ? theme.textLight : theme.primary,
            color: "#fff",
            fontSize: 20,
            fontWeight: 700,
            cursor: "pointer",
            transition: "background 0.2s"
          }}
        >
          {loading ? (
            <span
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10
              }}
            >
              <span
                style={{
                  width: 22,
                  height: 22,
                  border: "3px solid #fff",
                  borderTopColor: "transparent",
                  borderRadius: "50%",
                  display: "inline-block",
                  animation: "spin 0.8s linear infinite"
                }}
              />
              กำลังเข้าสู่ระบบ...
            </span>
          ) : (
            "เข้าสู่ระบบ"
          )}
        </button>

        <div
          style={{
            textAlign: "center",
            color: theme.textLight,
            fontSize: 15,
            marginTop: 4
          }}
        >
          ลืมรหัสผ่าน?{" "}
          <span style={{ color: theme.primary, fontWeight: 600 }}>
            ติดต่อเจ้าหน้าที่
          </span>
        </div>
      </div>
    </div>
  );
};

// ─── Screen: Dashboard ───────────────────────────────────────────────────────
const DashboardScreen = ({ onNav, onLogout }) => {
  const quickItems = [
    {
      id: "appointment",
      icon: "calendar",
      label: "รายละเอียดนัด",
      color: theme.primary,
      bg: theme.primaryLight
    },
    {
      id: "checklist",
      icon: "list",
      label: "รายการตรวจ",
      color: "#8b5cf6",
      bg: "#f5f3ff"
    },
    {
      id: "steps",
      icon: "steps",
      label: "ขั้นตอน",
      color: theme.accent,
      bg: theme.accentLight
    },
    { id: "map", icon: "map", label: "แผนที่", color: "#14b8a6", bg: "#f0fdfa" }
  ];

  return (
    <div style={{ ...styles.screen, paddingBottom: 80 }}>
      {/* Top Bar */}
      <div
        style={{
          background: theme.primary,
          padding: "24px 20px 28px",
          color: "#fff"
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start"
          }}
        >
          <div>
            <div style={{ fontSize: 15, opacity: 0.85 }}>สวัสดี</div>
            <div style={{ fontSize: 24, fontWeight: 800, marginTop: 2 }}>
              คุณสมศรี ใจดี
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button
              style={{
                background: "rgba(255,255,255,0.2)",
                border: "none",
                borderRadius: 50,
                width: 44,
                height: 44,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer"
              }}
            >
              <Icon name="bell" size={22} color="#fff" />
            </button>
            <button
              onClick={onLogout}
              style={{
                background: "rgba(255,255,255,0.2)",
                border: "none",
                borderRadius: 50,
                width: 44,
                height: 44,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer"
              }}
            >
              <Icon name="logout" size={22} color="#fff" />
            </button>
          </div>
        </div>
      </div>

      {/* Appointment Card */}
      <div style={{ padding: "0 16px", marginTop: -20 }}>
        <div
          style={{
            background: "#fff",
            borderRadius: 20,
            padding: "20px",
            boxShadow: "0 4px 20px rgba(26,127,196,0.15)",
            animation: "slideUp 0.4s ease"
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16
            }}
          >
            <span style={{ fontSize: 16, fontWeight: 700, color: theme.text }}>
              📋 วันนี้มีนัดโรงพยาบาล
            </span>
            <span
              style={{
                background: theme.primaryLight,
                color: theme.primary,
                borderRadius: 10,
                padding: "4px 12px",
                fontSize: 13,
                fontWeight: 700
              }}
            >
              วันนี้
            </span>
          </div>

          <div
            style={{
              fontSize: 20,
              fontWeight: 800,
              color: theme.primary,
              marginBottom: 16
            }}
          >
            🏥 Bangkok Hospital
          </div>

          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}
          >
            {[
              { icon: "doc", label: "แผนก", value: "Orthopedic" },
              { icon: "clock", label: "เวลา", value: "09:30 น." },
              { icon: "building", label: "ตึก", value: "Building A" },
              { icon: "map", label: "ชั้น", value: "ชั้น 3" }
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  background: theme.bg,
                  borderRadius: 12,
                  padding: "12px 14px"
                }}
              >
                <div
                  style={{
                    color: theme.textLight,
                    fontSize: 13,
                    marginBottom: 4
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{ color: theme.text, fontSize: 16, fontWeight: 700 }}
                >
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => onNav("appointment")}
            className="btn-press"
            style={{
              width: "100%",
              marginTop: 16,
              padding: "14px",
              borderRadius: 14,
              border: "none",
              background: theme.primary,
              color: "#fff",
              fontSize: 17,
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8
            }}
          >
            <Icon name="chevron" size={20} color="#fff" />
            ดูรายละเอียดนัด
          </button>
        </div>
      </div>

      {/* Quick Access */}
      <div style={{ padding: "24px 16px 8px" }}>
        <div
          style={{
            fontSize: 17,
            fontWeight: 700,
            color: theme.text,
            marginBottom: 14
          }}
        >
          เมนูด่วน
        </div>
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}
        >
          {quickItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNav(item.id)}
              className="btn-press card-hover"
              style={{
                background: "#fff",
                border: "none",
                borderRadius: 18,
                padding: "20px 16px",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 12,
                cursor: "pointer",
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                transition: "all 0.2s"
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  background: item.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                <Icon name={item.icon} size={26} color={item.color} />
              </div>
              <span
                style={{ fontSize: 16, fontWeight: 700, color: theme.text }}
              >
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── Screen: Appointment Detail ──────────────────────────────────────────────
const AppointmentScreen = ({ onBack }) => {
  const details = [
    {
      icon: "hospital",
      label: "โรงพยาบาล",
      value: "Bangkok Hospital",
      color: theme.primary
    },
    {
      icon: "doc",
      label: "แผนก",
      value: "Orthopedic (กระดูกและข้อ)",
      color: "#8b5cf6"
    },
    { icon: "clock", label: "เวลานัด", value: "09:30 น.", color: theme.accent },
    {
      icon: "building",
      label: "สถานที่",
      value: "Building A ชั้น 3",
      color: "#14b8a6"
    },
    {
      icon: "user",
      label: "แพทย์",
      value: "นพ.วิชัย สุขสมบูรณ์",
      color: "#f43f5e"
    },
    {
      icon: "doc",
      label: "หมายเลขนัด",
      value: "APT-20260524-001",
      color: theme.textMid
    }
  ];

  return (
    <div style={{ ...styles.screen, paddingBottom: 80 }}>
      <Header title="รายละเอียดนัดหมาย" onBack={onBack} />

      <div
        style={{
          padding: 16,
          display: "flex",
          flexDirection: "column",
          gap: 12
        }}
      >
        {/* Status */}
        <div
          style={{
            background: "linear-gradient(135deg, #1a7fc4, #0d5fa0)",
            borderRadius: 20,
            padding: 20,
            color: "#fff",
            animation: "slideUp 0.4s ease"
          }}
        >
          <div style={{ fontSize: 14, opacity: 0.85 }}>สถานะนัดหมาย</div>
          <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>
            ✅ ยืนยันนัดแล้ว
          </div>
          <div style={{ fontSize: 15, opacity: 0.9, marginTop: 8 }}>
            วันที่ 24 พฤษภาคม 2569
          </div>
        </div>

        {/* Detail Cards */}
        {details.map((d, i) => (
          <div
            key={d.label}
            style={{
              background: "#fff",
              borderRadius: 16,
              padding: "16px 18px",
              display: "flex",
              alignItems: "center",
              gap: 16,
              boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
              animation: `slideUp ${0.3 + i * 0.07}s ease`
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                background: `${d.color}18`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0
              }}
            >
              <Icon name={d.icon} size={24} color={d.color} />
            </div>
            <div>
              <div style={{ color: theme.textLight, fontSize: 14 }}>
                {d.label}
              </div>
              <div
                style={{
                  color: theme.text,
                  fontSize: 18,
                  fontWeight: 700,
                  marginTop: 2
                }}
              >
                {d.value}
              </div>
            </div>
          </div>
        ))}

        {/* Note */}
        <div
          style={{
            background: "#fffbeb",
            borderRadius: 16,
            padding: 16,
            border: "1px solid #fde68a"
          }}
        >
          <div
            style={{
              fontWeight: 700,
              color: "#92400e",
              fontSize: 15,
              marginBottom: 6
            }}
          >
            ⚠️ หมายเหตุ
          </div>
          <div style={{ color: "#78350f", fontSize: 15, lineHeight: 1.6 }}>
            กรุณางดอาหารและน้ำก่อนพบแพทย์อย่างน้อย 4 ชั่วโมง
            และนำบัตรประชาชนมาด้วย
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Screen: Checklist ───────────────────────────────────────────────────────
const ChecklistScreen = ({ onBack }) => {
  const [checks, setChecks] = useState({
    0: false,
    1: false,
    2: false,
    3: false,
    4: false,
    5: false
  });

  const items = [
    { label: "บัตรประชาชน", sub: "นำมาแสดงที่เคาน์เตอร์" },
    { label: "บัตรโรงพยาบาล", sub: "บัตรผู้ป่วยเก่า (ถ้ามี)" },
    { label: "สมุดยา", sub: "รายการยาที่ใช้อยู่ประจำ" },
    { label: "ฟิล์มเอกซเรย์", sub: "ผลตรวจเก่าที่เกี่ยวข้อง" },
    { label: "งดอาหาร 4 ชั่วโมง", sub: "ก่อนพบแพทย์" },
    { label: "จัดเสื้อผ้าสะดวก", sub: "เผื่อตรวจร่างกาย" }
  ];

  const toggle = (i) => setChecks((prev) => ({ ...prev, [i]: !prev[i] }));
  const done = Object.values(checks).filter(Boolean).length;

  return (
    <div style={{ ...styles.screen, paddingBottom: 80 }}>
      <Header title="รายการเตรียมตัว" onBack={onBack} />
      <div style={{ padding: 16 }}>
        {/* Progress */}
        <div
          style={{
            background: "#fff",
            borderRadius: 16,
            padding: 20,
            marginBottom: 16,
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 10
            }}
          >
            <span style={{ fontSize: 16, fontWeight: 700, color: theme.text }}>
              ความคืบหน้า
            </span>
            <span
              style={{ fontSize: 16, fontWeight: 800, color: theme.primary }}
            >
              {done}/{items.length}
            </span>
          </div>
          <div
            style={{
              background: theme.border,
              borderRadius: 99,
              height: 12,
              overflow: "hidden"
            }}
          >
            <div
              style={{
                height: "100%",
                borderRadius: 99,
                transition: "width 0.5s ease",
                background: `linear-gradient(to right, ${theme.primary}, ${theme.success})`,
                width: `${(done / items.length) * 100}%`
              }}
            />
          </div>
          {done === items.length && (
            <div
              style={{
                textAlign: "center",
                color: theme.success,
                fontWeight: 700,
                fontSize: 16,
                marginTop: 10
              }}
            >
              🎉 เตรียมตัวครบแล้ว พร้อมไปโรงพยาบาล!
            </div>
          )}
        </div>

        {/* Items */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {items.map((item, i) => (
            <button
              key={i}
              onClick={() => toggle(i)}
              className="btn-press"
              style={{
                background: checks[i] ? theme.successLight : "#fff",
                border: `2px solid ${checks[i] ? theme.success : theme.border}`,
                borderRadius: 16,
                padding: "16px 18px",
                display: "flex",
                alignItems: "center",
                gap: 16,
                cursor: "pointer",
                transition: "all 0.25s",
                animation: `slideUp ${0.3 + i * 0.06}s ease`
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: checks[i] ? theme.success : theme.border,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transition: "all 0.25s",
                  animation: checks[i] ? "checkPop 0.3s ease" : "none"
                }}
              >
                {checks[i] && <Icon name="check" size={20} color="#fff" />}
              </div>
              <div style={{ textAlign: "left" }}>
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: checks[i] ? "#166534" : theme.text,
                    textDecoration: checks[i] ? "line-through" : "none"
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{
                    fontSize: 14,
                    color: checks[i] ? "#4ade80" : theme.textLight,
                    marginTop: 2
                  }}
                >
                  {item.sub}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── Screen: Step Flow ───────────────────────────────────────────────────────
const StepsScreen = ({ onBack }) => {
  const [active, setActive] = useState(0);
  const steps = [
    {
      icon: "🏥",
      title: "ลงทะเบียน",
      desc: "แสดงบัตรประชาชนที่เคาน์เตอร์ OPD ชั้น 1",
      done: true
    },
    {
      icon: "💊",
      title: "วัดสัญญาณชีพ",
      desc: "วัดความดัน น้ำหนัก อุณหภูมิ ที่จุดคัดกรอง",
      done: false
    },
    {
      icon: "🪑",
      title: "รอพบแพทย์",
      desc: "นั่งรอที่แผนก Orthopedic Building A ชั้น 3",
      done: false
    },
    {
      icon: "👨‍⚕️",
      title: "พบแพทย์",
      desc: "เข้าห้องตรวจตามลำดับคิว",
      done: false
    },
    {
      icon: "💉",
      title: "รับยา/ตรวจเพิ่มเติม",
      desc: "รับยาที่ห้องจ่ายยา หรือทำการตรวจเพิ่มเติม",
      done: false
    },
    {
      icon: "🧾",
      title: "ชำระเงิน",
      desc: "ชำระค่าบริการที่เคาน์เตอร์การเงิน",
      done: false
    }
  ];

  return (
    <div style={{ ...styles.screen, paddingBottom: 80 }}>
      <Header title="ขั้นตอนการใช้บริการ" onBack={onBack} />
      <div style={{ padding: 16 }}>
        <div
          style={{
            background: theme.primaryLight,
            borderRadius: 14,
            padding: "12px 16px",
            marginBottom: 20,
            fontSize: 15,
            color: theme.primaryDark,
            fontWeight: 600
          }}
        >
          📍 ขณะนี้คุณอยู่ที่ขั้นตอนที่ {active + 1}
        </div>

        <div style={{ position: "relative" }}>
          {/* Connector line */}
          <div
            style={{
              position: "absolute",
              left: 27,
              top: 48,
              bottom: 40,
              width: 3,
              background: `linear-gradient(to bottom, ${theme.primary}, ${theme.border})`,
              borderRadius: 99
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {steps.map((step, i) => {
              const isActive = i === active;
              const isDone = i < active;
              return (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className="btn-press"
                  style={{
                    display: "flex",
                    gap: 16,
                    padding: "12px 0",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left"
                  }}
                >
                  {/* Circle */}
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 18,
                      flexShrink: 0,
                      background: isDone
                        ? theme.success
                        : isActive
                        ? theme.primary
                        : "#fff",
                      border: isActive
                        ? `3px solid ${theme.primary}`
                        : isDone
                        ? "none"
                        : `2px solid ${theme.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: isDone ? 0 : 24,
                      zIndex: 1,
                      position: "relative",
                      boxShadow: isActive
                        ? `0 0 0 6px ${theme.primaryLight}`
                        : "none",
                      transition: "all 0.3s",
                      animation: isActive ? "stepGlow 2s ease infinite" : "none"
                    }}
                  >
                    {isDone ? (
                      <Icon name="check" size={24} color="#fff" />
                    ) : (
                      step.icon
                    )}
                  </div>
                  {/* Content */}
                  <div
                    style={{
                      flex: 1,
                      background: isActive ? theme.primaryLight : "#fff",
                      borderRadius: 16,
                      padding: "14px 16px",
                      marginBottom: 8,
                      border: isActive
                        ? `2px solid ${theme.primary}`
                        : `1px solid ${theme.border}`,
                      transition: "all 0.25s"
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center"
                      }}
                    >
                      <span
                        style={{
                          fontSize: 17,
                          fontWeight: 700,
                          color: isDone
                            ? theme.success
                            : isActive
                            ? theme.primary
                            : theme.text
                        }}
                      >
                        {step.title}
                      </span>
                      <span style={{ fontSize: 12, color: theme.textLight }}>
                        ขั้น {i + 1}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        color: theme.textMid,
                        marginTop: 4,
                        lineHeight: 1.5
                      }}
                    >
                      {step.desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
          {active > 0 && (
            <button
              onClick={() => setActive((p) => p - 1)}
              className="btn-press"
              style={{
                flex: 1,
                padding: "15px",
                borderRadius: 14,
                border: `2px solid ${theme.primary}`,
                background: "#fff",
                color: theme.primary,
                fontSize: 17,
                fontWeight: 700,
                cursor: "pointer"
              }}
            >
              ← ย้อนกลับ
            </button>
          )}
          {active < steps.length - 1 && (
            <button
              onClick={() => setActive((p) => p + 1)}
              className="btn-press"
              style={{
                flex: 1,
                padding: "15px",
                borderRadius: 14,
                border: "none",
                background: theme.primary,
                color: "#fff",
                fontSize: 17,
                fontWeight: 700,
                cursor: "pointer"
              }}
            >
              ถัดไป →
            </button>
          )}
          {active === steps.length - 1 && (
            <button
              className="btn-press"
              style={{
                flex: 1,
                padding: "15px",
                borderRadius: 14,
                border: "none",
                background: theme.success,
                color: "#fff",
                fontSize: 17,
                fontWeight: 700,
                cursor: "pointer"
              }}
            >
              ✅ เสร็จสิ้น
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── Screen: Hospital Map ─────────────────────────────────────────────────────
const MapScreen = ({ onBack }) => {
  const [floor, setFloor] = useState(3);

  const floors = {
    1: [
      {
        x: 10,
        y: 10,
        w: 35,
        h: 30,
        label: "OPD\nลงทะเบียน",
        color: "#3b82f6",
        target: false
      },
      {
        x: 55,
        y: 10,
        w: 35,
        h: 30,
        label: "ฉุกเฉิน",
        color: "#ef4444",
        target: false
      },
      {
        x: 10,
        y: 50,
        w: 80,
        h: 20,
        label: "ห้องจ่ายยา",
        color: "#8b5cf6",
        target: false
      },
      {
        x: 10,
        y: 75,
        w: 35,
        h: 18,
        label: "การเงิน",
        color: "#f59e0b",
        target: false
      },
      {
        x: 55,
        y: 75,
        w: 35,
        h: 18,
        label: "ร้านอาหาร",
        color: "#10b981",
        target: false
      }
    ],
    3: [
      {
        x: 10,
        y: 10,
        w: 50,
        h: 35,
        label: "Orthopedic\n(จุดหมาย)",
        color: theme.primary,
        target: true
      },
      {
        x: 65,
        y: 10,
        w: 30,
        h: 35,
        label: "ห้องตรวจ",
        color: "#64748b",
        target: false
      },
      {
        x: 10,
        y: 50,
        w: 35,
        h: 25,
        label: "ห้องเอกซเรย์",
        color: "#8b5cf6",
        target: false
      },
      {
        x: 50,
        y: 50,
        w: 45,
        h: 25,
        label: "นั่งพักรอ",
        color: "#10b981",
        target: false
      }
    ]
  };

  return (
    <div style={{ ...styles.screen, paddingBottom: 80 }}>
      <Header title="แผนที่โรงพยาบาล" onBack={onBack} />
      <div style={{ padding: 16 }}>
        {/* Alert */}
        <div
          style={{
            background: "linear-gradient(135deg, #1a7fc4, #0d5fa0)",
            color: "#fff",
            borderRadius: 16,
            padding: "14px 18px",
            marginBottom: 16,
            display: "flex",
            alignItems: "center",
            gap: 12
          }}
        >
          <div style={{ fontSize: 28 }}>📍</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>จุดหมายของคุณ</div>
            <div style={{ opacity: 0.9, fontSize: 15 }}>
              Orthopedic — Building A ชั้น 3
            </div>
          </div>
        </div>

        {/* Floor Selector */}
        <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
          {[1, 2, 3, 4].map((f) => (
            <button
              key={f}
              onClick={() => setFloor(f)}
              className="btn-press"
              style={{
                flex: 1,
                padding: "12px 0",
                borderRadius: 12,
                border: "none",
                background: floor === f ? theme.primary : "#fff",
                color: floor === f ? "#fff" : theme.textMid,
                fontWeight: 700,
                fontSize: 16,
                cursor: "pointer",
                boxShadow: "0 2px 6px rgba(0,0,0,0.06)"
              }}
            >
              ชั้น {f}
            </button>
          ))}
        </div>

        {/* Map */}
        <div
          style={{
            background: "#fff",
            borderRadius: 20,
            padding: 16,
            boxShadow: "0 2px 12px rgba(0,0,0,0.07)"
          }}
        >
          <div
            style={{
              fontSize: 15,
              fontWeight: 700,
              color: theme.text,
              marginBottom: 12
            }}
          >
            Building A — ชั้น {floor}
          </div>
          <div
            style={{
              position: "relative",
              background: "#f1f5f9",
              borderRadius: 14,
              padding: 12,
              height: 260,
              overflow: "hidden"
            }}
          >
            {/* Elevator */}
            <div
              style={{
                position: "absolute",
                right: 12,
                top: "50%",
                transform: "translateY(-50%)",
                width: 30,
                height: 60,
                background: "#cbd5e1",
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18
              }}
            >
              🛗
            </div>

            {(floors[floor] || floors[1]).map((room, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: `${room.x}%`,
                  top: `${room.y}%`,
                  width: `${room.w}%`,
                  height: `${room.h}%`,
                  background: room.target ? room.color : `${room.color}22`,
                  border: `2px solid ${room.color}`,
                  borderRadius: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  animation: room.target ? "pulse 2s ease infinite" : "none"
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: room.target ? "#fff" : room.color,
                    lineHeight: 1.4,
                    whiteSpace: "pre-line"
                  }}
                >
                  {room.label}
                </span>
                {room.target && (
                  <span
                    style={{
                      position: "absolute",
                      top: -8,
                      right: -8,
                      fontSize: 20
                    }}
                  >
                    📍
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div
            style={{
              display: "flex",
              gap: 16,
              marginTop: 12,
              justifyContent: "center"
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 13,
                color: theme.textMid
              }}
            >
              <div
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 4,
                  background: theme.primary
                }}
              />
              จุดหมายของคุณ
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 13,
                color: theme.textMid
              }}
            >
              <div
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 4,
                  background: "#94a3b830",
                  border: "2px solid #94a3b8"
                }}
              />
              พื้นที่อื่น
            </div>
          </div>
        </div>

        {/* Directions */}
        <div
          style={{
            background: "#fff",
            borderRadius: 16,
            padding: 16,
            marginTop: 14,
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
          }}
        >
          <div
            style={{
              fontWeight: 700,
              fontSize: 16,
              color: theme.text,
              marginBottom: 12
            }}
          >
            🗺️ เส้นทางแนะนำ
          </div>
          {[
            "เข้าทางประตูหลัก Building A",
            "ลงทะเบียนที่เคาน์เตอร์ OPD ชั้น 1",
            "ขึ้นลิฟต์ไปชั้น 3",
            "เลี้ยวซ้ายออกจากลิฟต์",
            "เดินตรงไป แผนก Orthopedic อยู่ด้านซ้ายมือ"
          ].map((dir, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                gap: 12,
                alignItems: "flex-start",
                marginBottom: 10
              }}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 99,
                  background: theme.primaryLight,
                  color: theme.primary,
                  fontWeight: 800,
                  fontSize: 14,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0
                }}
              >
                {i + 1}
              </div>
              <div style={{ fontSize: 15, color: theme.text, paddingTop: 4 }}>
                {dir}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── App Root ─────────────────────────────────────────────────────────────────
export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [screen, setScreen] = useState("dashboard");

  const renderScreen = () => {
    if (!loggedIn) return <LoginScreen onLogin={() => setLoggedIn(true)} />;
    switch (screen) {
      case "dashboard":
        return (
          <DashboardScreen
            onNav={setScreen}
            onLogout={() => setLoggedIn(false)}
          />
        );
      case "appointment":
        return <AppointmentScreen onBack={() => setScreen("dashboard")} />;
      case "checklist":
        return <ChecklistScreen onBack={() => setScreen("dashboard")} />;
      case "steps":
        return <StepsScreen onBack={() => setScreen("dashboard")} />;
      case "map":
        return <MapScreen onBack={() => setScreen("dashboard")} />;
      default:
        return null;
    }
  };

  return (
    <div style={styles.app}>
      <GlobalCSS />
      {renderScreen()}
      {loggedIn && <BottomNav active={screen} onNav={setScreen} />}
    </div>
  );
}
