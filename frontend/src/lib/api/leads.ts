import axios from "axios";

const API_BASE = "http://localhost:4000";

// Function to get token from localStorage dynamically
const getToken = () => localStorage.getItem("token");

export const createLead = async (lead: {
  name: string;
  email: string;
  company: string;
  campaignId: string;
  status?: string;
  phone?: string;
  notes?: string;
}) => {
  const token = getToken(); // get token before calling backend

  if (!token) {
    throw new Error("User not authenticated. Token missing.");
  }

  const { data } = await axios.post(`${API_BASE}/api/leads`, lead, {
    headers: {
      Authorization: `Bearer ${token}`, // send token
    },
    withCredentials: true, // if your backend uses cookies
  });

  return data.lead;
};
