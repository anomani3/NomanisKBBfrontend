import axios from "axios";

const API_URL = "http://localhost:8081/api/auth";

export const loginUser = async (email, password) => {
  try {
    const response = await axios.post(
      `${API_URL}/login`,
      { email, password },
      {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      }
    );

    return response.data; // { message, name }
  } catch (error) {
    console.error("Login error:", error);
    return error.response?.data || { message: "Network Error" };
  }
};

export const registerUser = async (name, email, password) => {
  try {
    const response = await axios.post(
      `${API_URL}/register`,
      { name, email, password },
      {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      }
    );

    return response.data;
  } catch (error) {
    console.error("Signup error:", error);
    return error.response?.data || { message: "Network Error" };
  }
};
