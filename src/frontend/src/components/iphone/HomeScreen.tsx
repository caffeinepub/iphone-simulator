import { useState } from "react";
import { type AppData, AppIcon } from "./AppIcon";
import { DynamicIsland } from "./DynamicIsland";
import { StatusBar } from "./StatusBar";

export const APPS: AppData[] = [
  {
    id: "phone",
    name: "Phone",
    icon: "📞",
    bgColor: "#3a8f3a",
    bgGradient: "linear-gradient(145deg, #4caf50, #2e7d32)",
  },
  {
    id: "messages",
    name: "Messages",
    icon: "💬",
    bgColor: "#3a8f3a",
    bgGradient: "linear-gradient(145deg, #5ab65a, #2e7d32)",
  },
  {
    id: "safari",
    name: "Safari",
    icon: "🧭",
    bgColor: "#1e7ff5",
    bgGradient: "linear-gradient(145deg, #42a5f5, #1565c0)",
  },
  {
    id: "mail",
    name: "Mail",
    icon: "📧",
    bgColor: "#1e88e5",
    bgGradient: "linear-gradient(145deg, #64b5f6, #1565c0)",
  },
  {
    id: "camera",
    name: "Camera",
    icon: "📷",
    bgColor: "#555",
    bgGradient: "linear-gradient(145deg, #757575, #212121)",
  },
  {
    id: "maps",
    name: "Maps",
    icon: "🗺️",
    bgColor: "#28a745",
    bgGradient: "linear-gradient(145deg, #66bb6a, #1b5e20)",
  },
  {
    id: "music",
    name: "Music",
    icon: "🎵",
    bgColor: "#e91e63",
    bgGradient: "linear-gradient(145deg, #f06292, #880e4f)",
  },
  {
    id: "photos",
    name: "Photos",
    icon: "🖼️",
    bgColor: "#ff9800",
    bgGradient: "linear-gradient(145deg, #ffb74d, #e65100)",
  },
  {
    id: "settings",
    name: "Settings",
    icon: "⚙️",
    bgColor: "#607d8b",
    bgGradient: "linear-gradient(145deg, #90a4ae, #37474f)",
  },
  {
    id: "clock",
    name: "Clock",
    icon: "🕐",
    bgColor: "#212121",
    bgGradient: "linear-gradient(145deg, #424242, #000)",
  },
  {
    id: "calendar",
    name: "Calendar",
    icon: "📅",
    bgColor: "#f44336",
    bgGradient: "linear-gradient(145deg, #ef5350, #b71c1c)",
  },
  {
    id: "notes",
    name: "Notes",
    icon: "📝",
    bgColor: "#ffc107",
    bgGradient: "linear-gradient(145deg, #ffd54f, #f57f17)",
  },
  {
    id: "appstore",
    name: "App Store",
    icon: "🛒",
    bgColor: "#1e88e5",
    bgGradient: "linear-gradient(145deg, #42a5f5, #0d47a1)",
  },
  {
    id: "weather",
    name: "Weather",
    icon: "⛅",
    bgColor: "#29b6f6",
    bgGradient: "linear-gradient(145deg, #81d4fa, #0288d1)",
  },
  {
    id: "facetime",
    name: "FaceTime",
    icon: "📹",
    bgColor: "#43a047",
    bgGradient: "linear-gradient(145deg, #66bb6a, #1b5e20)",
  },
  {
    id: "wallet",
    name: "Wallet",
    icon: "💳",
    bgColor: "#1565c0",
    bgGradient: "linear-gradient(145deg, #1976d2, #0d47a1)",
  },
];

const DOCK_APPS = ["phone", "safari", "messages", "music"];

interface HomeScreenProps {
  onOpenApp: (app: AppData) => void;
}

export function HomeScreen({ onOpenApp }: HomeScreenProps) {
  const [isWiggling, setIsWiggling] = useState(false);
  const [longPressTimer, setLongPressTimer] = useState<ReturnType<
    typeof setTimeout
  > | null>(null);

  const mainApps = APPS.filter((a) => !DOCK_APPS.includes(a.id));
  const dockApps = APPS.filter((a) => DOCK_APPS.includes(a.id));

  const handleLongPress = () => {
    setIsWiggling(true);
    setTimeout(() => setIsWiggling(false), 2000);
  };

  const startLongPress = () => {
    const timer = setTimeout(handleLongPress, 500);
    setLongPressTimer(timer);
  };

  const cancelLongPress = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  return (
    <div
      className="absolute inset-0 select-none"
      onTouchStart={startLongPress}
      onTouchEnd={cancelLongPress}
      onMouseDown={startLongPress}
      onMouseUp={cancelLongPress}
      onMouseLeave={cancelLongPress}
      onClick={() => isWiggling && setIsWiggling(false)}
      onKeyDown={(e) =>
        e.key === "Escape" && isWiggling && setIsWiggling(false)
      }
    >
      {/* Wallpaper */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/iphone-wallpaper.dim_390x844.jpg"
          alt="wallpaper"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, transparent 20%, transparent 70%, rgba(0,0,0,0.3) 100%)",
          }}
        />
      </div>

      <DynamicIsland />
      <StatusBar />

      {/* App Grid */}
      <div
        className="absolute left-0 right-0 overflow-y-auto scrollbar-hide"
        style={{ top: "70px", bottom: "130px", paddingBottom: "10px" }}
      >
        <div
          className="grid px-5"
          style={{
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "16px 8px",
            paddingTop: "10px",
          }}
        >
          {mainApps.map((app) => (
            <AppIcon
              key={app.id}
              app={app}
              onOpen={onOpenApp}
              wiggling={isWiggling}
              showDelete={isWiggling}
            />
          ))}
        </div>
      </div>

      {/* Dock */}
      <div className="absolute left-5 right-5" style={{ bottom: "28px" }}>
        <div className="ios-glass-dark rounded-[26px] px-5 py-3 flex items-center justify-around">
          {dockApps.map((app) => (
            <AppIcon
              key={app.id}
              app={app}
              onOpen={onOpenApp}
              wiggling={isWiggling}
              showDelete={false}
              size="dock"
            />
          ))}
        </div>
      </div>

      {/* Page indicator */}
      <div
        className="absolute left-0 right-0 flex justify-center gap-1.5"
        style={{ bottom: "115px" }}
      >
        <div className="w-1.5 h-1.5 rounded-full bg-white opacity-90" />
        <div className="w-1.5 h-1.5 rounded-full bg-white opacity-40" />
        <div className="w-1.5 h-1.5 rounded-full bg-white opacity-40" />
      </div>
    </div>
  );
}
