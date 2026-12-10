export type AnalyticsWindow = Window & { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[]; habitareAnalyticsAllowed?: boolean };
export function trackAnalytics(event: string, parameters: Record<string, string | number | undefined> = {}) {
  const analytics = window as AnalyticsWindow;
  if (!analytics.habitareAnalyticsAllowed || typeof analytics.gtag !== 'function') return;
  analytics.gtag('event', event, { ...parameters, page_location: location.origin + location.pathname });
}

export { trackAnalytics as trackBook };
