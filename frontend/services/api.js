const BASE_URL = "http://10.100.1.12:5000";

const request = async (path, options = {}) => {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  if (!response.ok) {
    const errorPayload = await response.json().catch(() => ({}));
    throw new Error(errorPayload.error || "Something went wrong");
  }
  return response.json();
};

export const api = {
  analyzeLocation: (destination) =>
    request("/analyze-location", {
      method: "POST",
      body: JSON.stringify({ destination })
    }),
  getRecommendations: (zoneType) => request(`/get-recommendations?zoneType=${zoneType}`),
  getNavigationData: () => request("/get-navigation-data"),
  submitFeedback: (zone, success) =>
    request("/submit-feedback", {
      method: "POST",
      body: JSON.stringify({ zone, success })
    }),
  voiceQuery: (query) =>
    request("/voice-query", {
      method: "POST",
      body: JSON.stringify({ query })
    })
};
