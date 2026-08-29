import {
  Calendar,
  User,
  Trash2,
} from "lucide-react";


const TaskCard = ({
  task,
  onDelete,
  onStatusChange,
}) => {

  const priorityStyles = {
    low:
      "bg-green-50 text-green-600",

    medium:
      "bg-yellow-50 text-yellow-600",

    high:
      "bg-red-50 text-red-600",
  };


  return (
    <div className="bg-white rounded-xl border p-4 shadow-sm hover:shadow-md transition">

      {/* Priority */}

      <div className="flex items-center justify-between">

        <span
          className={`text-xs px-2.5 py-1 rounded-full capitalize ${
            priorityStyles[
              task.priority
            ]
          }`}
        >
          {task.priority}
        </span>


        <button
          onClick={() =>
            onDelete(task._id)
          }
          className="text-slate-400 hover:text-red-500"
        >
          <Trash2 size={16} />
        </button>

      </div>


      {/* Title */}

      <h3 className="font-semibold text-slate-800 mt-4">

        {task.title}

      </h3>


      {/* Description */}

      {task.description && (

        <p className="text-sm text-slate-500 mt-2 line-clamp-3">

          {task.description}

        </p>

      )}


      {/* Assigned User */}

      <div className="mt-4 space-y-2 text-sm text-slate-500">

        {task.assignedTo && (

          <div className="flex items-center gap-2">

            <User size={15} />

            {task.assignedTo.name}

          </div>

        )}


        {task.dueDate && (

          <div className="flex items-center gap-2">

            <Calendar size={15} />

            {new Date(
              task.dueDate
            ).toLocaleDateString()}

          </div>

        )}

      </div>


      {/* Status Select */}

      <select
        value={task.status}
        onChange={(e) =>
          onStatusChange(
            task._id,
            e.target.value
          )
        }
        className="w-full mt-4 border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
      >

        <option value="todo">
          To Do
        </option>

        <option value="in-progress">
          In Progress
        </option>

        <option value="done">
          Done
        </option>

      </select>

    </div>
  );
};


export default TaskCard;