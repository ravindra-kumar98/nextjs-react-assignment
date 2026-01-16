import { LoginPayload } from "../store/auth/auth.types";

const DUMMY_JSON_BASE_URL = "https://dummyjson.com";

/**
 * Login using DummyJSON
 * NOTE:
 * DummyJSON expects `username`, not `email`
 */
export async function loginService(payload: LoginPayload) {
  const res = await fetch(`${DUMMY_JSON_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username: payload.email, // mapping email -> username
      password: payload.password,
    }),
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message || "Invalid credentials");
  }

  return res.json();
  /**
   * Example response:
   * {
   *   id,
   *   username,
   *   email,
   *   accessToken,
   *   refreshToken
   * }
   */
}

/**
 * DummyJSON has no logout endpoint.
 * Logout will be handled by:
   - clearing cookie (later)
   - clearing redux state
 */
export async function logoutService() {
  return Promise.resolve();
}
