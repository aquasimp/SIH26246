/** Server-side API proxy. Callers use synthetic fixtures if FastAPI is unavailable. */
export async function proxyToBackend(endpointAndQuery: string, options?: RequestInit) {
  const baseUrl = process.env.KAUSHAL_API_URL || 'http://127.0.0.1:8000';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 1200);
  try {

    const backendUrl = `${baseUrl.replace(/\/$/, '')}${endpointAndQuery}`;
    const response = await fetch(backendUrl, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(options?.headers || {})
      }
    });

    if (response.ok) {
      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('text/csv')) {
        const textData = await response.text();
        return { success: true, isText: true, data: textData };
      }
      const jsonData = await response.json();
      return { success: true, isText: false, data: jsonData };
    }
  } catch (err) {
    // Backend offline or timeout -> use local deterministic fallback
  } finally {
    clearTimeout(timeout);
  }

  return { success: false, isText: false, data: null };
}
