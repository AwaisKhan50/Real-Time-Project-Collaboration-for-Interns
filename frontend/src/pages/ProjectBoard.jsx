import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
  Link,
} from "react-router-dom";

import {
  ArrowLeft,
  Plus,
  Users,
} from "lucide-react";

import API from "../api/axios";

import {
  useSocket,
} from "../context/SocketContext";

import KanbanBoard from "../components/board/KanbanBoard";

import CreateTaskModal from "../components/board/CreateTaskModal";


const ProjectBoard = () => {

  const { projectId } =
    useParams();

  const { socket } =
    useSocket();


  const [project, setProject] =
    useState(null);

  const [tasks, setTasks] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [defaultStatus, setDefaultStatus] =
    useState("todo");


  // Fetch Project

  const fetchProject =
    async () => {

      try {

        const response =
          await API.get(
            `/projects/${projectId}`
          );

        setProject(
          response.data.project
        );

      } catch (error) {

        console.error(
          "Failed to fetch project"
        );

      }
    };


  // Fetch Tasks

  const fetchTasks =
    async () => {

      try {

        const response =
          await API.get(
            `/tasks/project/${projectId}`
          );

        setTasks(
          response.data.tasks
        );

      } catch (error) {

        console.error(
          "Failed to fetch tasks"
        );

      } finally {

        setLoading(false);

      }
    };


  useEffect(() => {

    fetchProject();

    fetchTasks();

  }, [projectId]);


  // Join Socket Room

  useEffect(() => {

    if (!socket) return;


    socket.emit(
      "join-project",
      projectId
    );


    return () => {

      socket.emit(
        "leave-project",
        projectId
      );

    };

  }, [socket, projectId]);


  // Socket Listeners

  useEffect(() => {

    if (!socket) return;


    const handleTaskCreated =
      (task) => {

        setTasks(
          (previous) => [
            ...previous,
            task,
          ]
        );

      };


    const handleTaskUpdated =
      (updatedTask) => {

        setTasks(
          (previous) =>
            previous.map(
              (task) =>
                task._id ===
                updatedTask._id
                  ? updatedTask
                  : task
            )
        );

      };


    const handleTaskDeleted =
      (taskId) => {

        setTasks(
          (previous) =>
            previous.filter(
              (task) =>
                task._id !== taskId
            )
        );

      };


    socket.on(
      "task-created",
      handleTaskCreated
    );

    socket.on(
      "task-updated",
      handleTaskUpdated
    );

    socket.on(
      "task-deleted",
      handleTaskDeleted
    );


    return () => {

      socket.off(
        "task-created",
        handleTaskCreated
      );

      socket.off(
        "task-updated",
        handleTaskUpdated
      );

      socket.off(
        "task-deleted",
        handleTaskDeleted
      );

    };

  }, [socket]);


  // Create Task

  const handleCreateTask =
    async (taskData) => {

      try {

        await API.post(
          `/tasks/project/${projectId}`,
          taskData
        );

      } catch (error) {

        console.error(
          "Failed to create task",
          error
        );

      }
    };


  // Update Task Status

  const handleStatusChange =
    async (
      taskId,
      status
    ) => {

      try {

        await API.put(
          `/tasks/${taskId}`,
          { status }
        );

      } catch (error) {

        console.error(
          "Failed to update task"
        );

      }
    };


  // Delete Task

  const handleDelete =
    async (taskId) => {

      try {

        await API.delete(
          `/tasks/${taskId}`
        );

      } catch (error) {

        console.error(
          "Failed to delete task"
        );

      }
    };


  // Open Create Task Modal

  const openCreateTask =
    (status = "todo") => {

      setDefaultStatus(status);

      setIsModalOpen(true);
    };


  if (loading) {

    return (
      <div className="text-center py-20">
        Loading project...
      </div>
    );

  }


  return (
    <div>

      {/* Back Button */}

      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 mb-6"
      >

        <ArrowLeft size={16} />

        Back to Projects

      </Link>


      {/* Project Header */}

      <div className="bg-white border rounded-xl p-6 mb-8">

        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">

          <div>

            <h1 className="text-2xl font-bold text-slate-800">

              {project?.title}

            </h1>


            <p className="text-slate-500 mt-2">

              {project?.description}

            </p>


            <div className="flex items-center gap-2 mt-4 text-sm text-slate-500">

              <Users size={16} />

              {project?.members?.length || 0}
              {" "}
              Team Members

            </div>

          </div>


          <button
            onClick={() =>
              openCreateTask("todo")
            }
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-medium"
          >

            <Plus size={18} />

            Add Task

          </button>

        </div>

      </div>


      {/* Kanban Board */}

      <KanbanBoard
        tasks={tasks}
        onDelete={handleDelete}
        onStatusChange={
          handleStatusChange
        }
        onCreateTask={
          openCreateTask
        }
      />


      {/* Create Task Modal */}

      <CreateTaskModal
        isOpen={isModalOpen}
        onClose={() =>
          setIsModalOpen(false)
        }
        onCreateTask={
          handleCreateTask
        }
        defaultStatus={
          defaultStatus
        }
      />

    </div>
  );
};


export default ProjectBoard;