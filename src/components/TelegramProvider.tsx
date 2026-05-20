"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
  is_premium?: boolean;
}

interface TelegramContextType {
  user: TelegramUser | null;
  webApp: any;
  haptic: any;
  isReady: boolean;
  initData: string;
}

const TelegramContext = createContext<TelegramContextType>({
  user: null,
  webApp: null,
  haptic: null,
  isReady: false,
  initData: "",
});

export const useTelegram = () => useContext(TelegramContext);

export function TelegramProvider({ children }: { children: ReactNode }) {
  const [ctx, setCtx] = useState<TelegramContextType>({
    user: null,
    webApp: null,
    haptic: null,
    isReady: false,
    initData: "",
  });

  useEffect(() => {
    const tg = (window as any)?.Telegram?.WebApp;
    if (tg) {
      tg.ready();
      tg.expand();
      tg.setHeaderColor("#0A0A0A");
      tg.setBackgroundColor("#0A0A0A");

      setCtx({
        user: tg.initDataUnsafe?.user || null,
        webApp: tg,
        haptic: tg.HapticFeedback,
        isReady: true,
        initData: tg.initData || "",
      });
    } else {
      // Dev mode — no Telegram
      setCtx({
        user: { id: 7165323599, first_name: "Dev", username: "dev_user" },
        webApp: null,
        haptic: { impactOccurred: (style: string) => console.log(`[Haptic] ${style}`) },
        isReady: true,
        initData: "",
      });
    }
  }, []);

  return (
    <TelegramContext.Provider value={ctx}>
      {children}
    </TelegramContext.Provider>
  );
}
