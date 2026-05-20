"use client";

const MOCK_TOP = [
  { rank: 1, name: "Дмитрий", spent: 15200, badge: "🥇", tier: "VIP" },
  { rank: 2, name: "Александр", spent: 8900, badge: "🥈", tier: "VIP" },
  { rank: 3, name: "Максим", spent: 6100, badge: "🥉", tier: "PRO" },
  { rank: 4, name: "Иван", spent: 3400, badge: "4", tier: "PRO" },
  { rank: 5, name: "Артём", spent: 2800, badge: "5", tier: "FREE" },
  { rank: 6, name: "Кирилл", spent: 1900, badge: "6", tier: "FREE" },
  { rank: 7, name: "Андрей", spent: 1200, badge: "7", tier: "FREE" },
];

export default function TopPage() {
  return (
    <div style={{ padding: "16px", width: "100%" }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4, fontFamily: "var(--font-playfair)" }}>
        🏆 Топ-Киты
      </h1>
      <p style={{ color: "var(--text-secondary)", fontSize: 13, marginBottom: 20 }}>
        Рейтинг за неделю по потраченным Stars
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {MOCK_TOP.map((user, idx) => (
          <div
            key={user.rank}
            className={`glass-card fade-in-up ${user.rank <= 3 ? "gold-border" : ""}`}
            style={{
              padding: "14px 16px",
              display: "flex",
              alignItems: "center",
              gap: 14,
              animationDelay: `${idx * 0.06}s`,
            }}
          >
            {/* Rank */}
            <div style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              background: user.rank <= 3
                ? "linear-gradient(135deg, var(--accent-gold), var(--accent-gold-light))"
                : "var(--bg-secondary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: user.rank <= 3 ? 20 : 16,
              fontWeight: 700,
              color: user.rank <= 3 ? "#000" : "var(--text-secondary)",
              flexShrink: 0,
            }}>
              {user.badge}
            </div>

            {/* Info */}
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontWeight: 600, fontSize: 15 }}>{user.name}</span>
                {user.tier === "VIP" && (
                  <span style={{ fontSize: 10, background: "linear-gradient(135deg, #D4AF37, #F0D060)", color: "#000", padding: "2px 6px", borderRadius: 10, fontWeight: 700 }}>
                    💎 VIP
                  </span>
                )}
                {user.tier === "PRO" && (
                  <span style={{ fontSize: 10, background: "var(--accent-purple)", color: "#fff", padding: "2px 6px", borderRadius: 10, fontWeight: 600 }}>
                    ⚡ PRO
                  </span>
                )}
              </div>
              <p style={{ color: "var(--text-muted)", fontSize: 12 }}>Потрачено за неделю</p>
            </div>

            {/* Stars */}
            <div style={{ textAlign: "right" }}>
              <span className={user.rank <= 3 ? "gold-gradient" : ""} style={{
                fontSize: 16,
                fontWeight: 700,
                ...(user.rank > 3 ? { color: "var(--text-primary)" } : {}),
              }}>
                {user.spent.toLocaleString()} ⭐
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Your position */}
      <div className="glass-card" style={{ padding: 16, marginTop: 20, textAlign: "center" }}>
        <p style={{ color: "var(--text-secondary)", fontSize: 13 }}>
          Ваша позиция: <strong style={{ color: "var(--text-primary)" }}>—</strong>
        </p>
        <p style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 4 }}>
          Потратьте Stars чтобы попасть в рейтинг
        </p>
      </div>
    </div>
  );
}
