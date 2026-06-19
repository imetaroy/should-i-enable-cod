export function trackEvent(name: string, properties?: Record<string, any>) {
  if (typeof window !== 'undefined') {
    // Standard mock console logger for analytics tracking
    console.log(`[Analytics Event] "${name}":`, properties);
    
    // Support custom window array if user has an external analytics script loaded
    const anyWin = window as any;
    if (!anyWin.trackedEvents) {
      anyWin.trackedEvents = [];
    }
    anyWin.trackedEvents.push({ name, properties, timestamp: new Date().toISOString() });
  }
}
