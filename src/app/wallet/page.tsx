"use client";

import { motion } from "framer-motion";
import { useTelegram } from "@/components/TelegramProvider";

export default function WalletPage() {
  const { haptic } = useTelegram();
  const balance = 0;
  const earned = 0;
  const spent = 0;

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ padding: "16px", width: "100%" }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 20, fontFamily: "var(--font-playfair)" }}>
        💎 Кошелёк
      </h1>

      {/* Balance Card */}
      <div className="glass-card" style={{ padding: 28, marginBottom: 16, textAlign: "center", border: "1px solid var(--accent-primary)" }}>
        <p style={{ color: "var(--text-secondary)", fontSize: 14, marginBottom: 8 }}>Ваш баланс (Lifecoin)</p>
        <h2 className="love-gradient" style={{ fontSize: 56, fontWeight: 800, fontFamily: "var(--font-playfair)" }}>
          {balance} 💝
        </h2>
        <p style={{ color: "var(--text-muted)", fontSize: 13, marginTop: 12 }}>1 💝 = 1 Telegram Star</p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
        <div className="glass-card" style={{ padding: 16, textAlign: "center" }}>
          <p style={{ color: "var(--success)", fontSize: 24, fontWeight: 800 }}>+{earned}</p>
          <p style={{ color: "var(--text-secondary)", fontSize: 12, marginTop: 4 }}>Заработано</p>
        </div>
        <div className="glass-card" style={{ padding: 16, textAlign: "center" }}>
          <p style={{ color: "var(--danger)", fontSize: 24, fontWeight: 800 }}>-{spent}</p>
          <p style={{ color: "var(--text-secondary)", fontSize: 12, marginTop: 4 }}>Потрачено</p>
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <button className="btn-primary" style={{ width: "100%", padding: 18, fontSize: 16 }} onClick={() => haptic?.impactOccurred('medium')}>
          💝 Купить Lifecoins
        </button>
        <button className="btn-secondary" style={{ width: "100%", padding: 16, fontSize: 15 }} onClick={() => haptic?.impactOccurred('medium')}>
          💸 Вывести средства
        </button>
      </div>

      {/* Commission info */}
      <div className="glass-card" style={{ padding: 16, marginTop: 24, background: "rgba(255,255,255,0.02)" }}>
        <p style={{ color: "var(--text-secondary)", fontSize: 13, lineHeight: 1.6 }}>
          💡 Комиссия платформы: <strong style={{ color: "var(--text-primary)" }}>50%</strong><br/>
          Минимальный вывод: <strong style={{ color: "var(--text-primary)" }}>500 💝</strong><br/>
          Вывод в TON / USDT автоматически
        </p>
      </div>
    </motion.div>
  );
}
