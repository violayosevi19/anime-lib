// untuk encode teks biasa jadi format base64url
function base64urlEncode(input: string): string {
  return btoa(input).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

// balikin base64url jadi teks biasa
function base64urlDecode(input: string): string {
  const padLength = (4 - (input.length % 4)) % 4;
  const padded =
    input.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat(padLength);
  return atob(padded);
}

// untuk create token baru yang dipanggil ketika user "login"
export function createMockToken<T extends object>(
  payload: T,
  expiresInMs: number,
): string {
  const iat = Date.now();
  const exp = iat + expiresInMs;
  const header = base64urlEncode(JSON.stringify({ alg: "none", typ: "MOCK" }));
  const body = base64urlEncode(JSON.stringify({ ...payload, iat, exp }));
  return `${header}.${body}.mocksignature`;
}

//  baca isi token, balikin jadi object biasa lagi. Untuk kita tau "siapa yang lagi login" dari token yang tersimpan
export function decodeMockToken<T>(
  token: string,
): (T & { iat: number; exp: number }) | null {
  try {
    const [, body] = token.split(".");
    if (!body) return null;
    return JSON.parse(base64urlDecode(body));
  } catch {
    return null;
  }
}

//  untuk cek token itu masih valid atau expired . Dipakai buat apakah "user ini masih login atau habis sessionnya".
export function isTokenExpired(token: string): boolean {
  const payload = decodeMockToken(token);
  if (!payload) return true;
  return Date.now() >= payload.exp;
}
