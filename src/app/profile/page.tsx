"use client";

import { useTelegram } from "@/components/TelegramProvider";

export default function ProfilePage() {
  const { user } = useTelegram();

  return (
    <div style={{ padding: "16px", width: "100%" }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 20, fontFamily: "var(--font-playfair)" }}>
        👤 Профиль
      </h1>

      {/* Avatar + Info */}
      <div className="glass-card" style={{ padding: 24, textAlign: "center", marginBottom: 16 }}>
        <div style={{
          width: 96,
          height: 96,
          borderRadius: "50%",
          background: "linear-gradient(135deg, var(--accent-gold), var(--accent-purple))",
          margin: "0 auto 14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 40,
        }}>
          {user?.first_name?.[0] || "?"}
        </div>
        <h2 style={{ fontSize: 22, fontWeight: 700 }}>
          {user?.first_name || "Пользователь"} {user?.last_name || ""}
        </h2>
        {user?.username && (
          <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>@{user.username}</p>
        )}
        <div style={{
          display: "inline-flex",
          marginTop: 8,
          padding: "4px 14px",
          borderRadius: 20,
          background: "var(--bg-secondary)",
          fontSize: 13,
          color: "var(--text-secondary)",
        }}>
          🆓 FREE
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 16 }}>
        <div className="glass-card" style={{ padding: 14, textAlign: "center" }}>
          <p style={{ fontSize: 20, fontWeight: 700 }}>0</p>
          <p style={{ color: "var(--text-muted)", fontSize: 11 }}>Фото</p>
        </div>
        <div className="glass-card" style={{ padding: 14, textAlign: "center" }}>
          <p style={{ fontSize: 20, fontWeight: 700 }}>0</p>
          <p style={{ color: "var(--text-muted)", fontSize: 11 }}>Подписчики</p>
        </div>
        <div className="glass-card" style={{ padding: 14, textAlign: "center" }}>
          <p style={{ fontSize: 20, fontWeight: 700 }}>0 ⭐</p>
          <p style={{ color: "var(--text-muted)", fontSize: 11 }}>Заработано</p>
        </div>
      </div>

      {/* Settings */}
      <div className="glass-card" style={{ overflow: "hidden" }}>
        {[
          { icon: "📸", label: "Мои фото", desc: "Управление альбомом" },
          { icon: "🔒", label: "Приватный альбом", desc: "Платный контент" },
          { icon: "💬", label: "Цена Direct-сообщения", desc: "0 ⭐" },
          { icon: "⚡", label: "Буст профиля", desc: "Не активен" },
          { icon: "👑", label: "PRO подписка", desc: "300 ⭐/мес" },
          { icon: "👻", label: "Режим невидимки", desc: "Только для PRO" },
        ].map((item, i) => (
          <div key={i} style={{
            padding: "14px 16px",
            display: "flex",
            alignItems: "center",
            gap: 12,
            borderBottom: i < 5 ? "1px solid var(--border-glass)" : "none",
            cursor: "pointer",
            transition: "background 0.15s",
          }}>
            <span style={{ fontSize: 22 }}>{item.icon}</span>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 15, fontWeight: 500 }}>{item.label}</p>
              <p style={{ fontSize: 12, color: "var(--text-muted)" }}>{item.desc}</p>
            </div>
            <span style={{ color: "var(--text-muted)", fontSize: 18 }}>›</span>
          </div>
        ))}
      </div>
    </div>
  );
}
