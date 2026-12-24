export const getStoreApiKey = () => {
  const params = new URLSearchParams(window.location.search);

  const keyFromUrl = params.get("key");

  if (keyFromUrl) {
    return keyFromUrl;
  }

  // Fallback from this iframe's own name
  const prefix = "ecommerce-store-";

  if (window.name.startsWith(prefix)) {
    return window.name.substring(prefix.length);
  }

  return null;
};

export const API_URL = "https://eco-api.wakeupsolution.in";