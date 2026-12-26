
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';
// const API_BASE_URL = 'http://localhost:8080/api';


function getHeaders(requiresAuth) {
  const headers = {
    "Content-Type": "application/json",
  };

  if (requiresAuth) {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      throw new Error("Authentication required. Please login first.");
    }

    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

async function apiRequest(endpoint, options = {}, requiresAuth = false) {
  const config = {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  };

  if (requiresAuth) {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      throw new Error("Authentication required. Please log in first.");
    }
    config.headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

  // Read and parse the response body for both success and error states
  const text = await response.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }

  if (!response.ok) {
    // Extract the first field validation error if your API returns a validation map
    if (data?.validationErrors && typeof data.validationErrors === "object") {
      const firstFieldMessage = Object.values(data.validationErrors)[0];
      const validationError = new Error(
        firstFieldMessage || data.message || "Validation failed"
      );
      validationError.status = response.status;
      validationError.validationErrors = data.validationErrors;
      throw validationError;
    }

    // Extract standard backend error message fields
    const errorMessage =
      data?.message ||
      data?.error ||
      `Request failed with status ${response.status}`;

    const error = new Error(errorMessage);
    error.status = response.status;
    throw error;
  }

  return data;
}



export async function registerUser(formdata) {
  return apiRequest(
    "/auth/register", { method: "POST", body: JSON.stringify(formdata) }, false // No token required
  );
}

export async function loginUser(formdata) {
  return apiRequest(
    "/auth/login",
    {
      method: "POST",
      body: JSON.stringify(formdata),
    },
    false // No token required
  );
}

// Backend mood -> Existing frontend mood
function mapMoodFromBackend(mood) {
  return mood.charAt(0) + mood.slice(1).toLowerCase();
}

// Existing frontend mood -> Backend mood
function mapMoodToBackend(mood) {
  return mood.toUpperCase();
}

function mapEntry(entry) {
  return {
    id: String(entry.id),
    title: entry.title,
    content: entry.content,
    mood: mapMoodFromBackend(entry.mood),
    date: entry.createdAt,
    updatedAt: entry.updatedAt,
    favourite: entry.favourite,
    photos: entry.photos || [],
  };
}

// GET all diary entries
export async function getEntries() {
  const data = await apiRequest("/diary", {}, true);

  return data
    .map(mapEntry)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

// CREATE or UPDATE diary entry
export async function saveEntry(entry) {

  const payload = {
    title: entry.title,
    content: entry.content,
    mood: mapMoodToBackend(entry.mood),
    favourite: entry.favourite,
  };


  const isUpdate =
    entry.id &&
    /^\d+$/.test(String(entry.id));

  if (isUpdate) {
    return apiRequest(`/diary/${entry.id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    }, true);
  }


  return apiRequest("/diary", {
    method: "POST",
    body: JSON.stringify(payload),
  }, true);
}


export async function toggleFavourites(id) {
  return apiRequest(`/diary/${id}/favourite`, { method: "PATCH" }, true);
}

// DELETE diary entry
export async function deleteEntry(id) {
  return apiRequest(`/diary/${id}`, {
    method: "DELETE",
  }, true);
}

export async function getByMood(mood) {
  return apiRequest(`/diary/mood/${mood}`, {}, true);
}


export async function getPhotos() {
  return apiRequest(`/photos`, {}, true);
}

export async function videoFromApi() {
  return apiRequest(`/videos/all`, {}, true);
}
