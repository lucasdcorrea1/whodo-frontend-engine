export function getPublicEnv() {
  if (typeof window !== "undefined" && (window as any).__ENV) {
    return (window as any).__ENV;
  }
  return { NEXT_PUBLIC_SHOP_NAME: process.env.NEXT_PUBLIC_SHOP_NAME };
}
