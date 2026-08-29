import Task from "../models/Task.js";
import Project from '../models/Project.js'


// CREATE TASK

export const createTask = async (
  req,
  res
) => {
  try {

    const project =
      await Project.findOne({
        _id: req.params.projectId,
        members: req.user._id,
      });


    if (!project) {

      return res.status(403).json({
        message:
          "You do not have access to this project",
      });

    }


    const {
      title,
      description,
      assignedTo,
      priority,
      dueDate,
      status,
    } = req.body;


    const task =
      await Task.create({

        title,

        description,

        project:
          req.params.projectId,

        assignedTo,

        priority,

        dueDate,

        status:
          status || "todo",

        createdBy:
          req.user._id,

      });


    const populatedTask =
      await task.populate(
        "assignedTo",
        "name email"
      );


    const io =
      req.app.get("io");


    io.to(
      `project-${req.params.projectId}`
    ).emit(
      "task-created",
      populatedTask
    );


    return res.status(201).json({

      message:
        "Task created successfully",

      task:
        populatedTask,

    });

  } catch (error) {

    return res.status(500).json({
      message: error.message,
    });

  }
};

// GET PROJECT TASKS

export const getProjectTasks = async (
  req,
  res
) => {
  try {

    const project =
      await Project.findOne({
        _id: req.params.projectId,
        members: req.user._id,
      });


    if (!project) {

      return res.status(403).json({
        message:
          "You do not have access to this project",
      });

    }


    const tasks =
      await Task.find({
        project:
          req.params.projectId,
      })
        .populate(
          "assignedTo",
          "name email"
        )
        .populate(
          "createdBy",
          "name email"
        )
        .sort({
          createdAt: -1,
        });


    return res.status(200).json({
      tasks,
    });

  } catch (error) {

    return res.status(500).json({
      message: error.message,
    });

  }
};

// UPDATE TASK

export const updateTask = async (
  req,
  res
) => {
  try {

    const task =
      await Task.findById(
        req.params.taskId
      );

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }


    const project =
      await Project.findOne({
        _id: task.project,
        members: req.user._id,
      });


    if (!project) {
      return res.status(403).json({
        message:
          "You do not have access to this project",
      });
    }


    const updatedTask =
      await Task.findByIdAndUpdate(
        req.params.taskId,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      ).populate(
        "assignedTo",
        "name email"
      );


    const io =
      req.app.get("io");


    io.to(
      `project-${task.project}`
    ).emit(
      "task-updated",
      updatedTask
    );


    return res.status(200).json({
      message:
        "Task updated successfully",
      task: updatedTask,
    });

  } catch (error) {

    return res.status(500).json({
      message: error.message,
    });

  }
};

// DELETE TASK

export const deleteTask = async (
  req,
  res
) => {
  try {

    const task =
      await Task.findById(
        req.params.taskId
      );


    if (!task) {

      return res.status(404).json({
        message:
          "Task not found",
      });

    }


    const project =
      await Project.findOne({
        _id: task.project,
        members: req.user._id,
      });


    if (!project) {

      return res.status(403).json({
        message:
          "You do not have access to this project",
      });

    }


    await task.deleteOne();


    const io =
      req.app.get("io");


    io.to(
      `project-${task.project}`
    ).emit(
      "task-deleted",
      task._id.toString()
    );


    return res.status(200).json({

      message:
        "Task deleted successfully",

      taskId:
        task._id,

    });

  } catch (error) {

    return res.status(500).json({
      message: error.message,
    });

  }
};