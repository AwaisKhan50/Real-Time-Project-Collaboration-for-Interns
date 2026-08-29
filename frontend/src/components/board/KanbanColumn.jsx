import {
  Plus,
} from "lucide-react";

import TaskCard from "./TaskCard";


const KanbanColumn = ({
  title,
  status,
  tasks,
  onDelete,
  onStatusChange,
  onCreateTask,
}) => {

  return (
    <div className="bg-slate-100 rounded-xl p-4 min-h-[500px]">

      {/* Column Header */}

      <div className="flex items-center justify-between mb-4">

        <div className="flex items-center gap-2">

          <h2 className="font-semibold text-slate-700">
            {title}
          </h2>

          <span className="bg-white border text-xs px-2 py-1 rounded-full">

            {tasks.length}

          </span>

        </div>


        <button
          onClick={() =>
            onCreateTask(status)
          }
          className="w-8 h-8 flex items-center justify-center bg-white border rounded-lg hover:bg-blue-50 text-blue-600"
        >

          <Plus size={18} />

        </button>

      </div>


      {/* Tasks */}

      <div className="space-y-4">

        {tasks.map(
          (task) => (

            <TaskCard
              key={task._id}
              task={task}
              onDelete={onDelete}
              onStatusChange={
                onStatusChange
              }
            />

          )
        )}

      </div>


      {tasks.length === 0 && (

        <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center text-sm text-slate-400">

          No tasks

        </div>

      )}

    </div>
  );
};


export default KanbanColumn;