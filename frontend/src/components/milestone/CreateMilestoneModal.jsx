import { useState } from "react";
import { X } from "lucide-react";

const CreateMilestoneModal = ({
  isOpen,
  onClose,
  onCreateMilestone,
}) => {
  const [formData, setFormData] =
    useState({
      title: "",
      description: "",
      dueDate: "",
    });

  const [loading, setLoading] =
    useState(false);

  if (!isOpen) return null;


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await onCreateMilestone(formData);

      setFormData({
        title: "",
        description: "",
        dueDate: "",
      });

      onClose();

    } catch (error) {
      console.error(
        "Failed to create milestone",
        error
      );
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">

      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl">

        {/* Header */}

        <div className="flex items-center justify-between p-6 border-b">

          <div>

            <h2 className="text-xl font-bold text-slate-800">
              Create Milestone
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Define an important project goal.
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

            <label className="block text-sm font-medium text-slate-700 mb-2">
              Milestone Title
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Example: Complete frontend development"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>


          <div>

            <label className="block text-sm font-medium text-slate-700 mb-2">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              placeholder="Describe this milestone"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />

          </div>


          <div>

            <label className="block text-sm font-medium text-slate-700 mb-2">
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


          {/* Buttons */}

          <div className="flex justify-end gap-3 pt-3">

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 border rounded-lg hover:bg-slate-50"
            >
              Cancel
            </button>


            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg disabled:opacity-50"
            >
              {loading
                ? "Creating..."
                : "Create Milestone"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default CreateMilestoneModal;