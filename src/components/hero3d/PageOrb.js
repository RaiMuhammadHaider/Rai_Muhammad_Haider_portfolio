import React, { Suspense } from "react";
import "./PageOrb.css";

// Lazily loads one Three.js shape per page, behind the page content.
const HeroOrb = React.lazy(() => import("./HeroOrb"));

export default function PageOrb({ variant = "orb" }) {
  return (
    <div className={`page-orb page-orb--${variant}`} aria-hidden="true">
      <Suspense fallback={null}>
        <HeroOrb variant={variant} />
      </Suspense>
    </div>
  );
}
