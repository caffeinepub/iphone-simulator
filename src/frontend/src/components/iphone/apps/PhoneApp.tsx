import { useState } from "react";

export function PhoneApp() {
  const [dialValue, setDialValue] = useState("");

  const keys = [
    { digit: "1", sub: "" },
    { digit: "2", sub: "ABC" },
    { digit: "3", sub: "DEF" },
    { digit: "4", sub: "GHI" },
    { digit: "5", sub: "JKL" },
    { digit: "6", sub: "MNO" },
    { digit: "7", sub: "PQRS" },
    { digit: "8", sub: "TUV" },
    { digit: "9", sub: "WXYZ" },
    { digit: "*", sub: "" },
    { digit: "0", sub: "+" },
    { digit: "#", sub: "" },
  ];

  const handleKey = (digit: string) => {
    if (dialValue.length < 15) setDialValue((prev) => prev + digit);
  };

  const handleDelete = () => {
    setDialValue((prev) => prev.slice(0, -1));
  };

  const formatNumber = (val: string) => {
    if (val.length === 0) return "";
    if (val.length <= 3) return val;
    if (val.length <= 6) return `${val.slice(0, 3)}-${val.slice(3)}`;
    if (val.length <= 10)
      return `${val.slice(0, 3)}-${val.slice(3, 6)}-${val.slice(6)}`;
    return val;
  };

  return (
    <div
      className="flex flex-col h-full"
      style={{
        background: "linear-gradient(180deg, #1a1a1a 0%, #0d0d0d 100%)",
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 px-5 pt-16 pb-4">
        <div className="flex gap-3">
          {["Favorites", "Recents", "Contacts"].map((tab) => (
            <button
              type="button"
              key={tab}
              className="text-white text-[11px] opacity-50 font-medium"
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center flex-1 px-8">
        {/* Display */}
        <div className="w-full flex items-center justify-center mb-8 min-h-16 relative">
          <span
            className="text-white font-light tracking-wider"
            style={{ fontSize: dialValue.length > 10 ? "24px" : "36px" }}
          >
            {formatNumber(dialValue) || ""}
          </span>
          {dialValue.length > 0 && (
            <button
              type="button"
              className="absolute right-0 text-white opacity-60 p-2"
              onClick={handleDelete}
              aria-label="Delete digit"
            >
              ⌫
            </button>
          )}
        </div>

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-4 w-full mb-6">
          {keys.map(({ digit, sub }) => (
            <button
              type="button"
              key={digit}
              className="dial-key flex flex-col items-center justify-center mx-auto"
              onClick={() => handleKey(digit)}
              aria-label={digit}
            >
              <span
                className="text-white font-light"
                style={{ fontSize: "26px", lineHeight: 1.2 }}
              >
                {digit}
              </span>
              {sub && (
                <span
                  className="text-white opacity-60"
                  style={{ fontSize: "9px", letterSpacing: "0.12em" }}
                >
                  {sub}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Call button */}
        <button
          type="button"
          className="w-16 h-16 rounded-full flex items-center justify-center text-2xl"
          style={{
            background: "#34c759",
            boxShadow: "0 4px 20px rgba(52,199,89,0.5)",
          }}
          aria-label="Call"
        >
          📞
        </button>
      </div>

      {/* Bottom tabs */}
      <div
        className="flex justify-around items-center py-3 px-4"
        style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
      >
        {[
          { icon: "⭐", label: "Favorites" },
          { icon: "🕐", label: "Recents" },
          { icon: "👤", label: "Contacts" },
          { icon: "⌨️", label: "Keypad" },
          { icon: "📧", label: "Voicemail" },
        ].map(({ icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-1">
            <span style={{ fontSize: "20px" }}>{icon}</span>
            <span className="text-white opacity-50" style={{ fontSize: "9px" }}>
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
