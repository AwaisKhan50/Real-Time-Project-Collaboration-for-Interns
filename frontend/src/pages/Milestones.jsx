import {
  useEffect,
  useState,
} from "react";

import {
  Plus,
  Flag,
  FolderKanban,
} from "lucide-react";

import API from "../api/axios";

import MilestoneCard from "../components/milestone/MilestoneCard";

import CreateMilestoneModal from "../components/milestone/CreateMilestoneModal";


const Milestones = () => {

  const [projects, setProjects] =
    useState([]);

  const [selectedProject, setSelectedProject] =
    useState("");

  const [milestones, setMilestones] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [isModalOpen, setIsModalOpen] =
    useState(false);


  // Fetch Projects

  const fetchProjects = async () => {

    try {

      const response =
        await API.get("/projects");

      setProjects(
        response.data.projects
      );

      if (
        response.data.projects.length > 0
      ) {

        setSelectedProject(
          response.data.projects[0]._id
        );

      }

    } catch (error) {

      console.error(
        "Failed to fetch projects"
      );

    }
  };


  // Fetch Milestones

  const fetchMilestones =
    async (projectId) => {

      if (!projectId) return;

      try {

        setLoading(true);

        const response =
          await API.get(
            `/milestones/project/${projectId}`
          );

        setMilestones(
          response.data.milestones
        );

      } catch (error) {

        console.error(
          "Failed to fetch milestones"
        );

      } finally {

        setLoading(false);

      }
    };


  useEffect(() => {
    fetchProjects();
  }, []);


  useEffect(() => {

    if (selectedProject) {
      fetchMilestones(
        selectedProject
      );
    }

  }, [selectedProject]);


  // Create Milestone

  const handleCreateMilestone =
    async (milestoneData) => {

      try {

        const response =
          await API.post(
            `/milestones/project/${selectedProject}`,
            milestoneData
          );

        setMilestones(
          (previous) => [
            response.data.milestone,
            ...previous,
          ]
        );

      } catch (error) {

        console.error(
          "Failed to create milestone"
        );

        throw error;

      }
    };


  // Toggle Completion

  const handleToggleComplete =
    async (
      milestoneId,
      completed
    ) => {

      try {

        const response =
          await API.put(
            `/milestones/${milestoneId}`,
            {
              completed,
            }
          );

        const updatedMilestone =
          response.data.milestone;

        setMilestones(
          (previous) =>
            previous.map(
              (milestone) =>
                milestone._id === milestoneId
                  ? updatedMilestone
                  : milestone
            )
        );

      } catch (error) {

        console.error(
          "Failed to update milestone"
        );

      }
    };


  // Progress Calculation

  const completedMilestones =
    milestones.filter(
      (milestone) =>
        milestone.completed
    ).length;


  const progress =
    milestones.length > 0
      ? Math.round(
          (completedMilestones /
            milestones.length) *
            100
        )
      : 0;


  return (
    <div>

      {/* Header */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">

        <div>

          <h1 className="text-3xl font-bold text-slate-800">
            Project Milestones
          </h1>

          <p className="text-slate-500 mt-2">
            Track important goals and project progress.
          </p>

        </div>


        <button
          onClick={() =>
            setIsModalOpen(true)
          }
          disabled={!selectedProject}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white px-5 py-3 rounded-lg font-medium"
        >

          <Plus size={20} />

          Create Milestone

        </button>

      </div>


      {/* Project Selector */}

      <div className="bg-white border rounded-xl p-6 mb-6">

        <label className="block text-sm font-medium text-slate-700 mb-3">

          Select Project

        </label>


        <div className="flex items-center gap-3">

          <FolderKanban
            size={20}
            className="text-blue-600"
          />

          <select
            value={selectedProject}
            onChange={(e) =>
              setSelectedProject(
                e.target.value
              )
            }
            className="flex-1 max-w-xl border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          >

            {projects.length === 0 && (

              <option>
                No projects available
              </option>

            )}

            {projects.map(
              (project) => (

                <option
                  key={project._id}
                  value={project._id}
                >

                  {project.title}

                </option>

              )
            )}

          </select>

        </div>

      </div>


      {/* Progress Card */}

      {selectedProject && (

        <div className="bg-white border rounded-xl p-6 mb-6">

          <div className="flex items-center justify-between mb-4">

            <div>

              <h2 className="font-semibold text-lg text-slate-800">
                Project Progress
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                {completedMilestones} of{" "}
                {milestones.length} milestones completed
              </p>

            </div>


            <div className="text-2xl font-bold text-blue-600">

              {progress}%

            </div>

          </div>


          {/* Progress Bar */}

          <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">

            <div
              className="h-full bg-blue-600 transition-all duration-500"
              style={{
                width: `${progress}%`,
              }}
            />

          </div>

        </div>

      )}


      {/* Milestones */}

      {loading && (

        <div className="text-center py-12 text-slate-500">

          Loading milestones...

        </div>

      )}


      {!loading &&
        selectedProject &&
        milestones.length === 0 && (

          <div className="bg-white border rounded-xl py-16 text-center">

            <Flag
              size={50}
              className="mx-auto text-slate-300"
            />

            <h2 className="font-semibold text-lg mt-4">

              No Milestones Yet

            </h2>

            <p className="text-slate-500 mt-2">

              Create your first milestone to track project progress.

            </p>

          </div>

        )}


      {!loading &&
        milestones.length > 0 && (

          <div className="space-y-4">

            {milestones.map(
              (milestone) => (

                <MilestoneCard
                  key={milestone._id}
                  milestone={milestone}
                  onToggleComplete={
                    handleToggleComplete
                  }
                />

              )
            )}

          </div>

        )}


      {/* Create Modal */}

      <CreateMilestoneModal
        isOpen={isModalOpen}
        onClose={() =>
          setIsModalOpen(false)
        }
        onCreateMilestone={
          handleCreateMilestone
        }
      />

    </div>
  );
};


export default Milestones;