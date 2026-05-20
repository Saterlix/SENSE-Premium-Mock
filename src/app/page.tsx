"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useTransform, AnimatePresence } from "framer-motion";
import { useTelegram } from "@/components/TelegramProvider";

// Mock data for demo
const MOCK_PROFILES = [
  { id: "1", name: "Алиса", bio: "Путешественница ✈️", avatar: "https://i.pravatar.cc/600?img=1", photos: 5, privatePhotos: 3, directPrice: 50, boost: 3, tier: "VIP", verified: true },
  { id: "2", name: "Мария", bio: "Фотограф | Москва 📸", avatar: "https://i.pravatar.cc/600?img=5", photos: 8, privatePhotos: 5, directPrice: 30, boost: 2, tier: "PRO", verified: false },
  { id: "3", name: "Виктория", bio: "Love life 💕", avatar: "https://i.pravatar.cc/600?img=9", photos: 3, privatePhotos: 1, directPrice: 100, boost: 1, tier: "FREE", verified: false },
  { id: "4", name: "София", bio: "Модель | СПБ 🌸", avatar: "https://i.pravatar.cc/600?img=16", photos: 12, privatePhotos: 8, directPrice: 75, boost: 3, tier: "VIP", verified: true },
  { id: "5", name: "Анна", bio: "Мечтательница 🌙", avatar: "https://i.pravatar.cc/600?img=20", photos: 6, privatePhotos: 2, directPrice: 25, boost: 0, tier: "FREE", verified: false },
];

