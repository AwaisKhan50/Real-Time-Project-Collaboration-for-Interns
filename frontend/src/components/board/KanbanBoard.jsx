import KanbanColumn from "./KanbanColumn";


const KanbanBoard = ({
  tasks,
  onDelete,
  onStatusChange,
  onCreateTask,
}) => {

  const columns = [
    {
      title: "To Do",
      status: "todo",
    },

    {
      title: "In Progress",
      status: "in-progress",
    },

    {
      title: "Done",
      status: "done",
    },
  ];


  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

      {columns.map(
        (column) => (

          <KanbanColumn
            key={column.status}
            title={column.title}
            status={column.status}

            tasks={
              tasks.filter(
                (task) =>
                  task.status ===
                  column.status
              )
            }

            onDelete={onDelete}

            onStatusChange={
              onStatusChange
            }

            onCreateTask={
              onCreateTask
            }

          />

        )
      )}

    </div>
  );
};


export default KanbanBoard;