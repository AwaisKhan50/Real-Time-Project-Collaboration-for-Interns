import Project from "../models/Project.js";


// CREATE PROJECT

export const createProject = async (
  req,
  res
) => {
  try {
    const {
      title,
      description,
      members,
    } = req.body;

    const project =
      await Project.create({
        title,
        description,
        createdBy: req.user._id,

        members: [
          req.user._id,
          ...(members || []),
        ],
      });

    return res.status(201).json({
      message:
        "Project created successfully",
      project,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};


// GET USER PROJECTS

export const getProjects = async (
  req,
  res
) => {
  try {

    const projects =
      await Project.find({
        members: req.user._id,
      })
        .populate(
          "members",
          "name email role"
        )
        .sort({
          createdAt: -1,
        });


    return res.status(200).json({
      projects,
    });

  } catch (error) {

    return res.status(500).json({
      message: error.message,
    });

  }
};

// GET SINGLE PROJECT

export const getProjectById = async (
  req,
  res
) => {
  try {

    const project =
      await Project.findOne({
        _id: req.params.id,
        members: req.user._id,
      }).populate(
        "members",
        "name email role"
      );


    if (!project) {

      return res.status(404).json({
        message:
          "Project not found or access denied",
      });

    }


    return res.status(200).json({
      project,
    });

  } catch (error) {

    return res.status(500).json({
      message: error.message,
    });

  }
};