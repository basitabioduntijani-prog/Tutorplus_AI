import axios from "axios";

// ---------------- CONFIG & CLIENT SETUP ----------------
const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";
const TOKEN_KEY = "authToken"; // Key for storing the token in local storage

const api = axios.create({
  baseURL: API_BASE,
});

// ---------------- TOKEN MANAGEMENT HELPERS ----------------

/**
 * Saves the received token to local storage.
 * @param {string} token - The access token.
 */
export const saveToken = (token) => {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  }
};

/**
 * Retrieves the token from local storage.
 * @returns {string | null} - The access token or null if not found.
 */
export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

/**
 * Removes the token from local storage (for logout).
 */
export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY);
};

// ---------------- AXIOS INTERCEPTORS ----------------

// 1. Request Interceptor: Attach the Authorization header for all requests
api.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 2. Response Interceptor: Standardized error handling and token cleanup
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const err = error.response?.data || { message: "An error occurred" };
    
    // If the server returns 401 (Unauthorized), remove the invalid token locally
    if (error.response?.status === 401) {
      removeToken();
    }
    
    return Promise.reject(err);
  }
);

// ---------------- AUTHENTICATION API FUNCTIONS ----------------

/**
 * Registers a new user with the system.
 * @param {object} payload - User registration data (e.g., email, password).
 */
export const registerUser = async (payload) => {
  const response = await api.post("/api/auth/register", payload);
  return response.data;
};

/**
 * Logs in a user and saves the returned access token.
 * @param {object} payload - User login credentials.
 */
export const loginUser = async (payload) => {
  const response = await api.post("/api/auth/login", payload);
  
  // Assuming the response data contains the token as 'token'
  const token = response.data.token;
  saveToken(token);
  
  return response.data;
};

/**
 * Verifies the validity of the currently stored access token.
 * Token is automatically attached by the request interceptor.
 */
export const verifyToken = async () => {
  const response = await api.post("/api/auth/verify-token"); 
  return response.data;
};

/**
 * Logs out the user on the server and clears the local token.
 */
export const logoutUser = async () => {
  try {
    const response = await api.post("/api/auth/logout");
    removeToken(); 
    return response.data;
  } catch (err) {
    // Clear token even if server request fails to prevent stale tokens
    removeToken();
    throw err;
  }
};

// ---------------- TUTORING API FUNCTIONS ----------------

/**
 * Uploads an audio file and optional query parameters to the voice processing endpoint.
 * Requires multipart/form-data.
 *
 * @param {File} audioFile - The audio file object.
 * @param {string} [subject] - Optional subject (Query parameter).
 * @param {string} [language='en'] - Optional language code (Query parameter).
 * @returns {Promise<any>} The response data from the server.
 */
export const processVoiceQuery = async (audioFile, subject, language = 'en') => {
  const formData = new FormData();
  formData.append('file', audioFile, audioFile.name); 

  const params = new URLSearchParams();
  if (subject) {
      params.append('subject', subject);
  }
  if (language) {
      params.append('language', language);
  }

  const url = `/api/tutor/process-voice-query?${params.toString()}`;

  const response = await api.post(url, formData);
  return response.data;
};


/**
 * Generates multiple choice questions based on criteria (JSON payload).
 *
 * @param {object} payload - The criteria for generating MCQs.
 * @param {string} payload.subject - Subject name.
 * @param {string} payload.topic - Specific topic.
 * @param {number} payload.number_of_questions - Number of questions (1-20).
 * @param {string} payload.difficulty - Difficulty level.
 * @param {string} payload.language - Language code.
 * @returns {Promise<any>} The response data containing the generated questions.
 */
export const generateMCQ = async (payload) => {
  const response = await api.post("/api/tutor/generate-mcq", payload);
  return response.data;
};


/**
 * Asks the tutor a question to receive a curriculum-based answer (JSON payload).
 *
 * @param {object} payload - The question and context.
 * @param {string} payload.query - The question (0-2000 characters).
 * @param {string} payload.subject - Subject of the question.
 * @param {string} [payload.topic] - Specific topic (optional).
 * @param {string} payload.language - Language code.
 * @returns {Promise<object>} The response data with response_text, response_audio_uri, and sources.
 */
export const askTutor = async (payload) => {
  const response = await api.post("/api/tutor/ask", payload);
  return response.data;
};