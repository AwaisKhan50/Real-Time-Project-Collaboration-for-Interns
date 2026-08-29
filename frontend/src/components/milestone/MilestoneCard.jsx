import { Calendar, CheckCircle2, Circle } from "lucide-react";

const MilestoneCard = ({
  milestone,
  onToggleComplete,
}) => {
  return (
    <div
      className={`bg-white border rounded-xl p-5 transition ${
        milestone.completed
          ? "border-green-300 bg-green-50"
          : ""
      }`}
    >
      <div className="flex items-start gap-4">

        <button
          onClick={() =>
            onToggleComplete(
              milestone._id,
              !milestone.completed
            )
          }
          className="mt-1"
        >
          {milestone.completed ? (
            <CheckCircle2
              size={24}
              className="text-green-600"
            />
          ) : (
            <Circle
              size={24}
              className="text-slate-400 hover:text-blue-600"
            />
          )}
        </button>


        <div className="flex-1">

          <div className="flex items-start justify-between gap-4">

            <div>

              <h3
                className={`font-semibold text-lg ${
                  milestone.completed
                    ? "line-through text-slate-400"
                    : "text-slate-800"
                }`}
              >
                {milestone.title}
              </h3>

              {milestone.description && (
                <p className="text-sm text-slate-500 mt-2">
                  {milestone.description}
                </p>
              )}

            </div>

          </div>


          {milestone.dueDate && (

            <div className="flex items-center gap-2 mt-4 text-sm text-slate-500">

              <Calendar size={16} />

              Due:{" "}

              {new Date(
                milestone.dueDate
              ).toLocaleDateString()}

            </div>

          )}

        </div>

      </div>

    </div>
  );
};

export default MilestoneCard;