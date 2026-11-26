export const API_BASE = "http://localhost:8000";

export const endpoints = {
  auth: {
    login: () => `${API_BASE}/auth/login`,
    register: () => `${API_BASE}/auth/register`,
    me: () => `${API_BASE}/auth/me`,
  },
  trains: {
    list: () => `${API_BASE}/trains`,
    search: (params) => {
      const qs = new URLSearchParams(params).toString();
      return `${API_BASE}/trains?${qs}`;
    },
  },
  bookings: {
    create: (trainId, journeyDate, passengers) =>
      `${API_BASE}/bookings`,
    myBookings: () => `${API_BASE}/bookings/my`,
    pnrStatus: (pnr) => `${API_BASE}/bookings/pnr/${pnr}`,
  },
};

export const api = {
  get: async (url, headers = {}) => {
    const res = await fetch(url, { headers: { "Content-Type": "application/json", ...headers } });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || "Request failed");
    }
    return res.json();
  },

  post: async (url, body, headers = {}) => {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.detail || "Request failed");
    }
    return data;
  },

  put: async (url, body, headers = {}) => {
    const res = await fetch(url, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.detail || "Request failed");
    }
    return data;
  },

  delete: async (url, headers = {}) => {
    const res = await fetch(url, {
      method: "DELETE",
      headers: { "Content-Type": "application/json", ...headers },
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.detail || "Request failed");
    }
    return data;
  },
};