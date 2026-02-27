import { useState } from "react";
import type { AppData } from "./AppIcon";
import { DynamicIsland } from "./DynamicIsland";
import { StatusBar } from "./StatusBar";
import { CameraApp } from "./apps/CameraApp";
import { ComingSoonApp } from "./apps/ComingSoonApp";
import { MessagesApp } from "./apps/MessagesApp";
import { PhoneApp } from "./apps/PhoneApp";
import { SettingsApp } from "./apps/SettingsApp";

interface AppModalProps {
  app: AppData;
  onClose: () => void;
}

export function AppModal({ app, onClose }: AppModalProps) {
  const [closing, setClosing] = useState(false);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => onClose(), 250);
  };

  const renderApp = () => {
    switch (app.id) {
      case "phone":
        return <PhoneApp />;
      case "messages":
        return <MessagesApp />;
      case "camera":
        return <CameraApp />;
      case "settings":
        return <SettingsApp />;
      default:
        return <ComingSoonApp app={app} />;
    }
  };

  return (
    <div
      className="absolute inset-0 z-50"
      style={{
        animation: closing
          ? "zoom-out 0.25s cubic-bezier(0.32,0.72,0,1) forwards"
          : "zoom-in 0.3s cubic-bezier(0.32,0.72,0,1) forwards",
      }}
    >
      {/* App content */}
      <div className="absolute inset-0 overflow-hidden">{renderApp()}</div>

      {/* Dynamic Island & Status Bar overlay for non-camera apps */}
      {app.id !== "camera" && (
        <>
          <DynamicIsland />
          <StatusBar />
        </>
      )}

      {/* Home indicator / close bar */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-center pb-2 pt-4 z-50">
        <button
          type="button"
          className="w-32 h-1.5 rounded-full"
          style={{ background: "rgba(255,255,255,0.4)" }}
          onClick={handleClose}
          aria-label="Close app"
        />
      </div>
    </div>
  );
}
