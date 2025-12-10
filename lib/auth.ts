export interface User {
  name: string;
  email: string;
  role: string;
}

export const checkAuthStatus = async (): Promise<User | null> => {
  const token = localStorage.getItem("token");

  if (!token) {
    return null;
  }

  try {
    const response = await fetch("http://localhost:5000/api/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.ok) {
      return await response.json();
    } else {
      localStorage.removeItem("token");
      return null;
    }
  } catch (error) {
    console.error("Auth check failed:", error);
    localStorage.removeItem("token");
    return null;
  }
};

export const logout = () => {
  localStorage.removeItem("token");
  window.location.href = "/auth/login";
};
