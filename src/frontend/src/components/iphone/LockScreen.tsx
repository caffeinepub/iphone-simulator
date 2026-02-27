import { useEffect, useRef, useState } from "react";
import { DynamicIsland } from "./DynamicIsland";
import { StatusBar } from "./StatusBar";

interface LockScreenProps {
  userName: string;
  onUnlock: () => void;
}

function getGreeting(name: string): string {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  return name ? `${greeting}, ${name}` : greeting;
}

export function LockScreen({ userName, onUnlock }: LockScreenProps) {
  const [time, setTime] = useState(new Date());
  const [isUnlocking, setIsUnlocking] = useState(false);
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = time.getHours().toString().padStart(2, "0");
  const minutes = time.getMinutes().toString().padStart(2, "0");

  const dateStr = time.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartY.current === null) return;
    const delta = touchStartY.current - e.changedTouches[0].clientY;
    if (delta > 50) {
      triggerUnlock();
    }
    touchStartY.current = null;
  };

  const triggerUnlock = () => {
    if (isUnlocking) return;
    setIsUnlocking(true);
    setTimeout(() => {
      onUnlock();
      setIsUnlocking(false);
    }, 400);
  };

  return (
    <div
      className="absolute inset-0 cursor-pointer select-none overflow-hidden"
      style={{
        animation: isUnlocking
          ? "slide-up 0.4s cubic-bezier(0.32,0.72,0,1) forwards"
          : undefined,
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onClick={triggerUnlock}
      onKeyDown={(e) => e.key === "Enter" && triggerUnlock()}
      aria-label="Tap or swipe up to unlock"
    >
      {/* Wallpaper */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/iphone-wallpaper.dim_390x844.jpg"
          alt="wallpaper"
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, transparent 30%, transparent 60%, rgba(0,0,0,0.4) 100%)",
          }}
        />
      </div>

      <DynamicIsland />
      <StatusBar />

      {/* Clock */}
      <div
        className="absolute top-0 left-0 right-0 flex flex-col items-center"
        style={{ paddingTop: "120px" }}
      >
        <div
          className="text-white lock-clock"
          style={{ fontSize: "80px", lineHeight: "1", fontWeight: 300 }}
        >
          {hours}:{minutes}
        </div>
        <div
          className="text-white mt-2"
          style={{ fontSize: "18px", fontWeight: 400, opacity: 0.9 }}
        >
          {dateStr}
        </div>
      </div>

      {/* Greeting */}
      <div
        className="absolute left-0 right-0 flex flex-col items-center"
        style={{ top: "320px" }}
      >
        <div
          className="ios-glass-dark px-5 py-2 rounded-full text-white text-center"
          style={{ fontSize: "16px", fontWeight: 400 }}
        >
          {getGreeting(userName)}
        </div>
      </div>

      {/* Notifications area (decorative) */}
      <div className="absolute left-6 right-6" style={{ top: "380px" }}>
        <div className="ios-glass rounded-2xl p-4 mb-3">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-lg"
              style={{ background: "rgba(0,0,0,0.3)" }}
            >
              💬
            </div>
            <div>
              <div className="text-white text-xs font-semibold opacity-60">
                Messages • 2m ago
              </div>
              <div className="text-white text-sm font-medium">
                Rahul: Kya chal raha hai bhai?
              </div>
            </div>
          </div>
        </div>
        <div className="ios-glass rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-lg"
              style={{ background: "rgba(0,0,0,0.3)" }}
            >
              📱
            </div>
            <div>
              <div className="text-white text-xs font-semibold opacity-60">
                Phone • 15m ago
              </div>
              <div className="text-white text-sm font-medium">
                Missed call from Priya
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Swipe indicator */}
      <div className="absolute bottom-10 left-0 right-0 flex flex-col items-center gap-2">
        <div className="float-arrow flex flex-col items-center gap-1">
          <svg
            width="16"
            height="10"
            viewBox="0 0 16 10"
            fill="none"
            aria-label="Swipe up"
            role="img"
          >
            <path
              d="M8 2L14 8M8 2L2 8M8 2V9"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div
          className="text-white text-xs font-medium"
          style={{ opacity: 0.8, letterSpacing: "0.02em" }}
        >
          Swipe up to unlock
        </div>
      </div>
    </div>
  );
}
