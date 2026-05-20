"use client";

export default function WalletPage() {
  const balance = 0;
  const earned = 0;
  const spent = 0;

  return (
    <div style={{ padding: "16px", width: "100%" }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 20, fontFamily: "var(--font-playfair)" }}>
        💰 Кошелёк
      </h1>

      {/* Balance Card */}
      <div className="glass-card gold-border" style={{ padding: 24, marginBottom: 16, textAlign: "center" }}>
        <p style={{ color: "var(--text-secondary)", fontSize: 14, marginBottom: 4 }}>Ваш баланс</p>
        <h2 className="gold-gradient" style={{ fontSize: 48, fontWeight: 800, fontFamily: "var(--font-playfair)" }}>
          {balance} ⭐
        </h2>
        <p style={{ color: "var(--text-muted)", fontSize: 13, marginTop: 8 }}>Telegram Stars</p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
        <div className="glass-card" style={{ padding: 16, textAlign: "center" }}>
          <p style={{ color: "var(--success)", fontSize: 22, fontWeight: 700 }}>+{earned}</p>
          <p style={{ color: "var(--text-secondary)", fontSize: 12 }}>Заработано</p>
        </div>
        <div className="glass-card" style={{ padding: 16, textAlign: "center" }}>
          <p style={{ color: "var(--danger)", fontSize: 22, fontWeight: 700 }}>-{spent}</p>
          <p style={{ color: "var(--text-secondary)", fontSize: 12 }}>Потрачено</p>
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <button className="btn-primary" style={{ width: "100%", padding: 16, fontSize: 16 }}>
          ⭐ Пополнить баланс
        </button>
        <button className="btn-secondary" style={{ width: "100%", padding: 14, fontSize: 15 }}>
          💸 Вывести средства
        </button>
      </div>

      {/* Commission info */}
      <div className="glass-card" style={{ padding: 14, marginTop: 16 }}>
        <p style={{ color: "var(--text-secondary)", fontSize: 12, lineHeight: 1.5 }}>
          💡 Комиссия платформы: <strong style={{ color: "var(--text-primary)" }}>50%</strong><br/>
          Минимальный вывод: <strong style={{ color: "var(--text-primary)" }}>500 ⭐</strong><br/>
          Вывод в TON / USDT автоматически
        </p>
      </div>

      {/* Transaction History */}
      <h2 style={{ fontSize: 18, fontWeight: 600, marginTop: 24, marginBottom: 12 }}>📜 История</h2>
      <div className="glass-card" style={{ padding: 20, textAlign: "center" }}>
        <p style={{ color: "var(--text-muted)", fontSize: 14 }}>Транзакций пока нет</p>
      </div>
    </div>
  );
}
