import { useEffect, useState } from "react";

export function StatusBar() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = time.getHours().toString().padStart(2, "0");
  const minutes = time.getMinutes().toString().padStart(2, "0");

  const barHeights = [3, 5, 7, 9];

  return (
    <div
      className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6"
      style={{ paddingTop: "14px", paddingBottom: "4px" }}
    >
      {/* Time */}
      <span
        className="text-white text-[15px] font-semibold status-time"
        style={{ letterSpacing: "-0.02em" }}
      >
        {hours}:{minutes}
      </span>

      {/* Dynamic Island placeholder space */}
      <div style={{ width: "126px" }} />

      {/* Right side icons */}
      <div className="flex items-center gap-[5px]">
        {/* Signal bars */}
        <div className="flex items-end gap-[2px]">
          {barHeights.map((h, i) => (
            <div
              key={h}
              className="w-[3px] rounded-sm"
              style={{
                height: `${h}px`,
                background: i < 3 ? "white" : "rgba(255,255,255,0.4)",
              }}
            />
          ))}
        </div>
        {/* WiFi */}
        <svg
          width="16"
          height="12"
          viewBox="0 0 24 18"
          fill="none"
          aria-label="WiFi connected"
          role="img"
        >
          <path d="M12 14a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" fill="white" />
          <path
            d="M7.5 10.5C8.9 9.1 10.4 8.3 12 8.3s3.1.8 4.5 2.2"
            stroke="white"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M4.5 7.5C6.5 5.5 9.2 4.3 12 4.3s5.5 1.2 7.5 3.2"
            stroke="white"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M1.5 4.5C4.1 1.9 7.9 0.3 12 0.3s7.9 1.6 10.5 4.2"
            stroke="white"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
        {/* Battery */}
        <div className="flex items-center gap-[1px]">
          <div
            className="border border-white rounded-[3px] flex items-center p-[1.5px]"
            style={{ width: "25px", height: "12px" }}
          >
            <div
              className="rounded-[1.5px]"
              style={{
                width: "80%",
                height: "100%",
                background: "white",
              }}
            />
          </div>
          <div
            className="rounded-r-[1px]"
            style={{
              width: "2px",
              height: "5px",
              background: "rgba(255,255,255,0.6)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
