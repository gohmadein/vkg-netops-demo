const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export const art = (name: string): string => `${BASE}/art/${name}.webp`;
