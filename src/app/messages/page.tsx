"use client";

export default function MessagesPage() {
  return (
    <div style={{ padding: "16px", width: "100%" }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 20, fontFamily: "var(--font-playfair)" }}>
        💬 Сообщения
      </h1>

      <div className="glass-card" style={{ padding: 40, textAlign: "center" }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>💬</div>
        <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Пока пусто</h3>
        <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.5 }}>
          Напишите кому-нибудь из ленты, приложив подарок в Stars ⭐
        </p>
      </div>
    </div>
  );
}
