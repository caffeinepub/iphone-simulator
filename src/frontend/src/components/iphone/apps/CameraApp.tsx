import { useState } from "react";

export function CameraApp() {
  const [mode, setMode] = useState("PHOTO");
  const [flash, setFlash] = useState<"off" | "auto" | "on">("auto");
  const [front, setFront] = useState(false);
  const [captured, setCaptured] = useState(false);

  const modes = ["TIME-LAPSE", "SLO-MO", "VIDEO", "PHOTO", "PORTRAIT", "PANO"];
  const flashIcons = { off: "⚡✕", auto: "⚡A", on: "⚡" };

  const handleCapture = () => {
    setCaptured(true);
    setTimeout(() => setCaptured(false), 300);
  };

  const cycleFlash = () => {
    setFlash((prev) =>
      prev === "off" ? "auto" : prev === "auto" ? "on" : "off",
    );
  };

  return (
    <div className="flex flex-col h-full bg-black relative overflow-hidden">
      {/* Viewfinder */}
      <div className="flex-1 relative">
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background: front
              ? "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)"
              : "linear-gradient(135deg, #0d1117 0%, #161b22 40%, #21262d 100%)",
          }}
        >
          {/* Grid overlay */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute left-1/3 top-0 bottom-0 border-l border-white/40" />
            <div className="absolute left-2/3 top-0 bottom-0 border-l border-white/40" />
            <div className="absolute top-1/3 left-0 right-0 border-t border-white/40" />
            <div className="absolute top-2/3 left-0 right-0 border-t border-white/40" />
          </div>

          {/* Fake scene */}
          {!front ? (
            <div className="flex flex-col items-center opacity-30">
              <div className="text-8xl mb-4">🌆</div>
              <div className="text-white text-lg">Point at something</div>
            </div>
          ) : (
            <div className="flex flex-col items-center opacity-30">
              <div className="text-8xl mb-4">🤳</div>
              <div className="text-white text-lg">Selfie mode</div>
            </div>
          )}

          {/* Capture flash effect */}
          {captured && (
            <div
              className="absolute inset-0 bg-white"
              style={{ animation: "zoom-out 0.3s ease-out forwards" }}
            />
          )}
        </div>

        {/* Top controls */}
        <div className="absolute top-16 left-0 right-0 flex justify-around px-6">
          <button
            type="button"
            className="text-yellow-400 text-lg"
            onClick={cycleFlash}
            aria-label="Toggle flash"
          >
            {flashIcons[flash]}
          </button>
          <button
            type="button"
            className="text-white text-lg opacity-60"
            aria-label="Flip"
          >
            ↕
          </button>
          <button
            type="button"
            className="text-white text-lg opacity-60"
            aria-label="Timer"
          >
            ⏱
          </button>
          <button
            type="button"
            className="text-white text-lg opacity-60"
            aria-label="Live"
          >
            ◉
          </button>
        </div>

        {/* Focus indicator */}
        <div
          className="absolute"
          style={{
            top: "40%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "80px",
            height: "80px",
            border: "1.5px solid rgba(255,200,0,0.8)",
            borderRadius: "2px",
          }}
        />
      </div>

      {/* Mode selector */}
      <div className="flex justify-center gap-4 py-3 overflow-x-auto scrollbar-hide px-4">
        {modes.map((m) => (
          <button
            type="button"
            key={m}
            className="text-xs font-semibold whitespace-nowrap"
            style={{
              color: m === mode ? "#f5c518" : "rgba(255,255,255,0.5)",
            }}
            onClick={() => setMode(m)}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Bottom controls */}
      <div className="flex items-center justify-around px-8 pb-10 pt-2">
        {/* Last photo thumbnail */}
        <div
          className="w-14 h-14 rounded-xl overflow-hidden"
          style={{
            border: "2px solid rgba(255,255,255,0.3)",
            background: "rgba(255,255,255,0.1)",
          }}
        >
          <div className="w-full h-full flex items-center justify-center text-2xl">
            🌆
          </div>
        </div>

        {/* Shutter */}
        <button
          type="button"
          className="w-20 h-20 rounded-full flex items-center justify-center"
          style={{
            border: "4px solid white",
            background: "rgba(255,255,255,0.2)",
          }}
          onClick={handleCapture}
          aria-label="Take photo"
        >
          <div className="w-16 h-16 rounded-full bg-white" />
        </button>

        {/* Flip camera */}
        <button
          type="button"
          className="w-14 h-14 rounded-full ios-glass flex items-center justify-center text-2xl"
          onClick={() => setFront(!front)}
          aria-label="Flip camera"
        >
          🔄
        </button>
      </div>
    </div>
  );
}
