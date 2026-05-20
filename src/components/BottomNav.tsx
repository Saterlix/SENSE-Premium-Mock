"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useTelegram } from "@/components/TelegramProvider";

const tabs = [
  { href: "/", icon: "💝", label: "Лента" },
  { href: "/messages", icon: "💬", label: "Чаты" },
  { href: "/wallet", icon: "💎", label: "Кошелёк" },
  { href: "/top", icon: "👑", label: "Топ" },
  { href: "/profile", icon: "👤", label: "Профиль" },
];

export function BottomNav() {
  const pathname = usePathname();
  const { haptic } = useTelegram();

  return (
    <nav className="bottom-nav">
      <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", maxWidth: 600, margin: "0 auto", width: "100%" }}>
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          return (
            <Link key={tab.href} href={tab.href} style={{ textDecoration: "none" }}>
              <motion.div
                onClick={() => haptic?.impactOccurred('light')}
                whileTap={{ scale: 0.85 }}
                style={{
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
                  color: isActive ? "var(--accent-primary-light)" : "var(--text-muted)",
                  fontSize: 10, fontWeight: isActive ? 700 : 500, padding: "8px 12px", position: "relative"
                }}
              >
                <span style={{ fontSize: 24, filter: isActive ? "drop-shadow(0 0 10px rgba(225, 29, 72, 0.5))" : "none" }}>{tab.icon}</span>
                <span>{tab.label}</span>
                {isActive && (
                  <motion.div layoutId="nav-indicator" style={{ position: "absolute", bottom: 0, width: 24, height: 3, background: "var(--accent-primary)", borderRadius: "4px 4px 0 0" }} />
                )}
              </motion.div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
