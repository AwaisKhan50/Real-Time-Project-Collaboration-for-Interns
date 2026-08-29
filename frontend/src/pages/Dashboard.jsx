import {
  useEffect,
  useState,
} from "react";

import {
  FolderKanban,
  ListTodo,
  CheckCircle2,
  Users,
  TrendingUp,
} from "lucide-react";

import API from "../api/axios";


const Dashboard = () => {

  const [stats, setStats] =
    useState({
      totalProjects: 0,
      totalTasks: 0,
      activeTasks: 0,
      completedTasks: 0,
      teamMembers: 0,
      taskProgress: 0,
    });


  const [loading, setLoading] =
    useState(true);


  const fetchStats = async () => {

    try {

      const response =
        await API.get(
          "/dashboard/stats"
        );

      setStats(
        response.data.stats
      );

    } catch (error) {

      console.error(
        "Failed to fetch dashboard statistics:",
        error
      );

    } finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    fetchStats();

  }, []);


  const statCards = [

    {
      title: "Total Projects",
      value: stats.totalProjects,
      icon: FolderKanban,
      description:
        "Projects you are collaborating on",
    },

    {
      title: "Active Tasks",
      value: stats.activeTasks,
      icon: ListTodo,
      description:
        "Tasks currently in progress",
    },

    {
      title: "Completed Tasks",
      value: stats.completedTasks,
      icon: CheckCircle2,
      description:
        "Successfully completed tasks",
    },

    {
      title: "Team Members",
      value: stats.teamMembers,
      icon: Users,
      description:
        "Collaborators across your projects",
    },

  ];


  if (loading) {

    return (
      <div className="flex items-center justify-center min-h-[400px]">

        <p className="text-slate-500">
          Loading dashboard...
        </p>

      </div>
    );

  }


  return (
    <div>

      {/* Header */}

      <div className="mb-8">

        <h1 className="text-3xl font-bold text-slate-800">

          Dashboard

        </h1>

        <p className="text-slate-500 mt-2">

          Monitor your projects, tasks and
          team collaboration in real time.

        </p>

      </div>


      {/* Statistics Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        {statCards.map(
          (stat) => {

            const Icon = stat.icon;

            return (

              <div
                key={stat.title}
                className="bg-white border rounded-xl p-6 shadow-sm hover:shadow-md transition"
              >

                <div className="flex items-start justify-between">

                  <div>

                    <p className="text-sm text-slate-500">

                      {stat.title}

                    </p>

                    <h2 className="text-3xl font-bold text-slate-800 mt-2">

                      {stat.value}

                    </h2>

                  </div>


                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">

                    <Icon size={24} />

                  </div>

                </div>


                <p className="text-xs text-slate-400 mt-4">

                  {stat.description}

                </p>

              </div>

            );

          }
        )}

      </div>


      {/* Progress Section */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">


        {/* Task Progress */}

        <div className="bg-white border rounded-xl p-6">

          <div className="flex items-center justify-between">

            <div>

              <h2 className="font-semibold text-lg text-slate-800">

                Overall Task Progress

              </h2>

              <p className="text-sm text-slate-500 mt-1">

                Based on completed tasks

              </p>

            </div>


            <div className="w-11 h-11 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">

              <TrendingUp size={22} />

            </div>

          </div>


          <div className="mt-8">

            <div className="flex justify-between text-sm mb-3">

              <span className="text-slate-500">

                Progress

              </span>

              <span className="font-semibold text-slate-800">

                {stats.taskProgress}%

              </span>

            </div>


            <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">

              <div
                className="h-full bg-blue-600 rounded-full transition-all duration-500"
                style={{
                  width:
                    `${stats.taskProgress}%`,
                }}
              />

            </div>

          </div>

        </div>


        {/* Quick Summary */}

        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl p-6 text-white">

          <h2 className="text-xl font-bold">

            Collaboration Overview

          </h2>

          <p className="text-blue-100 mt-3 leading-relaxed">

            You are currently collaborating across{" "}

            <span className="font-semibold text-white">

              {stats.totalProjects}

            </span>

            {" "} projects with{" "}

            <span className="font-semibold text-white">

              {stats.teamMembers}

            </span>

            {" "} team members.

          </p>


          <div className="mt-6 pt-5 border-t border-white/20 grid grid-cols-2 gap-5">

            <div>

              <p className="text-sm text-blue-200">

                Active

              </p>

              <p className="text-2xl font-bold mt-1">

                {stats.activeTasks}

              </p>

            </div>


            <div>

              <p className="text-sm text-blue-200">

                Completed

              </p>

              <p className="text-2xl font-bold mt-1">

                {stats.completedTasks}

              </p>

            </div>

          </div>

        </div>

      </div>


      {/* Welcome Card */}

      <div className="mt-8 bg-white border rounded-xl p-7">

        <h2 className="text-xl font-bold text-slate-800">

          Real-Time Collaboration 🚀

        </h2>

        <p className="text-slate-500 mt-2 max-w-3xl">

          Create shared projects, manage tasks using
          the Kanban board, collaborate with interns
          in real time through Socket.IO, and track
          important project milestones.

        </p>

      </div>

    </div>
  );
};


export default Dashboard;