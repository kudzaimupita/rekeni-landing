/** Canvas filters — dunes only; bot stays fully transparent over the hero bg. */
export const splineSceneClass = {
  dunes:
    "h-full w-full [&_canvas]:!bg-transparent dark:[&_canvas]:brightness-[0.42] dark:[&_canvas]:saturate-[0.6] dark:[&_canvas]:contrast-[1.1]",
} as const;
