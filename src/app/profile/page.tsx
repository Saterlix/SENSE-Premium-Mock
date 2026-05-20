"use client";

import { motion } from "framer-motion";
import { useTelegram } from "@/components/TelegramProvider";

export default function ProfilePage() {
  const { user, haptic } = useTelegram();

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ padding: "16px", width: "100%" }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 20, fontFamily: "var(--font-playfair)" }}>
        👤 Профиль
      </h1>

      {/* Avatar + Info */}
      <div className="glass-card" style={{ padding: 24, textAlign: "center", marginBottom: 16 }}>
        <div style={{
          width: 100, height: 100, borderRadius: "50%",
          background: "linear-gradient(135deg, var(--accent-primary), var(--accent-purple))",
          margin: "0 auto 16px", display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 40, boxShadow: "0 8px 25px rgba(225, 29, 72, 0.4)"
        }}>
          {user?.first_name?.[0] || "?"}
        </div>
        <h2 style={{ fontSize: 24, fontWeight: 800 }}>
          {user?.first_name || "Пользователь"} {user?.last_name || ""}
        </h2>
        {user?.username && (
          <p style={{ color: "var(--text-secondary)", fontSize: 14, marginTop: 4 }}>@{user.username}</p>
        )}
        <div style={{
          display: "inline-flex", marginTop: 12, padding: "6px 16px", borderRadius: 20,
          background: "var(--bg-card)", fontSize: 13, color: "var(--text-secondary)",
          border: "1px solid var(--border-glass)"
        }}>
          🆓 FREE TIER
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
        <div className="glass-card" style={{ padding: 16, textAlign: "center" }}>
          <p style={{ fontSize: 22, fontWeight: 800 }}>0</p>
          <p style={{ color: "var(--text-muted)", fontSize: 11, marginTop: 4 }}>Фото</p>
        </div>
        <div className="glass-card" style={{ padding: 16, textAlign: "center" }}>
          <p style={{ fontSize: 22, fontWeight: 800 }}>0</p>
          <p style={{ color: "var(--text-muted)", fontSize: 11, marginTop: 4 }}>Матчи</p>
        </div>
        <div className="glass-card" style={{ padding: 16, textAlign: "center" }}>
          <p style={{ fontSize: 22, fontWeight: 800, color: "var(--accent-primary-light)" }}>0 💝</p>
          <p style={{ color: "var(--text-muted)", fontSize: 11, marginTop: 4 }}>Заработано</p>
        </div>
      </div>

      {/* Settings */}
      <div className="glass-card" style={{ overflow: "hidden" }}>
        {[
          { icon: "📸", label: "Мои фото", desc: "Управление альбомом" },
          { icon: "🔒", label: "Приватный альбом", desc: "Платный контент" },
          { icon: "💬", label: "Цена сообщения", desc: "0 💝" },
          { icon: "⚡", label: "Буст профиля", desc: "Не активен" },
          { icon: "👑", label: "PRO подписка", desc: "300 💝/мес" },
          { icon: "👻", label: "Режим невидимки", desc: "Только для PRO" },
        ].map((item, i) => (
          <motion.div onClick={() => haptic?.impactOccurred('light')} whileHover={{ backgroundColor: "rgba(255,255,255,0.03)" }} whileTap={{ scale: 0.98 }} key={i} style={{
            padding: "16px 20px", display: "flex", alignItems: "center", gap: 16,
            borderBottom: i < 5 ? "1px solid var(--border-glass)" : "none",
            cursor: "pointer"
          }}>
            <span style={{ fontSize: 24 }}>{item.icon}</span>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 16, fontWeight: 600 }}>{item.label}</p>
              <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 2 }}>{item.desc}</p>
            </div>
            <span style={{ color: "var(--text-muted)", fontSize: 20 }}>›</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
