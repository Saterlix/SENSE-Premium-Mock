"use client";

import { motion } from "framer-motion";

export default function MessagesPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ padding: "16px", width: "100%" }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 20, fontFamily: "var(--font-playfair)" }}>
        💬 Чаты
      </h1>

      <div className="glass-card" style={{ padding: 40, textAlign: "center" }}>
        <motion.div 
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          style={{ fontSize: 56, marginBottom: 16 }}
        >
          💌
        </motion.div>
        <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Пока пусто</h3>
        <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.6 }}>
          Перейдите в ленту и поставьте кому-нибудь 💝, чтобы начать общение.
        </p>
        
        <button className="btn-primary" style={{ marginTop: 24, padding: "12px 24px", fontSize: 14 }}>
          В Ленту
        </button>
      </div>
    </motion.div>
  );
}
