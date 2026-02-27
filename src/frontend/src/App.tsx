import { Toaster } from "@/components/ui/sonner";
import { PhoneSimulator } from "./components/iphone/PhoneSimulator";

export default function App() {
  const currentYear = new Date().getFullYear();

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center"
      style={{
        background:
          "radial-gradient(ellipse at center, #0f0a1e 0%, #06040f 60%, #000 100%)",
      }}
    >
      {/* Desktop: Phone frame */}
      <div className="hidden md:flex flex-col items-center gap-8 py-10">
        {/* Title */}
        <div className="text-center">
          <h1
            className="text-white font-display text-4xl font-bold mb-1"
            style={{ letterSpacing: "-0.04em" }}
          >
            iPhone 16 Pro
          </h1>
          <p className="text-white opacity-40 text-sm font-medium tracking-wide">
            iOS Simulator • Black Titanium
          </p>
        </div>

        {/* Phone frame */}
        <div className="phone-frame">
          <div className="phone-screen">
            <PhoneSimulator />
          </div>
        </div>

        {/* Footer */}
        <p className="text-white opacity-20 text-xs font-medium">
          © {currentYear}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="opacity-60 hover:opacity-100 transition-opacity underline"
          >
            caffeine.ai
          </a>
        </p>
      </div>

      {/* Mobile: Full screen */}
      <div className="md:hidden fixed inset-0" style={{ background: "#000" }}>
        <PhoneSimulator />
      </div>

      <Toaster />
    </div>
  );
}
