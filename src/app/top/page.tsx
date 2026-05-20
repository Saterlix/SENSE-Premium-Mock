"use client";

import { motion } from "framer-motion";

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
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ padding: "16px", width: "100%" }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4, fontFamily: "var(--font-playfair)" }}>
        🏆 Топ-Киты
      </h1>
      <p style={{ color: "var(--text-secondary)", fontSize: 13, marginBottom: 20 }}>
        Рейтинг за неделю по потраченным Lifecoins
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {MOCK_TOP.map((user, idx) => (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            key={user.rank}
            className={`glass-card ${user.rank <= 3 ? "vip-border" : ""}`}
            style={{ padding: "16px", display: "flex", alignItems: "center", gap: 16 }}
          >
            {/* Rank */}
            <div style={{
              width: 44, height: 44, borderRadius: "50%",
              background: user.rank <= 3 ? "linear-gradient(135deg, var(--accent-gold), var(--accent-gold-light))" : "var(--bg-secondary)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: user.rank <= 3 ? 22 : 16, fontWeight: 800,
              color: user.rank <= 3 ? "#000" : "var(--text-secondary)", flexShrink: 0,
            }}>
              {user.badge}
            </div>

            {/* Info */}
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontWeight: 700, fontSize: 16 }}>{user.name}</span>
                {user.tier === "VIP" && (
                  <span style={{ fontSize: 10, background: "linear-gradient(135deg, #FDBA74, #FFEDD5)", color: "#000", padding: "3px 8px", borderRadius: 10, fontWeight: 800 }}>
                    💎 VIP
                  </span>
                )}
                {user.tier === "PRO" && (
                  <span style={{ fontSize: 10, background: "var(--accent-purple)", color: "#fff", padding: "3px 8px", borderRadius: 10, fontWeight: 700 }}>
                    ⚡ PRO
                  </span>
                )}
              </div>
              <p style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 2 }}>Потрачено за неделю</p>
            </div>

            {/* Lifecoins */}
            <div style={{ textAlign: "right" }}>
              <span className={user.rank <= 3 ? "love-gradient" : ""} style={{
                fontSize: 18, fontWeight: 800,
                ...(user.rank > 3 ? { color: "var(--text-primary)" } : {}),
              }}>
                {user.spent.toLocaleString()} 💝
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Your position */}
      <motion.div whileHover={{ scale: 1.02 }} className="glass-card" style={{ padding: 18, marginTop: 24, textAlign: "center", border: "1px dashed var(--border-glass)" }}>
        <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>
          Ваша позиция: <strong style={{ color: "var(--text-primary)" }}>—</strong>
        </p>
        <p style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 6 }}>
          Потратьте Lifecoins (💝), чтобы попасть в рейтинг
        </p>
      </motion.div>
    </motion.div>
  );
}
