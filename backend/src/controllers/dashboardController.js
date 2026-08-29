import Project from "../models/Project.js";
import Task from "../models/Task.js";


export const getDashboardStats = async (
  req,
  res
) => {
  try {

    const userId = req.user._id;


    // Get all projects where the user is a member

    const projects =
      await Project.find({
        members: userId,
      });


    const projectIds =
      projects.map(
        (project) => project._id
      );


    // Total tasks in user's projects

    const totalTasks =
      await Task.countDocuments({
        project: {
          $in: projectIds,
        },
      });


    // Active tasks

    const activeTasks =
      await Task.countDocuments({
        project: {
          $in: projectIds,
        },

        status: {
          $in: [
            "todo",
            "in-progress",
          ],
        },
      });


    // Completed tasks

    const completedTasks =
      await Task.countDocuments({
        project: {
          $in: projectIds,
        },

        status: "done",
      });


    // Get unique project members

    const memberIds =
      projects.flatMap(
        (project) =>
          project.members.map(
            (member) =>
              member.toString()
          )
      );


    const uniqueMemberIds =
      [
        ...new Set(memberIds),
      ];


    // Calculate task progress

    const taskProgress =
      totalTasks > 0
        ? Math.round(
            (completedTasks /
              totalTasks) *
              100
          )
        : 0;


    return res.status(200).json({

      stats: {

        totalProjects:
          projects.length,

        totalTasks,

        activeTasks,

        completedTasks,

        teamMembers:
          uniqueMemberIds.length,

        taskProgress,

      },

    });

  } catch (error) {

    console.error(
      "Dashboard error:",
      error
    );

    return res.status(500).json({
      message:
        "Failed to fetch dashboard statistics",
    });

  }
};