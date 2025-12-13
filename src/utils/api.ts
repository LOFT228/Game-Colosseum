// Helper function to get auth token
export function getAuthToken(): string | null {
  return localStorage.getItem('gamecolosseum_auth_token');
}

// Get backend URL from environment or use relative path
function getBackendUrl(): string {
  const envUrl = import.meta.env.VITE_BACKEND_URL;
  if (envUrl) {
    return envUrl;
  }
  // In production, use relative path if backend is on same domain
  // Otherwise, you'll need to set VITE_BACKEND_URL in Vercel
  return '';
}

// Helper function to make authenticated API requests
export async function authenticatedFetch(
  endpoint: string,
  options: RequestInit = {}
): Promise<Response> {
  const token = getAuthToken();
  const backendUrl = getBackendUrl();
  
  // If endpoint starts with http, use it as-is, otherwise prepend backend URL
  const url = endpoint.startsWith('http') ? endpoint : `${backendUrl}${endpoint}`;
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return fetch(url, {
    ...options,
    headers,
  });
}

