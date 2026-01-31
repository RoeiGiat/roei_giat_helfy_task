import { useEffect, useRef, useState, useMemo } from "react";
import TaskItem from "./TaskItem";

function TaskList({ tasks, filter, search, onToggle, onDelete, onUpdate }) {
  const [carouselTasks, setCarouselTasks] = useState([]);
  const trackRef = useRef(null);
  const speed = 0.5;

  // Filter tasks based on the selected filter
  const filteredTasks = useMemo(() => {
    return tasks
      .filter((t) => {
        if (filter == "all") return true;
        if (filter == "completed") return t.completed;
        if (filter == "pending") return !t.completed;
        return true;
      })
      .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()));
  }, [tasks, filter, search]);

  // Update carousel tasks when filtered tasks change
  useEffect(() => {
    if (filteredTasks.length == 0) {
      setCarouselTasks([]);
    } else {
      setCarouselTasks([...filteredTasks, ...filteredTasks]); // Duplicate for endless scroll
    }
  }, [filteredTasks]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || carouselTasks.length == 0) return; // No tasks to animate

    let offset = 0;
    const totalWidth = track.scrollWidth / 2;

    const animate = () => {
      offset += speed;
      if (offset >= totalWidth) offset = 0;
      track.style.transform = `translateX(${-offset}px)`;
      requestAnimationFrame(animate);
    };

    const id = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(id);
  }, [carouselTasks]);

  // Handle case with no tasks
  if (carouselTasks.length == 0) {
    return <div>No tasks found.</div>;
  }

  return (
    <div className="task-list">
      <div className="task-list-track" ref={trackRef}>
        {carouselTasks.map((task, index) => (
          <TaskItem
            key={`${task.id}-${index}`}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
            onUpdate={onUpdate}
          />
        ))}
      </div>
    </div>
  );
}

export default TaskList;