function SwipeCard({ profile, onSwipe, isTop }: any) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  // "LIKE" overlay opacity
  const likeOpacity = useTransform(x, [20, 100], [0, 1]);
  // "PASS" overlay opacity
  const passOpacity = useTransform(x, [-20, -100], [0, 1]);

  function handleDragEnd(event: any, info: any) {
    if (info.offset.x > 100) {
      onSwipe("right", profile.id);
    } else if (info.offset.x < -100) {
      onSwipe("left", profile.id);
    }
  }

  return (
    <motion.div
      style={{
        position: "absolute",
        width: "100%",
        height: "100%",
        borderRadius: 24,
        boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
        overflow: "hidden",
        x,
        rotate,
        opacity,
        cursor: isTop ? "grab" : "auto",
        zIndex: isTop ? 10 : 0,
      }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      onDragEnd={handleDragEnd}
      whileTap={isTop ? { cursor: "grabbing" } : {}}
      className={profile.tier === "VIP" ? "gold-border" : "glass-card"}
    >
      <img
        src={profile.avatar}
        alt={profile.name}
        style={{ width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }}
      />
      
      {/* Gradient overlay for text */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: "50%",
        background: "linear-gradient(transparent, rgba(0,0,0,0.9))",
        pointerEvents: "none"
      }} />

      {/* LIKE overlay */}
      <motion.div style={{
        position: "absolute", top: 40, left: 40, opacity: likeOpacity,
        border: "4px solid var(--success)", color: "var(--success)",
        padding: "8px 16px", borderRadius: 12, fontSize: 32, fontWeight: 800, transform: "rotate(-15deg)",
        pointerEvents: "none"
      }}>
        LIKE
      </motion.div>

      {/* PASS overlay */}
      <motion.div style={{
        position: "absolute", top: 40, right: 40, opacity: passOpacity,
        border: "4px solid var(--danger)", color: "var(--danger)",
        padding: "8px 16px", borderRadius: 12, fontSize: 32, fontWeight: 800, transform: "rotate(15deg)",
        pointerEvents: "none"
      }}>
        NOPE
      </motion.div>

      {/* Badges */}
      <div style={{ position: "absolute", top: 16, left: 16, display: "flex", gap: 8, pointerEvents: "none" }}>
        {profile.tier === "VIP" && (
          <span className="whale-badge" style={{
            background: "linear-gradient(135deg, #D4AF37, #F0D060)",
            color: "#000", fontSize: 12, fontWeight: 700, padding: "6px 12px", borderRadius: 20,
          }}>💎 VIP</span>
        )}
        {profile.tier === "PRO" && (
          <span style={{
            background: "var(--accent-purple)", color: "#fff", fontSize: 12, fontWeight: 600, padding: "6px 12px", borderRadius: 20,
          }}>⚡ PRO</span>
        )}
        {profile.verified && (
          <span style={{
            background: "rgba(34,197,94,0.9)", color: "#fff", fontSize: 12, fontWeight: 600, padding: "6px 12px", borderRadius: 20,
          }}>✓</span>
        )}
      </div>

      {profile.boost > 0 && (
        <div style={{
          position: "absolute", top: 16, right: 16, background: "rgba(0,0,0,0.6)", padding: "6px 10px", borderRadius: 14, fontSize: 14, pointerEvents: "none"
        }}>
          {"⚡".repeat(profile.boost)}
        </div>
      )}

      {/* Info */}
      <div style={{ position: "absolute", bottom: 20, left: 20, right: 20, pointerEvents: "none" }}>
        <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 4, textShadow: "0 2px 10px rgba(0,0,0,0.5)" }}>
          {profile.name}
        </h2>
        <p style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", marginBottom: 12 }}>{profile.bio}</p>
        
        <div style={{ display: "flex", gap: 8 }}>
          <div style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)", padding: "6px 12px", borderRadius: 12, fontSize: 14 }}>
            📷 {profile.photos}
          </div>
          <div style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)", padding: "6px 12px", borderRadius: 12, fontSize: 14 }}>
            🔒 {profile.privatePhotos}
          </div>
          <div style={{ background: "rgba(212,175,55,0.2)", backdropFilter: "blur(10px)", padding: "6px 12px", borderRadius: 12, fontSize: 14, color: "var(--accent-gold)", fontWeight: 600 }}>
            ✉️ {profile.directPrice} ⭐
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeedPage() {
  const { user } = useTelegram();
  const [profiles, setProfiles] = useState(MOCK_PROFILES);

  function handleSwipe(direction: "left" | "right", id: string) {
    if (direction === "right") {
      // Trigger LIKE logic here (e.g., open direct message modal)
      console.log(`Liked ${id}`);
    } else {
      console.log(`Passed ${id}`);
    }

    // Remove the swiped card from the array
    setTimeout(() => {
      setProfiles((prev) => prev.filter((p) => p.id !== id));
    }, 200);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", padding: "16px", width: "100%", maxWidth: 600, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 700, fontFamily: "var(--font-playfair)" }}>
            <span className="gold-gradient">SENSE</span>
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 13 }}>Premium • Выбирай</p>
        </div>
        <div style={{
          background: "var(--bg-card)",
          padding: "8px 14px",
          borderRadius: 20,
          fontSize: 14,
          fontWeight: 600,
          border: "1px solid var(--border-glass)",
        }}>
          ⭐ 0
        </div>
      </div>

      {/* Swipe Stack Container */}
      <div style={{ position: "relative", flex: 1, minHeight: 450, maxHeight: 600, margin: "0 auto", width: "100%" }}>
        {profiles.length > 0 ? (
          <AnimatePresence>
            {[...profiles].reverse().map((profile, i) => (
              <SwipeCard
                key={profile.id}
                profile={profile}
                onSwipe={handleSwipe}
                isTop={i === profiles.length - 1} // since we reversed, the last item in array is the top card
              />
            ))}
          </AnimatePresence>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%" }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>🌟</div>
            <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>Анкеты закончились</h2>
            <p style={{ color: "var(--text-secondary)", textAlign: "center" }}>Загляните позже, чтобы увидеть новых пользователей.</p>
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 30, marginBottom: 20 }}>
        <button
          onClick={() => profiles.length > 0 && handleSwipe("left", profiles[0].id)}
          style={{
            width: 64, height: 64, borderRadius: "50%",
            background: "var(--bg-card)", border: "1px solid var(--border-glass)",
            fontSize: 24, display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)", cursor: "pointer", transition: "transform 0.1s"
          }}
          onPointerDown={(e) => (e.currentTarget.style.transform = "scale(0.9)")}
          onPointerUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          ❌
        </button>
        <button
          onClick={() => profiles.length > 0 && handleSwipe("right", profiles[0].id)}
          style={{
            width: 64, height: 64, borderRadius: "50%",
            background: "var(--bg-card)", border: "1px solid var(--accent-gold)",
            fontSize: 24, display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 4px 12px rgba(212,175,55,0.2)", cursor: "pointer", transition: "transform 0.1s"
          }}
          onPointerDown={(e) => (e.currentTarget.style.transform = "scale(0.9)")}
          onPointerUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          💖
        </button>
      </div>
    </div>
  );
}
