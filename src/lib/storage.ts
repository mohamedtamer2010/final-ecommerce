export const load = <T>(key: string, fallback: T): T => {
  try {
    const raw = typeof window !== "undefined" ? localStorage.getItem(key) : null;
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

export const save = (key: string, value: unknown): void => {
  if (typeof window !== "undefined") localStorage.setItem(key, JSON.stringify(value));
};

export const drop = (...keys: string[]): void => {
  if (typeof window !== "undefined") keys.forEach((key) => localStorage.removeItem(key));
};
