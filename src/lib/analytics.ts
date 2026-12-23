declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
  }
}

/**
 * Send a tab view to Google Tag Manager.
 *
 * The GTM container is loaded in index.html. Use a "Custom Event" trigger
 * (event name: tab_view) to forward this to GA4 as a GA4 Event tag.
 */
export function trackTabView(tabId: string, tabLabel: string): void {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({
    event: 'tab_view',
    tab_id: tabId,
    tab_label: tabLabel,
  })
}
