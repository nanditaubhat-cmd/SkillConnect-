// For local development, run the Express API on port 5000.
// Replace this URL with your deployed backend URL when publishing.
const API_BASE = "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}/${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "Request failed");
  return result;
}

function formToObject(form) {
  return Object.fromEntries(new FormData(form).entries());
}

function connectForm(formId, resource, statusId) {
  const form = document.getElementById(formId);
  const status = document.getElementById(statusId);
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "Saving…";
    try {
      await request(resource, { method: "POST", body: JSON.stringify(formToObject(form)) });
      form.reset();
      status.textContent = "Saved successfully!";
      refreshDashboard();
    } catch (error) {
      status.textContent = `${error.message}. Is the backend running?`;
    }
  });
}

async function refreshDashboard() {
  const resources = ["students", "projects", "mentors", "opportunities"];
  try {
    const results = await Promise.all(resources.map((resource) => request(resource)));
    resources.forEach((resource, index) => {
      document.getElementById(`${resource}-count`).textContent = results[index].length;
    });
    document.getElementById("api-status").textContent = "Connected to SkillConnect API.";
  } catch {
    document.getElementById("api-status").textContent =
      "Backend not connected. Start the API using npm start inside the backend folder.";
  }
}

connectForm("student-form", "students", "student-status");
connectForm("project-form", "projects", "project-status");
connectForm("mentor-form", "mentors", "mentor-status");
connectForm("opportunity-form", "opportunities", "opportunity-status");
refreshDashboard();
