import axios from "axios";

const URL = "http://localhost:4000/api/tasks";

export const getTasks = async () => {
  try {
    const res = await axios.get(URL);
    return res.data;
  } catch (err) {
    console.error("Error fetching tasks:", err);
    throw err;
  }
};

export const createTask = async (task) => {
  try {
    const res = await axios.post(URL, task);
    return res.data;
  } catch (err) {
    console.error("Error creating task:", err);
    throw err;
  }
};

export const updateTask = async (id, updates) => {
  try {
    const res = await axios.put(`${URL}/${id}`, updates);
    return res.data;
  } catch (err) {
    console.error("Error updating task:", err);
    throw err;
  }
};

export const toggleTaskCompletion = async (id) => {
  try {
    const res = await axios.patch(`${URL}/${id}/toggle`);
    return res.data;
  } catch (err) {
    console.error("Error toggling task completion:", err);
    throw err;
  }
};

export const deleteTask = async (id) => {
  try {
    const res = await axios.delete(`${URL}/${id}`);
    return res.data;
  } catch (err) {
    console.error("Error deleting task:", err);
    throw err;
  }
};
