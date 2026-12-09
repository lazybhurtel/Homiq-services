// BACKEND INTEGRATION POINT.
// Set VITE_API_BASE_URL (see .env.example) to a server that accepts these routes:
//   POST /service-requests   JSON
//   POST /applications       multipart/form-data (includes optional "resume" file)
//   POST /contact            JSON
// Until it is set, nothing is sent and the UI says so ("demo mode").
const BASE = import.meta.env.VITE_API_BASE_URL;

export const backendConnected = Boolean(BASE);

export async function submitForm(route, values) {
  if (!BASE) {
    await new Promise((r) => setTimeout(r, 700));
    return { ok: true, demo: true };
  }
  const hasFile = Object.values(values).some((v) => v instanceof File);
  let init;
  if (hasFile) {
    const body = new FormData();
    Object.entries(values).forEach(([k, v]) => v != null && body.append(k, v));
    init = { method: 'POST', body };
  } else {
    init = { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) };
  }
  const res = await fetch(`${BASE}${route}`, init);
  if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
  return { ok: true, demo: false };
}
