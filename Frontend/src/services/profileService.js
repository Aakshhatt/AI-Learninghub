import request from "./api";

export const getProfile = async () => {
  const data = await request("/profile");
  return data.profile;
};

export const updateProfile = async (updates) => {
  const data = await request("/profile", {
    method: "PUT",
    body: updates,
  });
  return data.profile;
};
