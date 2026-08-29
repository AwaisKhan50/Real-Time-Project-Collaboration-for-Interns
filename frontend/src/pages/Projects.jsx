import {
  useEffect,
  useState,
} from "react";

import {
  Plus,
  FolderKanban,
} from "lucide-react";

import API from "../api/axios";

import ProjectCard from "../components/project/ProjectCard";
import CreateProjectModal from "../components/project/CreateProjectModal";


const Projects = () => {

  const [projects, setProjects] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [isModalOpen, setIsModalOpen] =
    useState(false);


  const fetchProjects = async () => {
    try {

      setLoading(true);

      const response =
        await API.get("/projects");

      setProjects(
        response.data.projects
      );

    } catch (error) {

      console.error(
        "Failed to fetch projects",
        error
      );

    } finally {

      setLoading(false);

    }
  };


  useEffect(() => {
    fetchProjects();
  }, []);


  const handleProjectCreated =
    (newProject) => {

      setProjects((previous) => [
        newProject,
        ...previous,
      ]);
    };


  return (
    <div>

      {/* Page Header */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

        <div>

          <h1 className="text-3xl font-bold text-slate-800">
            Projects
          </h1>

          <p className="text-slate-500 mt-2">
            Manage your projects and collaborate with your team.
          </p>

        </div>


        <button
          onClick={() =>
            setIsModalOpen(true)
          }
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-medium transition"
        >

          <Plus size={20} />

          Create Project

        </button>

      </div>


      {/* Loading */}

      {loading && (

        <div className="text-center py-16 text-slate-500">
          Loading projects...
        </div>

      )}


      {/* Empty State */}

      {!loading &&
        projects.length === 0 && (

          <div className="bg-white border rounded-xl py-16 text-center">

            <FolderKanban
              size={50}
              className="mx-auto text-slate-300"
            />

            <h2 className="text-lg font-semibold mt-4">
              No Projects Yet
            </h2>

            <p className="text-slate-500 mt-2">
              Create your first project and start collaborating.
            </p>

            <button
              onClick={() =>
                setIsModalOpen(true)
              }
              className="mt-5 bg-blue-600 text-white px-5 py-2.5 rounded-lg"
            >
              Create Project
            </button>

          </div>

        )}


      {/* Projects Grid */}

      {!loading &&
        projects.length > 0 && (

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            {projects.map(
              (project) => (

                <ProjectCard
                  key={project._id}
                  project={project}
                />

              )
            )}

          </div>

        )}


      {/* Create Modal */}

      <CreateProjectModal
        isOpen={isModalOpen}
        onClose={() =>
          setIsModalOpen(false)
        }
        onProjectCreated={
          handleProjectCreated
        }
      />

    </div>
  );
};


export default Projects;