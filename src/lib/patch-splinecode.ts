/** Patch msgpack string literals inside a .splinecode file. */
function encodeMsgpackString(value: string): Uint8Array {
  const bytes = new TextEncoder().encode(value);
  if (bytes.length <= 31) {
    const out = new Uint8Array(1 + bytes.length);
    out[0] = 0xa0 | bytes.length;
    out.set(bytes, 1);
    return out;
  }
  if (bytes.length <= 255) {
    const out = new Uint8Array(2 + bytes.length);
    out[0] = 0xd9;
    out[1] = bytes.length;
    out.set(bytes, 2);
    return out;
  }
  const out = new Uint8Array(3 + bytes.length);
  out[0] = 0xda;
  out[1] = (bytes.length >> 8) & 0xff;
  out[2] = bytes.length & 0xff;
  out.set(bytes, 3);
  return out;
}

function matchesAt(data: Uint8Array, offset: number, needle: Uint8Array): boolean {
  if (offset + needle.length > data.length) return false;
  for (let i = 0; i < needle.length; i++) {
    if (data[offset + i] !== needle[i]) return false;
  }
  return true;
}

function replaceEncodedString(
  data: Uint8Array,
  from: string,
  to: string
): Uint8Array {
  if (from === to) return data;

  const fromBytes = new TextEncoder().encode(from);
  const toEncoded = encodeMsgpackString(to);
  const out: number[] = [];
  let i = 0;

  while (i < data.length) {
    let matched = false;

    // fixstr (len 0–31)
    if (fromBytes.length <= 31 && i + 1 + fromBytes.length <= data.length) {
      const tag = data[i];
      if (tag === (0xa0 | fromBytes.length) && matchesAt(data, i + 1, fromBytes)) {
        out.push(...toEncoded);
        i += 1 + fromBytes.length;
        matched = true;
      }
    }

    // str8
    if (
      !matched &&
      fromBytes.length <= 255 &&
      i + 2 + fromBytes.length <= data.length &&
      data[i] === 0xd9 &&
      data[i + 1] === fromBytes.length &&
      matchesAt(data, i + 2, fromBytes)
    ) {
      out.push(...toEncoded);
      i += 2 + fromBytes.length;
      matched = true;
    }

    // str16
    if (
      !matched &&
      i + 3 + fromBytes.length <= data.length &&
      data[i] === 0xda
    ) {
      const len = (data[i + 1] << 8) | data[i + 2];
      if (len === fromBytes.length && matchesAt(data, i + 3, fromBytes)) {
        out.push(...toEncoded);
        i += 3 + fromBytes.length;
        matched = true;
      }
    }

    if (!matched) {
      out.push(data[i]);
      i += 1;
    }
  }

  return new Uint8Array(out);
}

/** Returns a blob URL for a patched copy of the scene file. */
export async function loadPatchedSplineScene(
  scenePath: string,
  replacements: { from: string; to: string }[]
): Promise<string> {
  const res = await fetch(scenePath);
  if (!res.ok) throw new Error(`Failed to load Spline scene: ${scenePath}`);
  let bytes = new Uint8Array(await res.arrayBuffer());

  for (const { from, to } of replacements) {
    bytes = replaceEncodedString(bytes, from, to);
  }

  const blob = new Blob([bytes], { type: "application/octet-stream" });
  return URL.createObjectURL(blob);
}

/** Default R4X scene strings → edit via spline-hero-labels.ts */
export const R4X_SCENE_ORIGINALS = {
  badge: "R4X",
  message: "You are 100% my \nfavorite human today",
  tracking: "TRACKING...",
  hashtag: "#splinehackaton",
  statusMessage: "Initiating emotional response",
} as const;
