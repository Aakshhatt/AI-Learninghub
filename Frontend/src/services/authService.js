import request, { setToken, clearToken } from "./api";

export const registerUser = async ({ name, email, password }) => {
  const data = await request("/auth/register", {
    method: "POST",
    body: { name, email, password },
    auth: false,
  });

  setToken(data.token);
  return data.user;
};

export const loginUser = async ({ email, password }) => {
  const data = await request("/auth/login", {
    method: "POST",
    body: { email, password },
    auth: false,
  });

  setToken(data.token);
  return data.user;
};

export const fetchCurrentUser = async () => {
  const data = await request("/auth/me");
  return data.user;
};

export const logoutUser = () => {
  clearToken();
};

// Returns { message, resetLink? } — resetLink is only present because this
// project has no email service configured yet (see Backend/routes/auth.js).
export const requestPasswordReset = async (email) => {
  return request("/auth/forgot-password", {
    method: "POST",
    body: { email },
    auth: false,
  });
};

export const resetPassword = async ({ token, newPassword }) => {
  return request("/auth/reset-password", {
    method: "POST",
    body: { token, newPassword },
    auth: false,
  });
};
