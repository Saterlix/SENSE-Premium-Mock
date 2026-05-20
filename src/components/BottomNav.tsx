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

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="bottom-nav">
      <div style={{
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        maxWidth: 480,
        margin: "0 auto",
      }}>
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 2,
                textDecoration: "none",
                color: isActive ? "var(--accent-gold)" : "var(--text-muted)",
                fontSize: 10,
                fontWeight: isActive ? 600 : 400,
                transition: "color 0.2s",
                padding: "4px 8px",
              }}
            >
              <span style={{ fontSize: 22 }}>{tab.icon}</span>
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
