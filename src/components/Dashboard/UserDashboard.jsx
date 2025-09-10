"use client";
import React, { useState, useEffect } from "react";
import { ClipboardCheck, Clock } from "lucide-react"; 
import { useRouter } from "next/navigation";
import api from "../../utils/api";
import axios from "axios";
import { toast } from "react-toastify";

function UserDashboard() {
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState({ name: "", email: "" });
  const router = useRouter();

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://localhost:5000";


  // Fetch user + tasks
  useEffect(() => {
    const fetchUserAndTasks = async () => {
      try {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        if (storedUser) {
          setUser(storedUser);
        }

        const res = await axios.get(`${API_URL}/api/tasks/my`,{
          headers:{
            Authorization: `Bearer ${localStorage.getItem("token")}`
          },
        });
        setTasks(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchUserAndTasks();
  }, []);

  // Task summary
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === "Completed").length;
  const pendingTasks = totalTasks - completedTasks;

  // ✅ Mark task complete
  const handleCompleteTask = async (taskId) => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.put(
      `${API_URL}/api/tasks/${taskId}/complete`,
      {
        userId: user._id,
        userName: user.name,
        userEmail: user.email,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Task completed:", res.data);
    toast.success("Task marked as complete!");
  } catch (err) {
    console.error("Complete task error:", err);
    toast.error(err.response?.data?.message || err.message|| "Failed to complete task.");
  }
};


  return (
    <div className="min-h-screen bg-gray-50 p-6 relative">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* User Info */}
        <div className="bg-white p-6 rounded-xl shadow flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Welcome, {user.name} 👋
            </h1>
            <p className="text-gray-500">Logged in as: {user.email}</p>
          </div>
        </div>

        {/* Task Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-100 p-4 rounded-xl text-center shadow">
            <p className="text-gray-700 font-semibold">Total Tasks</p>
            <p className="text-2xl font-bold text-blue-700">{totalTasks}</p>
          </div>
          <div className="bg-green-100 p-4 rounded-xl text-center shadow">
            <p className="text-gray-700 font-semibold">Completed</p>
            <p className="text-2xl font-bold text-green-700">
              {completedTasks}
            </p>
          </div>
          <div className="bg-yellow-100 p-4 rounded-xl text-center shadow">
            <p className="text-gray-700 font-semibold">Pending</p>
            <p className="text-2xl font-bold text-yellow-700">{pendingTasks}</p>
          </div>
        </div>

        {/* Task List */}
        <div className="bg-white p-6 rounded-xl shadow">
          {tasks.length === 0 ? (
            <p>No tasks assigned yet.</p>
          ) : (
            <ul className="space-y-3">
              {tasks.map((task) => (
                <li
                  key={task._id}
                  className="flex justify-between items-center p-3 bg-gray-50 rounded hover:bg-gray-100"
                >
                  <div>
                    <p className="font-medium">{task.title}</p>
                    <p className="text-sm text-gray-500">{task.description}</p>
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        task.priority === "High"
                          ? "bg-red-200 text-red-700"
                          : task.priority === "Medium"
                          ? "bg-yellow-200 text-yellow-700"
                          : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {task.priority}
                    </span>
                  </div>

                  {/* ✅ Complete Button */}
                  {task.status !== "Completed" && (
                    <button
                      onClick={() => handleCompleteTask(task._id)}
                      className="ml-4 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                    >
                      Complete
                    </button>
                  )}
                  {task.status === "Completed" && (
                    <span className="ml-4 text-green-700 font-semibold">
                      Completed ✔
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Bottom Panel - Recent Activity / Tips */}
        <div className="bg-white p-6 rounded-xl shadow mt-6">
          <h2 className="text-xl font-semibold mb-3">
             Quick Tips & Recent Activity
          </h2>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            {tasks.slice(-3).map((t, idx) => (
              <li key={idx}>Task "{t.title}" was last updated.</li>
            ))}
            {tasks.length === 0 && (
              <li>No recent activity yet. Start by adding tasks!</li>
            )}
          </ul>
          <p className="mt-4 text-gray-500 italic">
            Tip: Keep your tasks updated regularly for better productivity!
          </p>
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;
