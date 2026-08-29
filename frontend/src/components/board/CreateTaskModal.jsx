import {
  useState,
} from "react";

import {
  X,
} from "lucide-react";


const CreateTaskModal = ({
  isOpen,
  onClose,
  onCreateTask,
  defaultStatus,
}) => {

  const [formData, setFormData] =
    useState({
      title: "",
      description: "",
      priority: "medium",
      dueDate: "",
    });


  if (!isOpen) return null;


  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });

  };


  const handleSubmit = async (
    e
  ) => {

    e.preventDefault();

    await onCreateTask({
      ...formData,
      status: defaultStatus,
    });

    setFormData({
      title: "",
      description: "",
      priority: "medium",
      dueDate: "",
    });

    onClose();
  };


  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">

      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl">

        {/* Header */}

        <div className="flex justify-between items-center p-6 border-b">

          <div>

            <h2 className="text-xl font-bold">
              Create Task
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Add a task to your project.
            </p>

          </div>


          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg"
          >

            <X size={20} />

          </button>

        </div>


        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="p-6 space-y-5"
        >

          <div>

            <label className="block text-sm font-medium mb-2">
              Task Title
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Enter task title"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>


          <div>

            <label className="block text-sm font-medium mb-2">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              placeholder="Describe the task"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />

          </div>


          <div>

            <label className="block text-sm font-medium mb-2">
              Priority
            </label>

            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
            >

              <option value="low">
                Low
              </option>

              <option value="medium">
                Medium
              </option>

              <option value="high">
                High
              </option>

            </select>

          </div>


          <div>

            <label className="block text-sm font-medium mb-2">
              Due Date
            </label>

            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
            />

          </div>


          <div className="flex justify-end gap-3 pt-2">

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 border rounded-lg"
            >
              Cancel
            </button>


            <button
              type="submit"
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
            >
              Create Task
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};


export default CreateTaskModal;