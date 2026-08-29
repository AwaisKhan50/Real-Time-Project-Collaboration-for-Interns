import Milestone from "../models/Milestone.js";


export const createMilestone =
  async (req, res) => {
    try {
      const {
        title,
        description,
        dueDate,
      } = req.body;

      const milestone =
        await Milestone.create({
          title,
          description,
          dueDate,
          project:
            req.params.projectId,
        });

      return res.status(201).json({
        message:
          "Milestone created",
        milestone,
      });
    } catch (error) {
      return res.status(500).json({
        message:
          error.message,
      });
    }
  };


export const getMilestones =
  async (req, res) => {
    try {
      const milestones =
        await Milestone.find({
          project:
            req.params.projectId,
        });

      return res.status(200).json({
        milestones,
      });
    } catch (error) {
      return res.status(500).json({
        message:
          error.message,
      });
    }
  };

export const updateMilestone =
  async (req, res) => {
    try {
      const milestone =
        await Milestone.findByIdAndUpdate(
          req.params.id,
          req.body,
          {
            new: true,
          }
        );

      if (!milestone) {
        return res.status(404).json({
          message: "Milestone not found",
        });
      }

      return res.status(200).json({
        message:
          "Milestone updated successfully",
        milestone,
      });

    } catch (error) {

      return res.status(500).json({
        message: error.message,
      });

    }
  };