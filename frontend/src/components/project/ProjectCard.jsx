import {
  FolderKanban,
  Users,
  ArrowRight,
} from "lucide-react";

import {
  Link,
} from "react-router-dom";


const ProjectCard = ({
  project,
}) => {
  return (
    <div className="bg-white border rounded-xl p-6 hover:shadow-md transition">

      {/* Icon */}

      <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">

        <FolderKanban size={24} />

      </div>


      {/* Content */}

      <div className="mt-5">

        <h2 className="font-semibold text-lg text-slate-800">
          {project.title}
        </h2>

        <p className="text-sm text-slate-500 mt-2 line-clamp-2">

          {project.description ||
            "No project description"}

        </p>

      </div>


      {/* Members */}

      <div className="flex items-center gap-2 mt-5 text-sm text-slate-500">

        <Users size={16} />

        <span>
          {project.members?.length || 0} Members
        </span>

      </div>


      {/* Footer */}

      <div className="mt-6 pt-4 border-t flex items-center justify-between">

        <span className="text-xs px-3 py-1 bg-green-50 text-green-600 rounded-full capitalize">

          {project.status}

        </span>


        <Link
          to={`/projects/${project._id}`}
          className="flex items-center gap-2 text-blue-600 text-sm font-medium hover:text-blue-700"
        >

          Open Board

          <ArrowRight size={16} />

        </Link>

      </div>

    </div>
  );
};


export default ProjectCard;