export const getBaseURL = (() => {
  if (typeof window !== 'undefined') return window.location.host;

  return (
    process.env.NEXT_PUBLIC_VERCEL_URL || 'itsexpo-2024-fe-demo.vercel.app'
  );
})();
