"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useTransform, AnimatePresence, useAnimation } from "framer-motion";
import { useTelegram } from "@/components/TelegramProvider";

const MOCK_PROFILES = [
  { id: "1", name: "Алиса", bio: "Ищу новые эмоции 🍷", avatar: "https://i.pravatar.cc/600?img=1", photos: 5, privatePhotos: 3, directPrice: 50, boost: 3, tier: "VIP", verified: true },
  { id: "2", name: "Мария", bio: "Фотограф | Москва 📸", avatar: "https://i.pravatar.cc/600?img=5", photos: 8, privatePhotos: 5, directPrice: 30, boost: 2, tier: "PRO", verified: false },
  { id: "3", name: "Виктория", bio: "Love life 💕", avatar: "https://i.pravatar.cc/600?img=9", photos: 3, privatePhotos: 1, directPrice: 100, boost: 1, tier: "FREE", verified: false },
  { id: "4", name: "София", bio: "Модель | СПБ 🌸", avatar: "https://i.pravatar.cc/600?img=16", photos: 12, privatePhotos: 8, directPrice: 75, boost: 3, tier: "VIP", verified: true },
  { id: "5", name: "Анна", bio: "Мечтательница 🌙", avatar: "https://i.pravatar.cc/600?img=20", photos: 6, privatePhotos: 2, directPrice: 25, boost: 0, tier: "FREE", verified: false },
];

