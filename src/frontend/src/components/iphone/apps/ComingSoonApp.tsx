import type { AppData } from "../AppIcon";

interface ComingSoonAppProps {
  app: AppData;
}

export function ComingSoonApp({ app }: ComingSoonAppProps) {
  return (
    <div
      className="flex flex-col items-center justify-center h-full text-center px-8"
      style={{
        background:
          "linear-gradient(180deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
      }}
    >
      {/* App icon large */}
      <div
        className="app-icon w-24 h-24 flex items-center justify-center mb-6"
        style={{
          background: app.bgGradient || app.bgColor,
          fontSize: "44px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
        }}
      >
        {app.icon}
      </div>

      <h2 className="text-white font-bold text-2xl mb-2">{app.name}</h2>
      <p className="text-white opacity-50 text-base mb-8">Coming Soon</p>

      <div className="ios-glass rounded-2xl px-6 py-4 max-w-xs">
        <p className="text-white opacity-70 text-sm leading-relaxed">
          This app is part of your iPhone experience. Full functionality coming
          in a future update.
        </p>
      </div>
    </div>
  );
}
