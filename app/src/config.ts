// React Native's own dev/prod flag — no import.meta (that's Vite-only).
// Proof slice points at the real deployed backend either way: hitting a
// local dev server from a physical device/Expo Go needs LAN-IP addressing,
// which adds networking noise that doesn't help prove the shared-code path.
// The same backend the website uses (Vercel). Railway runs a second copy with
// email switched off, so verification and reset emails never left from there.
export const API_BASE = "https://insyte-1-4.vercel.app";
