// lib/publicEnv.ts
export function getPublicEnv<T extends Record<string, string | undefined> = any>(): T {
  if (typeof window !== "undefined" && (window as any).__ENV) return (window as any).__ENV as T;
  // fallback para SSR (opcional)

  return {
    NEXT_PUBLIC_SHOP_NAME: process.env.NEXT_PUBLIC_SHOP_NAME,
  } as unknown as T;
}