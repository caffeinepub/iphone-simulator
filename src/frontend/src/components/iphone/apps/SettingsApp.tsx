import { useState } from "react";
import { useUpdateProfile } from "../../../hooks/useQueries";

interface SettingToggle {
  label: string;
  sublabel?: string;
  icon: string;
  iconBg: string;
  enabled: boolean;
}

export function SettingsApp() {
  const [profileName, setProfileName] = useState("iPhone User");
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(profileName);
  const updateProfile = useUpdateProfile();

  const [toggles, setToggles] = useState<SettingToggle[]>([
    {
      label: "Wi-Fi",
      sublabel: "Home_Network_5G",
      icon: "📶",
      iconBg: "#007AFF",
      enabled: true,
    },
    {
      label: "Bluetooth",
      sublabel: "On",
      icon: "🔵",
      iconBg: "#007AFF",
      enabled: true,
    },
    {
      label: "Mobile Data",
      sublabel: "",
      icon: "📡",
      iconBg: "#34C759",
      enabled: true,
    },
    {
      label: "Airplane Mode",
      sublabel: "",
      icon: "✈️",
      iconBg: "#FF9500",
      enabled: false,
    },
  ]);

  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [locationServices, setLocationServices] = useState(true);

  const handleSaveName = () => {
    setProfileName(tempName);
    setIsEditingName(false);
    updateProfile.mutate(tempName);
  };

  const toggleItem = (index: number) => {
    setToggles((prev) =>
      prev.map((t, i) => (i === index ? { ...t, enabled: !t.enabled } : t)),
    );
  };

  const Toggle = ({
    value,
    onChange,
  }: { value: boolean; onChange: () => void }) => (
    <button
      type="button"
      className="relative w-12 h-7 rounded-full transition-all duration-300 flex-shrink-0"
      style={{ background: value ? "#34C759" : "rgba(255,255,255,0.2)" }}
      onClick={onChange}
    >
      <span
        className="absolute top-0.5 w-6 h-6 rounded-full bg-white shadow-md transition-all duration-300"
        style={{ left: value ? "calc(100% - 1.625rem)" : "2px" }}
      />
    </button>
  );

  return (
    <div
      className="flex flex-col h-full overflow-y-auto scrollbar-hide"
      style={{ background: "#1c1c1e" }}
    >
      {/* Header */}
      <div className="px-5 pt-14 pb-4">
        <h1 className="text-white font-bold text-2xl">Settings</h1>
      </div>

      {/* Profile section */}
      <div
        className="mx-4 mb-4 rounded-2xl overflow-hidden"
        style={{ background: "#2c2c2e" }}
      >
        <div className="flex items-center gap-4 p-4">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
            style={{ background: "linear-gradient(135deg, #667eea, #764ba2)" }}
          >
            👤
          </div>
          {isEditingName ? (
            <div className="flex-1 flex flex-col gap-2">
              <input
                className="bg-white/10 rounded-lg px-3 py-1.5 text-white text-base outline-none"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  className="flex-1 bg-blue-500 rounded-lg py-1.5 text-white text-sm font-medium"
                  onClick={handleSaveName}
                >
                  {updateProfile.isPending ? "Saving..." : "Save"}
                </button>
                <button
                  type="button"
                  className="flex-1 bg-white/10 rounded-lg py-1.5 text-white text-sm"
                  onClick={() => {
                    setIsEditingName(false);
                    setTempName(profileName);
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1">
              <div className="text-white font-semibold text-lg">
                {profileName}
              </div>
              <div className="text-white opacity-40 text-sm">
                Apple ID, iCloud, Media & Purchases
              </div>
              <button
                type="button"
                className="text-blue-400 text-sm mt-1"
                onClick={() => {
                  setIsEditingName(true);
                  setTempName(profileName);
                }}
              >
                Edit name
              </button>
            </div>
          )}
          <span className="text-white opacity-30">›</span>
        </div>
      </div>

      {/* Connectivity */}
      <div
        className="mx-4 mb-4 rounded-2xl overflow-hidden"
        style={{ background: "#2c2c2e" }}
      >
        {toggles.map((item, i) => (
          <div
            key={item.label}
            className="flex items-center gap-3 px-4 py-3"
            style={{
              borderBottom:
                i < toggles.length - 1
                  ? "1px solid rgba(255,255,255,0.06)"
                  : undefined,
            }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-base flex-shrink-0"
              style={{ background: item.iconBg }}
            >
              {item.icon}
            </div>
            <div className="flex-1">
              <div className="text-white text-sm">{item.label}</div>
              {item.sublabel && (
                <div className="text-white opacity-40 text-xs">
                  {item.sublabel}
                </div>
              )}
            </div>
            <Toggle value={item.enabled} onChange={() => toggleItem(i)} />
          </div>
        ))}
      </div>

      {/* Appearance */}
      <div
        className="mx-4 mb-4 rounded-2xl overflow-hidden"
        style={{ background: "#2c2c2e" }}
      >
        <div
          className="flex items-center gap-3 px-4 py-3"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-base flex-shrink-0"
            style={{ background: "#636366" }}
          >
            🌙
          </div>
          <div className="flex-1 text-white text-sm">Dark Mode</div>
          <Toggle value={darkMode} onChange={() => setDarkMode(!darkMode)} />
        </div>
        <div
          className="flex items-center gap-3 px-4 py-3"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-base flex-shrink-0"
            style={{ background: "#FF3B30" }}
          >
            🔔
          </div>
          <div className="flex-1 text-white text-sm">Notifications</div>
          <Toggle
            value={notifications}
            onChange={() => setNotifications(!notifications)}
          />
        </div>
        <div className="flex items-center gap-3 px-4 py-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-base flex-shrink-0"
            style={{ background: "#34C759" }}
          >
            📍
          </div>
          <div className="flex-1 text-white text-sm">Location Services</div>
          <Toggle
            value={locationServices}
            onChange={() => setLocationServices(!locationServices)}
          />
        </div>
      </div>

      {/* More settings */}
      <div
        className="mx-4 mb-4 rounded-2xl overflow-hidden"
        style={{ background: "#2c2c2e" }}
      >
        {[
          { icon: "🔊", bg: "#FF3B30", label: "Sounds & Haptics" },
          { icon: "⏰", bg: "#636366", label: "Screen Time" },
          { icon: "🔒", bg: "#636366", label: "Face ID & Passcode" },
          { icon: "🔋", bg: "#34C759", label: "Battery" },
          { icon: "🔏", bg: "#007AFF", label: "Privacy & Security" },
        ].map((item, i, arr) => (
          <div
            key={item.label}
            className="flex items-center gap-3 px-4 py-3"
            style={{
              borderBottom:
                i < arr.length - 1
                  ? "1px solid rgba(255,255,255,0.06)"
                  : undefined,
            }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-base flex-shrink-0"
              style={{ background: item.bg }}
            >
              {item.icon}
            </div>
            <div className="flex-1 text-white text-sm">{item.label}</div>
            <span className="text-white opacity-30">›</span>
          </div>
        ))}
      </div>

      <div className="h-8" />
    </div>
  );
}
