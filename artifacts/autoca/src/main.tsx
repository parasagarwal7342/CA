import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import apiClient from "./lib/apiClient";
import App from "./App";
import "./index.css";

// Override the customFetch implementation to use our configured axios instance
const originalFetch = window.fetch;
window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
  if (typeof input === 'string' && input.startsWith('/api')) {
    try {
      const response = await apiClient.request({
        url: input,
        method: init?.method || 'GET',
        data: init?.body,
        headers: init?.headers as Record<string, string>,
      });
      return new Response(JSON.stringify(response.data), {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers as any,
      });
    } catch (error: any) {
      if (error.response) {
        return new Response(JSON.stringify(error.response.data), {
          status: error.response.status,
          statusText: error.response.statusText,
          headers: error.response.headers as any,
        });
      }
      throw error;
    }
  }
  return originalFetch(input, init);
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);