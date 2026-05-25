import Image from "next/image";
import React from "react";

export default function SplashScreen() {
  return (
    <div className="splash-screen">
      <style jsx>{`
        .splash-screen {
          position: fixed;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--background);
          z-index: 50;
        }
        .splash-logo {
          width: 180px;
          height: auto;
          animation: splashAnim 3s ease-in-out forwards;
        }
        @keyframes splashAnim {
          0% {
            transform: scale(0.5);
            opacity: 0;
          }
          30% {
            transform: scale(1.2);
            opacity: 1;
          }
          70% {
            transform: scale(1);
            opacity: 1;
          }
          100% {
            transform: scale(0.9);
            opacity: 0;
          }
        }
      `}</style>
      <Image src="/logo.png" alt="Gantabya Travels Logo" width={180} height={60} className="splash-logo" priority unoptimized />
    </div>
  );
}
