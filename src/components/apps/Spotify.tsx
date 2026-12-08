import React from "react";
import { useStore } from "~/stores";

const SPOTIFY_PROFILE_URL = "https://open.spotify.com/user/31ekifty7gyu6twbnfdk7t3a2gqq";

export default function Spotify() {
  const dark = useStore((state) => state.dark);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "grid",
        placeItems: "center",
        overflow: "hidden",
        fontFamily:
          "'SF Pro Text', 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Inter', 'Helvetica Neue', sans-serif",
        background: dark
          ? "radial-gradient(circle at top, #243b2b 0%, #111 56%)"
          : "radial-gradient(circle at top, #dff5e5 0%, #f7f7f7 58%)",
      }}
    >
      <div
        style={{
          width: "min(440px, 86%)",
          padding: "34px 28px",
          textAlign: "center",
          borderRadius: "24px",
          color: dark ? "#fff" : "#111",
          background: dark ? "rgba(20,20,20,0.82)" : "rgba(255,255,255,0.86)",
          boxShadow: "0 18px 60px rgba(0,0,0,0.22)",
        }}
      >
        <div style={{ fontSize: "54px", lineHeight: 1, color: "#1db954" }}>●</div>
        <h1 style={{ margin: "18px 0 8px", fontSize: "26px", fontWeight: 700 }}>
          Priyanshu on Spotify
        </h1>
        <p style={{ margin: "0 0 24px", opacity: 0.68, fontSize: "15px" }}>
          Open my Spotify profile to listen and follow.
        </p>
        <a
          href={SPOTIFY_PROFILE_URL}
          target="_blank"
          rel="noreferrer"
          style={{
            display: "inline-flex",
            padding: "12px 22px",
            borderRadius: "999px",
            color: "#07130b",
            background: "#1db954",
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          Open Spotify profile
        </a>
      </div>
    </div>
  );
}