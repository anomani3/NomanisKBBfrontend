import axios from "axios";

const BASE_URL = "http://localhost:8081/api/auth";

/**
 * Register - returns string message or throws
 */
export const registerUser = async (name, email, password) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/register`,
      { name, email, password },
      { headers: { "Content-Type": "application/json" } }
    );
    // backend returns { message: "..."}
    return response.data?.message || "User registered successfully!";
  } catch (error) {
    // backend error
    if (error.response && error.response.data && error.response.data.message) {
      return error.response.data.message;
    }
    throw error;
  }
};

/**
 * Login - returns object { message, token } or message string
 */
export const loginUser = async (email, password) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/login`,
      { email, password },
      { headers: { "Content-Type": "application/json" } }
    );
    // If backend responds with { message, token }
    if (response.data && (response.data.token || response.data.message)) {
      return response.data;
    }
    // fallback in case backend returns plain string
    return response.data;
  } catch (error) {
    if (error.response && error.response.data && error.response.data.message) {
      return { message: error.response.data.message };
    }
    throw error;
  }
};
