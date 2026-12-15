import { onCLS, onINP, onLCP, onFCP, onTTFB }
  from 'https://unpkg.com/web-vitals@5?module';

const ENDPOINT = 'https://reportd.natwelch.com/analytics/postmortems';

function send(metric) {
  try {
    const body = JSON.stringify(metric);
    if (navigator.sendBeacon) {
      if (navigator.sendBeacon(ENDPOINT, body)) return;
    }
    fetch(ENDPOINT, { body, method: 'POST', keepalive: true, mode: 'no-cors' });
  } catch (_) { /* analytics failures must never break the page */ }
}

onCLS(send);
onFCP(send);
onINP(send);
onLCP(send);
onTTFB(send);
