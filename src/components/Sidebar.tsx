"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", icon: "🔥", label: "Лента" },
  { href: "/messages", icon: "💬", label: "Чаты" },
  { href: "/wallet", icon: "💰", label: "Кошелёк" },
  { href: "/top", icon: "🏆", label: "Топ" },
  { href: "/profile", icon: "👤", label: "Профиль" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="desktop-sidebar">
      <div style={{ marginBottom: 40, paddingLeft: 12 }}>
        <h1 style={{ fontSize: 32, fontWeight: 700, fontFamily: "var(--font-playfair)" }}>
          <span className="gold-gradient">SENSE</span>
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: 13, marginTop: -4 }}>Premium</p>
      </div>

      <nav style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                textDecoration: "none",
                color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
                background: isActive ? "var(--bg-glass)" : "transparent",
                padding: "14px 20px",
                borderRadius: 12,
                fontSize: 16,
                fontWeight: isActive ? 600 : 500,
                transition: "all 0.2s",
                border: isActive ? "1px solid var(--border-glass)" : "1px solid transparent",
              }}
            >
              <span style={{ fontSize: 24, filter: isActive ? "drop-shadow(0 0 8px rgba(212, 175, 55, 0.4))" : "none" }}>{tab.icon}</span>
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </nav>

      <div style={{ marginTop: "auto", padding: 20, background: "var(--bg-card)", borderRadius: 12, border: "1px solid var(--border-glass)" }}>
        <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 8 }}>Баланс</p>
        <p className="gold-gradient" style={{ fontSize: 24, fontWeight: 800 }}>0 ⭐</p>
      </div>
    </aside>
  );
}
