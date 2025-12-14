// async-promise-async-await
export async function getObservations() {
  const res = await fetch("https://web-2.local.test/api/observations");
  if (!res.ok) {
    throw new Error("API error");
  }
  return res.json();
}

