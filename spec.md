# iPhone Simulator (Android ke liye)

## Current State
Naya project hai, koi existing code nahi.

## Requested Changes (Diff)

### Add
- iPhone-style home screen with app icons grid
- iPhone-style status bar (time, battery, signal icons)
- iPhone-style lock screen with time and date
- Swipe-to-unlock gesture simulation
- Home screen with default app icons (Phone, Messages, Camera, Safari, Settings, Music, Maps, Photos, etc.)
- App drawer with animated transitions
- Bottom dock with 4 main apps
- Dynamic Island or notch at top
- Simulated "open app" transitions
- Settings app simulation (basic)
- Messages app simulation (basic chat UI)

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Backend: Store user preferences, wallpaper choice, app arrangement
2. Frontend:
   - Lock screen component with clock and date
   - Swipe up to unlock animation
   - Home screen with iOS-style grid of app icons
   - Status bar with time, battery, WiFi icons
   - Dynamic Island notch simulation
   - Bottom dock
   - Basic app simulations (Settings, Messages)
   - Smooth iOS-like transitions and animations
