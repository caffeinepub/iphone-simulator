export interface AppData {
  id: string;
  name: string;
  icon: string;
  bgColor: string;
  bgGradient?: string;
}

interface AppIconProps {
  app: AppData;
  onOpen: (app: AppData) => void;
  wiggling: boolean;
  showDelete: boolean;
  onDelete?: () => void;
  size?: "normal" | "dock";
}

export function AppIcon({
  app,
  onOpen,
  wiggling,
  showDelete,
  onDelete,
  size = "normal",
}: AppIconProps) {
  const iconSize = size === "dock" ? "62px" : "58px";
  const fontSize = size === "dock" ? "26px" : "24px";

  return (
    <div
      className="flex flex-col items-center gap-1 relative"
      style={{
        animation: wiggling ? "wiggle 0.2s ease-in-out infinite" : undefined,
      }}
    >
      {/* Delete badge */}
      {showDelete && onDelete && (
        <button
          type="button"
          className="delete-badge absolute -top-1 -left-1 z-10 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-white"
          style={{ fontSize: "12px", lineHeight: 1 }}
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
        >
          ✕
        </button>
      )}

      {/* Icon */}
      <button
        type="button"
        className="app-icon flex items-center justify-center active:opacity-70"
        style={{
          width: iconSize,
          height: iconSize,
          background: app.bgGradient || app.bgColor,
          fontSize: fontSize,
          border: "none",
          outline: "none",
          cursor: "pointer",
        }}
        onClick={() => onOpen(app)}
        aria-label={`Open ${app.name}`}
      >
        {app.icon}
      </button>

      {/* Label */}
      {size === "normal" && (
        <span
          className="text-white font-medium text-center leading-tight max-w-[64px] truncate"
          style={{
            fontSize: "10px",
            textShadow: "0 1px 4px rgba(0,0,0,0.5)",
          }}
        >
          {app.name}
        </span>
      )}
    </div>
  );
}
