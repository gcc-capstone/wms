// Some API/mock labels contain literal JSON escapes after JSON parsing.
// Decode only Unicode escapes and escaped slashes, preserving paths and newlines.
export function displayText(value: string): string {
  return value.replace(/\\u([0-9a-f]{4})|\\\//gi, (_match, hex: string | undefined) =>
    hex ? String.fromCharCode(parseInt(hex, 16)) : "/",
  );
}
