"use client";

import { useEffect, useState } from "react";

declare global {
  interface Window {
    Featurebase?: {
      boot: (config: { id: string }) => void;
    };
  }
}

export function FeaturebaseWidget() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const featurebaseId = process.env.NEXT_PUBLIC_FEATUREBASE_ID;

    if (!featurebaseId) {
      return;
    }

    // Check if script is already loaded
    const existingScript = document.querySelector(
      'script[src="https://cdn.featurebase.app/js/featurebase.js"]'
    );

    if (existingScript) {
      // Script already exists, just boot if Featurebase is available
      if (window.Featurebase) {
        window.Featurebase.boot({ id: featurebaseId });
      }
      return;
    }

    // Load Featurebase script
    const script = document.createElement("script");
    script.src = "https://cdn.featurebase.app/js/featurebase.js";
    script.async = true;
    script.onload = () => {
      if (window.Featurebase) {
        window.Featurebase.boot({ id: featurebaseId });
      }
    };
    document.body.appendChild(script);

    return () => {
      // Cleanup
      const scriptToRemove = document.querySelector(
        'script[src="https://cdn.featurebase.app/js/featurebase.js"]'
      );
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [mounted]);

  // Return null during SSR to avoid hydration mismatch
  if (!mounted) {
    return null;
  }

  return null;
}

