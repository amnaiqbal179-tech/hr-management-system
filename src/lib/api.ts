// Yeh function automatically localStorage se token utha kar headers mein laga deta hai
export async function fetchWithAuth(url: string, options: RequestInit = {}) {
  const token = localStorage.getItem('hr_token');

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  // Agar token expire ho ya unauthorized ho, toh user ko automatically login par bhej do
  if (response.status === 401) {
    localStorage.removeItem('hr_token');
    localStorage.removeItem('hr_user');
    window.location.href = '/login';
  }

  return response;
}