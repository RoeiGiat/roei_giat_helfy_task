import { useState } from "react";

function TaskForm({ onSubmit, onClose, prevData }) {
  const [title, setTitle] = useState(prevData?.title || "");
  const [description, setDescription] = useState(prevData?.description || "");
  const [priority, setPriority] = useState(prevData?.priority || "");

  const handleSubmit = () => {
    if (!title.trim()) {
      alert("Title cannot be empty");
      return;
    }
    onSubmit({ title, description, priority, id: prevData?.id });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{prevData ? "Edit Task" : "Add Task"}</h3>

        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="">Select Priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <div className="modal-actions">
          <button onClick={handleSubmit}>
            {prevData ? "Update" : "Add"}
          </button>
          <button onClick={onClose} className="cancel-btn">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskForm;
