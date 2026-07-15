// composables/useHttp.js
export const useHttp = () => {
  // Get base URL from runtime config
  const config = useRuntimeConfig();
  const baseURL = config.public.apiBase || "";

  /**
   * Generic request function
   */
  const request = (endpoint, options = {}) => {
    const {
      method = "GET",
      params = {},
      body = null,
      headers = {},
      key = null,
    } = options;

    const cacheKey = key || endpoint + JSON.stringify({ method, params, body });

    // Prepend base URL
    const url = endpoint.startsWith("http") ? endpoint : baseURL + endpoint;

    return useFetch(url, {
      method,
      params,
      body,
      headers,
      key: cacheKey,
    });
  };

  const get = (endpoint, params = {}, headers = {}) =>
    request(endpoint, { method: "GET", params, headers });

  const post = (endpoint, body = {}, headers = {}) =>
    request(endpoint, { method: "POST", body, headers });

  const put = (endpoint, body = {}, headers = {}) =>
    request(endpoint, { method: "PUT", body, headers });

  const del = (endpoint, params = {}, headers = {}) =>
    request(endpoint, { method: "DELETE", params, headers });

  return { request, get, post, put, del };
};
