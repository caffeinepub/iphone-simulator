import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useActor } from "../../hooks/useActor";
import { useUpdateProfile } from "../../hooks/useQueries";
import type { AppData } from "./AppIcon";
import { AppModal } from "./AppModal";
import { HomeScreen } from "./HomeScreen";
import { LockScreen } from "./LockScreen";

type Screen = "lock" | "home" | "app";

export function PhoneSimulator() {
  const [screen, setScreen] = useState<Screen>("lock");
  const [openApp, setOpenApp] = useState<AppData | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [userName, setUserName] = useState("Friend");
  const { actor } = useActor();

  // Load saved name from backend
  useEffect(() => {
    const loadName = async () => {
      if (!actor) return;
      try {
        const names = await actor.getAllNames();
        if (names.length > 0) {
          setUserName(names[0]);
        }
      } catch {
        // Use default
      }
    };
    loadName();
  }, [actor]);

  const handleUnlock = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setScreen("home");
      setIsTransitioning(false);
    }, 400);
  };

  const handleOpenApp = (app: AppData) => {
    setOpenApp(app);
    setScreen("app");
  };

  const handleCloseApp = () => {
    setOpenApp(null);
    setScreen("home");
  };

  return (
    <div
      className="relative w-full h-full"
      style={{ background: "#000", borderRadius: "inherit" }}
    >
      {/* Lock screen */}
      {screen === "lock" && (
        <LockScreen userName={userName} onUnlock={handleUnlock} />
      )}

      {/* Home screen */}
      {(screen === "home" || screen === "app") && (
        <HomeScreen onOpenApp={handleOpenApp} />
      )}

      {/* App overlay */}
      {screen === "app" && openApp && (
        <AppModal app={openApp} onClose={handleCloseApp} />
      )}
    </div>
  );
}
