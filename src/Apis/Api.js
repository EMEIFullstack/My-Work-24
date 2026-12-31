const API_BASE = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

export const apiGet = async (path, { signal } = {}) => {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const res = await fetch(`${API_BASE}${normalizedPath}`, { signal });
  if (!res.ok) {
    throw new Error(`Request failed (${res.status}): ${normalizedPath}`);
  }
  return res.json();
};

export const fetchBanners = (opts) => apiGet("/api/banner/", opts);
export const fetchNews = (opts) => apiGet("/api/news/all", opts);
export const fetchCompanies = (opts) => apiGet("/api/companies/", opts);
export const fetchHowItWorks = (opts) => apiGet("/api/how-it-works", opts);
export const fetchFaqs = (opts) => apiGet("/api/faqs", opts);

export const getNews = fetchNews;