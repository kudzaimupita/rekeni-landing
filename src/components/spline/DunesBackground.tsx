"use client";

import { splineSceneClass } from "@/lib/spline-theme";
import type { Application } from "@splinetool/runtime";
import { Suspense, lazy } from "react";

const Spline = lazy(() => import("@splinetool/react-spline"));

/** [Dunes](https://app.spline.design/community/file/c9219ccf-eb7c-453f-be0b-45382c292e8e) — animated displace plane. */
const DUNES_SCENE = "/models/dunes.splinecode";

export function DunesBackground({ className = "" }: { className?: string }) {
  const onLoad = (app: Application) => {
    app.setBackgroundColor("transparent");
  };

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <Suspense fallback={<div className="absolute inset-0 bg-background" />}>
        <div className={splineSceneClass.dunes}>
          <Spline
            scene={DUNES_SCENE}
            onLoad={onLoad}
            style={{
              width: "100%",
              height: "100%",
              background: "transparent",
            }}
          />
        </div>
      </Suspense>
    </div>
  );
}

export default DunesBackground;
