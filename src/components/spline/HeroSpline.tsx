"use client";

import {
  R4X_SCENE_ORIGINALS,
  loadPatchedSplineScene,
} from "@/lib/patch-splinecode";
import {
  heroSplineLabels,
  heroSplineObjectLabels,
} from "@/lib/spline-hero-labels";
import type { Application } from "@splinetool/runtime";
import { Suspense, lazy, useEffect, useMemo, useState } from "react";

const Spline = lazy(() => import("@splinetool/react-spline"));

const R4X_SCENE_PATH = "/models/r4x-bot.splinecode";

function readObjectText(obj: {
  text?: string;
  data?: { geometry?: { text?: { textValue?: string } } };
}): string | undefined {
  if (typeof obj.text === "string") return obj.text;
  return obj.data?.geometry?.text?.textValue;
}

function writeObjectText(
  obj: {
    text?: string;
    data?: { geometry?: { text?: { textValue?: string } } };
  },
  value: string
) {
  if (typeof obj.text === "string") {
    obj.text = value;
  }
  const textNode = obj.data?.geometry?.text;
  if (textNode && textNode.textValue !== undefined) {
    textNode.textValue = value;
  }
}

function cleanHeroScene(app: Application) {
  app.setBackgroundColor("transparent");

  for (const obj of app.getAllObjects()) {
    if (obj.name === "Floor") {
      obj.hide();
    }
  }
}

function tryRuntimeTextOverride(app: Application) {
  const stale =
    /splinehack|#spline|^R4X$|^TRACKING\.\.\.$|^Initiating emotional response$/i;

  for (const obj of app.getAllObjects()) {
    const anyObj = obj as typeof obj & {
      text?: string;
      data?: { geometry?: { text?: { textValue?: string } } };
      hide?: () => void;
    };

    const key = heroSplineObjectLabels[obj.name];
    if (key) {
      const value = heroSplineLabels[key];
      if (value) writeObjectText(anyObj, value);
      else anyObj.hide?.();
      continue;
    }

    const current = readObjectText(anyObj);
    if (typeof current === "string" && stale.test(current.trim())) {
      anyObj.hide?.();
    }
  }
}

/** [R4X Bot](https://app.spline.design/community/file/d0396b67-8ed8-4bf7-9c8f-7db883e1fd4f) */
export function HeroSpline({ className = "" }: { className?: string }) {
  const replacements = useMemo(
    () =>
      (
        [
          ["badge", R4X_SCENE_ORIGINALS.badge, heroSplineLabels.badge],
          ["message", R4X_SCENE_ORIGINALS.message, heroSplineLabels.message],
          ["tracking", R4X_SCENE_ORIGINALS.tracking, heroSplineLabels.tracking],
          ["hashtag", R4X_SCENE_ORIGINALS.hashtag, heroSplineLabels.hashtag],
          [
            "statusMessage",
            R4X_SCENE_ORIGINALS.statusMessage,
            heroSplineLabels.statusMessage,
          ],
        ] as const
      ).map(([, from, to]) => ({ from, to })),
    []
  );

  const [sceneUrl, setSceneUrl] = useState<string | null>(null);

  useEffect(() => {
    let revoked: string | null = null;
    let cancelled = false;

    loadPatchedSplineScene(R4X_SCENE_PATH, replacements)
      .then((url) => {
        if (cancelled) {
          URL.revokeObjectURL(url);
          return;
        }
        revoked = url;
        setSceneUrl(url);
      })
      .catch(console.error);

    return () => {
      cancelled = true;
      if (revoked) URL.revokeObjectURL(revoked);
    };
  }, [replacements]);

  const onLoad = (app: Application) => {
    cleanHeroScene(app);
    tryRuntimeTextOverride(app);
  };

  return (
    <div className={`relative w-full h-full overflow-hidden bg-transparent ${className}`}>
      {!sceneUrl ? (
        <div className="absolute inset-0 flex items-center justify-center bg-transparent">
          <div className="size-8 rounded-full border-2 border-border border-t-emerald-500/80 animate-spin" />
        </div>
      ) : (
        <Suspense
          fallback={
            <div className="absolute inset-0 flex items-center justify-center bg-transparent">
              <div className="size-8 rounded-full border-2 border-border border-t-emerald-500/80 animate-spin" />
            </div>
          }
        >
          <Spline
            scene={sceneUrl}
            onLoad={onLoad}
            className="size-full !bg-transparent [&>div]:size-full [&>div]:!bg-transparent [&_canvas]:block [&_canvas]:size-full [&_canvas]:!bg-transparent"
            style={{
              width: "100%",
              height: "100%",
              background: "transparent",
            }}
          />
        </Suspense>
      )}
    </div>
  );
}

export default HeroSpline;
