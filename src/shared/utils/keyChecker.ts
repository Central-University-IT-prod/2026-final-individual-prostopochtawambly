const cannot = new Set(["Tab", "Escape", "F5", "F12"]);

export function isForbidden(code: string) {
  return cannot.has(code);
}
export function coolPrettier(code: string | null) {
  if (!code) {
    return null;
  }
  if (code === "Space") {
    return "Space";
  }
  if (code.startsWith("Key")) {
    return code.slice(3);
  }
  if (code.startsWith("Digit")) {
    return code.slice(5);
  }
  if (code.startsWith("Numpad")) {
    return code.replace("Numpad", "Num");
  }
  return code;
}

export function isAlreadyUsed(code: string, codes: Array<string | null>) {
  return codes.some((cod) => cod === code);
}
