import { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";
import TaskCard from "./TaskCard";
import SearchBar from "./SearchBar";
import FilterDropdown from "./FilterDropdown";
import EmptyState from "./EmptyState";

export default function TaskList() {
  const { tasks } = useContext(TaskContext);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || task.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="task-list">
      <div className="controls">
        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <FilterDropdown
          filter={filter}
          setFilter={setFilter}
        />
      </div>

      {filteredTasks.length > 0 ? (
        filteredTasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))
      ) : (
        <EmptyState />
      )}
    </div>
  );
}