function SwipeCard({ profile, onSwipe, isTop, forceSwipeAction, haptic }: any) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-250, 250], [-25, 25]);
  const opacity = useTransform(x, [-250, -150, 0, 150, 250], [0, 1, 1, 1, 0]);
  const scale = useTransform(x, [-250, -50, 0, 50, 250], [0.9, 1, 1, 1, 0.9]);
  
  const likeOpacity = useTransform(x, [20, 100], [0, 1]);
  const passOpacity = useTransform(x, [-20, -100], [0, 1]);

  const controls = useAnimation();

  // Watch for programmatic swipes
  useEffect(() => {
    if (forceSwipeAction === "right") {
      controls.start({ x: 500, opacity: 0, rotate: 20, transition: { duration: 0.4 } }).then(() => onSwipe("right", profile.id));
    } else if (forceSwipeAction === "left") {
      controls.start({ x: -500, opacity: 0, rotate: -20, transition: { duration: 0.4 } }).then(() => onSwipe("left", profile.id));
    }
  }, [forceSwipeAction]);

  function handleDragEnd(event: any, info: any) {
    if (info.offset.x > 120) {
      haptic?.impactOccurred('medium');
      onSwipe("right", profile.id);
    } else if (info.offset.x < -120) {
      haptic?.impactOccurred('medium');
      onSwipe("left", profile.id);
    }
  }

  return (
    <motion.div
      animate={controls}
      style={{
        position: "absolute", width: "100%", height: "100%",
        borderRadius: 24, overflow: "hidden",
        x, rotate, opacity, scale,
        cursor: isTop ? "grab" : "auto", zIndex: isTop ? 10 : 0,
        boxShadow: isTop ? "0 20px 40px rgba(0,0,0,0.6)" : "0 10px 20px rgba(0,0,0,0.3)",
      }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.6}
      onDragEnd={handleDragEnd}
      whileTap={isTop ? { cursor: "grabbing", scale: 0.98 } : {}}
      className={profile.tier === "VIP" ? "vip-border" : "glass-card"}
    >
      <img src={profile.avatar} alt={profile.name} style={{ width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "60%", background: "linear-gradient(transparent, rgba(10,5,8,0.95))", pointerEvents: "none" }} />

      <motion.div style={{
        position: "absolute", top: 40, left: 40, opacity: likeOpacity,
        border: "4px solid var(--success)", color: "var(--success)",
        padding: "8px 20px", borderRadius: 16, fontSize: 36, fontWeight: 800, transform: "rotate(-15deg)", pointerEvents: "none",
        textShadow: "0 0 10px rgba(16, 185, 129, 0.4)"
      }}>
        LIKE
      </motion.div>

      <motion.div style={{
        position: "absolute", top: 40, right: 40, opacity: passOpacity,
        border: "4px solid var(--text-secondary)", color: "var(--text-secondary)",
        padding: "8px 20px", borderRadius: 16, fontSize: 36, fontWeight: 800, transform: "rotate(15deg)", pointerEvents: "none",
      }}>
        PASS
      </motion.div>

      <div style={{ position: "absolute", top: 16, left: 16, display: "flex", gap: 8, pointerEvents: "none" }}>
        {profile.tier === "VIP" && (
          <span className="whale-badge" style={{ background: "linear-gradient(135deg, #FDBA74, #FFEDD5)", color: "#000", fontSize: 12, fontWeight: 700, padding: "6px 12px", borderRadius: 20 }}>💎 VIP</span>
        )}
        {profile.tier === "PRO" && (
          <span style={{ background: "var(--accent-purple)", color: "#fff", fontSize: 12, fontWeight: 600, padding: "6px 12px", borderRadius: 20 }}>⚡ PRO</span>
        )}
      </div>

      <div style={{ position: "absolute", bottom: 20, left: 20, right: 20, pointerEvents: "none" }}>
        <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 4, textShadow: "0 4px 15px rgba(0,0,0,0.8)" }}>{profile.name}</h2>
        <p style={{ fontSize: 16, color: "var(--text-primary)", marginBottom: 16, opacity: 0.9 }}>{profile.bio}</p>
        
        <div style={{ display: "flex", gap: 8 }}>
          <div style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(12px)", padding: "8px 14px", borderRadius: 14, fontSize: 14, border: "1px solid rgba(255,255,255,0.1)" }}>
            📷 {profile.photos}
          </div>
          <div style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(12px)", padding: "8px 14px", borderRadius: 14, fontSize: 14, border: "1px solid rgba(255,255,255,0.1)" }}>
            🔒 {profile.privatePhotos}
          </div>
          <div style={{ background: "rgba(225,29,72,0.15)", backdropFilter: "blur(12px)", padding: "8px 14px", borderRadius: 14, fontSize: 14, color: "var(--accent-primary-light)", fontWeight: 700, border: "1px solid rgba(225,29,72,0.3)" }}>
            ✉️ {profile.directPrice} 💝
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeedPage() {
  const { haptic } = useTelegram();
  const [profiles, setProfiles] = useState(MOCK_PROFILES);
  const [forceSwipe, setForceSwipe] = useState<"left"|"right"|null>(null);
  const [matchData, setMatchData] = useState<any>(null);

  function handleSwipe(direction: "left" | "right", id: string) {
    if (direction === "right") {
      const p = profiles.find(x => x.id === id);
      setMatchData(p);
    }
    setTimeout(() => {
      setProfiles((prev) => prev.filter((p) => p.id !== id));
      setForceSwipe(null);
    }, 200);
  }

  function triggerProgrammaticSwipe(dir: "left"|"right") {
    if (profiles.length === 0) return;
    haptic?.impactOccurred('medium');
    setForceSwipe(dir);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", padding: "16px", width: "100%", maxWidth: 600, margin: "0 auto", position: "relative" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 32, fontWeight: 800, fontFamily: "var(--font-playfair)" }}>
            <span className="love-gradient">SENSE</span>
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 14, marginTop: -4 }}>Premium Matches</p>
        </div>
        <div className="glass-card" style={{ padding: "8px 16px", borderRadius: 20, fontSize: 15, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>
          <span>0</span> <span>💝</span>
        </div>
      </div>

      <div style={{ position: "relative", flex: 1, minHeight: 450, maxHeight: 600, margin: "0 auto", width: "100%" }}>
        {profiles.length > 0 ? (
          <AnimatePresence>
            {[...profiles].reverse().map((profile, i) => (
              <SwipeCard
                key={profile.id}
                profile={profile}
                onSwipe={handleSwipe}
                isTop={i === profiles.length - 1}
                forceSwipeAction={i === profiles.length - 1 ? forceSwipe : null}
                haptic={haptic}
              />
            ))}
          </AnimatePresence>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%" }}>
            <div style={{ fontSize: 72, marginBottom: 20, filter: "drop-shadow(0 0 20px rgba(225, 29, 72, 0.4))" }}>💖</div>
            <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>Всё просмотрено</h2>
            <p style={{ color: "var(--text-secondary)", textAlign: "center", maxWidth: 250, lineHeight: 1.6 }}>Возвращайтесь позже за новыми анкетами или настройте фильтры.</p>
          </motion.div>
        )}
      </div>

      {profiles.length > 0 && (
        <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 40, marginBottom: 20 }}>
          <motion.button
            whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.1)" }}
            whileTap={{ scale: 0.9 }}
            onClick={() => triggerProgrammaticSwipe("left")}
            style={{ width: 68, height: 68, borderRadius: "50%", background: "var(--bg-card)", border: "1px solid var(--border-glass)", fontSize: 28, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 24px rgba(0,0,0,0.4)", cursor: "pointer", color: "var(--text-secondary)" }}
          >
            ✕
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1, backgroundColor: "rgba(225, 29, 72, 0.1)" }}
            whileTap={{ scale: 0.9 }}
            onClick={() => triggerProgrammaticSwipe("right")}
            style={{ width: 68, height: 68, borderRadius: "50%", background: "var(--bg-card)", border: "1px solid var(--accent-primary)", fontSize: 28, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 30px rgba(225, 29, 72, 0.3)", cursor: "pointer" }}
          >
            💝
          </motion.button>
        </motion.div>
      )}

      {/* Match Modal */}
      <AnimatePresence>
        {matchData && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: "fixed", inset: 0, background: "rgba(10,5,8,0.85)", backdropFilter: "blur(16px)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
          >
            <motion.div initial={{ scale: 0.8, y: 50 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.8, opacity: 0 }} className="glass-card" style={{ width: "100%", maxWidth: 360, padding: 32, textAlign: "center", border: "1px solid var(--accent-primary)", boxShadow: "0 0 50px rgba(225,29,72,0.2)" }}>
              <h2 className="love-gradient" style={{ fontSize: 36, fontWeight: 900, marginBottom: 8, fontStyle: "italic" }}>IT'S A MATCH!</h2>
              <p style={{ color: "var(--text-secondary)", marginBottom: 24 }}>Вы понравились {matchData.name}</p>
              
              <div style={{ display: "flex", justifyContent: "center", gap: -20, marginBottom: 30 }}>
                 <img src="https://i.pravatar.cc/150?img=11" alt="You" style={{ width: 80, height: 80, borderRadius: "50%", border: "3px solid var(--bg-card)", zIndex: 2, position: "relative", marginLeft: 20 }} />
                 <img src={matchData.avatar} alt={matchData.name} style={{ width: 80, height: 80, borderRadius: "50%", border: "3px solid var(--accent-primary)", zIndex: 1, marginRight: 20 }} />
              </div>

              <button className="btn-primary" style={{ width: "100%", marginBottom: 12 }} onClick={() => { haptic?.impactOccurred('light'); setMatchData(null); }}>
                Написать ({matchData.directPrice} 💝)
              </button>
              <button className="btn-secondary" style={{ width: "100%" }} onClick={() => { haptic?.impactOccurred('light'); setMatchData(null); }}>
                Продолжить
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
