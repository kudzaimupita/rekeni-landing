"use client";

import { Suspense, lazy } from "react";

const Spline = lazy(() => import("@splinetool/react-spline"));

interface InteractiveSceneProps {
    /** Spline scene URL - get this from Spline export */
    sceneUrl?: string;
    className?: string;
}

export function InteractiveScene({
    // Fluid/liquid morphing blob - dark, interactive
    sceneUrl = "https://prod.spline.design/hVmqRMYpLSvGfrVl/scene.splinecode",
    className = "",
}: InteractiveSceneProps) {
    return (
        <div className={`w-full h-full ${className}`}>
            <Suspense
                fallback={
                    <div className="w-full h-full flex items-center justify-center bg-transparent">
                        <div className="w-8 h-8 border-2 border-zinc-700 border-t-zinc-400 rounded-full animate-spin" />
                    </div>
                }
            >
                <Spline
                    scene={sceneUrl}
                    style={{
                        width: "100%",
                        height: "100%",
                        background: "transparent",
                    }}
                />
            </Suspense>
        </div>
    );
}

export default InteractiveScene;
