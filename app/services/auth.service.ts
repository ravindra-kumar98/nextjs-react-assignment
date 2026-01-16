import { LoginPayload } from "../store/auth/auth.types";


export async function loginService(payload: LoginPayload) {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message || "Login failed");
  }

  return res.json();
}

export async function logoutService() {
  await fetch("/api/auth/logout", { method: "POST" });
}
