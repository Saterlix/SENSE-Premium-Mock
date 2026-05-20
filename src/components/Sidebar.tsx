"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const tabs = [
  { href: "/", icon: "💝", label: "Лента" },
  { href: "/messages", icon: "💬", label: "Чаты" },
  { href: "/wallet", icon: "💎", label: "Кошелёк" },
  { href: "/top", icon: "👑", label: "Топ" },
  { href: "/profile", icon: "👤", label: "Профиль" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="desktop-sidebar">
      <div style={{ marginBottom: 40, paddingLeft: 12 }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, fontFamily: "var(--font-playfair)" }}>
          <span className="love-gradient">SENSE</span>
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: 13, marginTop: -4, fontWeight: 500 }}>Premium</p>
      </div>

      <nav style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          return (
            <Link key={tab.href} href={tab.href} style={{ textDecoration: "none" }}>
              <motion.div
                whileHover={{ x: 5, backgroundColor: "rgba(255,255,255,0.05)" }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: "flex", alignItems: "center", gap: 16,
                  color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
                  background: isActive ? "var(--bg-glass)" : "transparent",
                  padding: "14px 20px", borderRadius: 14, fontSize: 16,
                  fontWeight: isActive ? 600 : 500,
                  border: isActive ? "1px solid var(--border-glass)" : "1px solid transparent",
                  position: "relative", overflow: "hidden",
                }}
              >
                {isActive && (
                  <motion.div layoutId="sidebar-active" style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 4, background: "var(--accent-primary)", borderRadius: "0 4px 4px 0" }} />
                )}
                <span style={{ fontSize: 24, filter: isActive ? "drop-shadow(0 0 10px rgba(225, 29, 72, 0.5))" : "none" }}>{tab.icon}</span>
                <span>{tab.label}</span>
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <motion.div whileHover={{ scale: 1.02 }} style={{ marginTop: "auto", padding: 20, background: "rgba(225,29,72,0.05)", borderRadius: 16, border: "1px solid var(--border-glass)" }}>
        <p style={{ fontSize: 12, color: "var(--text-secondary)", marginBottom: 8 }}>Баланс (Lifecoin)</p>
        <p className="love-gradient" style={{ fontSize: 26, fontWeight: 800 }}>0 💝</p>
      </motion.div>
    </aside>
  );
}
