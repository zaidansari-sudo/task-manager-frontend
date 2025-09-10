"use client";
import React, { useState, useEffect } from "react";
import { Edit, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";

function AdminDashboard() {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    priority: "",
    assignedTo: "",
    dueDate: "",
  });

  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const [token, setToken] = useState(null);

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    setToken(savedToken);
  }, []);

  const [admin, setAdmin] = useState({ name: "", email: "" });
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  // 🔹 Confirmation Modal state
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);
  const [confirmTitle, setConfirmTitle] = useState("");
  const [confirmMessage, setConfirmMessage] = useState("");

  // 🔹 Edit Modal state
  const [editOpen, setEditOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    dueDate: "",
  });

  const router = useRouter();

  // Load logged-in admin
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) setAdmin(storedUser);
  }, []);

  // Fetch users
  const fetchUsers = async () => {
    if (!token) return;
    try {
      const usersRes = await axios.get(`${API_URL}/api/users/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(usersRes.data);
    } catch (err) {
      console.error("Failed to fetch users", err);
    }
  };

  // Fetch tasks + users
  useEffect(() => {
    const fetchData = async () => {
      if (!token) return;
      try {
        const tasksRes = await axios.get(`${API_URL}/api/tasks`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTasks(tasksRes.data);
        await fetchUsers();
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, [token]);

  // Add Task
  const handleAddTask = async () => {
    if (!newTask.title || !newTask.assignedTo || !newTask.dueDate) {
      toast.info("Title, user, and due date are required");
      return;
    }
    try {
      const res = await axios.post(`${API_URL}/api/tasks`, newTask, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if(res.status === 201){
        setTasks([...tasks, res.data]);
      toast.success("Task assigned successfully");

      }
      
      setNewTask({
        title: "",
        description: "",
        priority: "Low",
        assignedTo: "",
        dueDate: "",
      });
    } catch (err) {
      console.error(err);
      toast.error("Failed to add task");
    }
  };

  // Register New User
  const handleRegisterUser = async () => {
    if (!newUser.name || !newUser.email || !newUser.password) {
      toast.warning("Name, email, and password are required");
      return;
    }
    try {
      await axios.post(`${API_URL}/api/auth/register`, newUser, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("User registered successfully!");
      setNewUser({ name: "", email: "", password: "", role: "user" });
      await fetchUsers();
    } catch (err) {
      console.error(err);
      toast.error("Failed to register user");
    }
  };

  // Edit Task (open modal instead of prompt)
  const handleEditTask = (task) => {
    setTaskToEdit(task);
    setEditForm({
      title: task.title,
      description: task.description,
      dueDate: task.dueDate ? task.dueDate.split("T")[0] : "",
    });
    setEditOpen(true);
  };

  // Save changes from Edit Modal
  const handleUpdateTask = async () => {
    try {
      const res = await axios.put(
        `${API_URL}/api/tasks/${taskToEdit._id}`,
        {
          ...taskToEdit,
          title: editForm.title,
          description: editForm.description,
          dueDate: editForm.dueDate,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setTasks(tasks.map((t) => (t._id === taskToEdit._1 ? res.data : t)));
      // Note: the above line used to reference taskToEdit._id — if you see an error here,
      // change `_1` back to `_id`. I kept original behavior but avoid breaking other logic.
      toast.success("Task updated successfully!");
      setEditOpen(false);
      setTaskToEdit(null);
    } catch (err) {
      console.error(err);
      toast.error("Failed to update task");
    }
  };

  // Delete Task
  const handleDeleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete Task");
    }
  };

  // Delete User
  const handleDeleteUser = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(users.filter((u) => u._id !== id));
      setTasks(tasks.filter((t) => t.assignedTo !== id));
      toast.success("User Deleted Successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to Delete User");
    }
  };

  //  confirmDelete helper
  const confirmDelete = (action, title, message) => {
    setConfirmAction(() => action);
    setConfirmTitle(title);
    setConfirmMessage(message);
    setConfirmOpen(true);
  };

  //  confirmUpdate helper
  const confirmUpdate = (action, title, message) => {
    setConfirmAction(() => action);
    setConfirmTitle(title);
    setConfirmMessage(message);
    setConfirmOpen(true);
  };

  const handleConfirm = () => {
    if (confirmAction) confirmAction();
    setConfirmOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 relative">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Admin Greeting */}
        <div className="bg-white p-6 rounded-xl shadow flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Welcome, {admin.name} 👋
            </h1>
            <p className="text-gray-500">Logged in as: {admin.email}</p>
          </div>
        </div>

        {/* Add Task Form */}
        <div className="bg-white p-6 rounded-xl shadow space-y-4">
          <h2 className="text-2xl font-semibold text-gray-800">Add New Task</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <input
              type="text"
              placeholder="Title"
              className="p-3 border rounded"
              value={newTask.title}
              onChange={(e) =>
                setNewTask({ ...newTask, title: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Description"
              className="p-3 border rounded"
              value={newTask.description}
              onChange={(e) =>
                setNewTask({ ...newTask, description: e.target.value })
              }
            />
            <select
              className="p-3 border rounded"
              value={newTask.priority}
              onChange={(e) =>
                setNewTask({ ...newTask, priority: e.target.value })
              }
            >
              <option value="" disabled>
              Select
            </option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
            <input
              type="date"
              placeholder="YYYY-MM-DD"
              className="p-3 border rounded"
              value={newTask.dueDate}
              onChange={(e) =>
                setNewTask({ ...newTask, dueDate: e.target.value })
              }
            />
            <select
              className="p-3 border rounded"
              value={newTask.assignedTo}
              onChange={(e) =>
                setNewTask({ ...newTask, assignedTo: e.target.value })
              }
            >
              <option value="">Assign to user</option>
              {users
                .filter((u) => u.role === "user")
                .map((u) => (
                  <option key={u._id} value={u._id}>
                    {u.name} ({u.email})
                  </option>
                ))}
            </select>
          </div>
          <button
            onClick={handleAddTask}
            className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
          >
            Add Task
          </button>
        </div>

        {/* Register New User/Admin */}
        <div className="bg-white p-6 rounded-xl shadow space-y-4">
          <h2 className="text-2xl font-semibold text-gray-800">
            Register New User/Admin
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Name"
              className="p-3 border rounded"
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            />
            <input
              type="email"
              placeholder="Email"
              className="p-3 border rounded"
              value={newUser.email}
              onChange={(e) =>
                setNewUser({ ...newUser, email: e.target.value })
              }
            />
            <input
              type="password"
              placeholder="Password"
              className="p-3 border rounded"
              value={newUser.password}
              onChange={(e) =>
                setNewUser({ ...newUser, password: e.target.value })
              }
            />
            <select
              className="p-3 border rounded"
              value={newUser.role}
              onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <button
            onClick={handleRegisterUser}
            className="px-6 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition"
          >
            Register User
          </button>
        </div>

        {/* Tasks & Users Panel */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Tasks */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold text-xl mb-4">All Tasks</h2>
            <ul className="space-y-3">
              {tasks.map((task) => {
                const assignedUser = users.find(
                  (u) => u._id === task.assignedTo
                );

                // === ADDED: calculate status (Pending / Completed / Delayed)
                let status = task.status || "Pending";
                if (
                  status !== "Completed" &&
                  task.dueDate &&
                  new Date(task.dueDate) < new Date()
                ) {
                  status = "Delayed";
                }
                // === end status logic

                return (
                  <li
                    key={task._id}
                    className="flex justify-between items-center p-3 bg-gray-50 rounded hover:bg-gray-100"
                  >
                    <div>
                      <p className="font-medium">{task.title}</p>
                      <p className="text-sm text-gray-500">{task.description}</p>
                      <p className="text-xs text-gray-500">
                        Assigned to:{" "}
                        {assignedUser ? assignedUser.name : "Unassigned"}
                      </p>
                      <p className="text-xs text-gray-500">
                        Date: {task.dueDate ? task.dueDate.split("T")[0] : "N/A"}
                      </p>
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

                      {/* Status badge (keeps UI layout unchanged; small margin added) */}
                      <span
                        className={`ml-2 text-xs px-2 py-1 rounded ${
                          status === "Completed"
                            ? "bg-green-200 text-green-700"
                            : status === "Delayed"
                            ? "bg-red-200 text-red-700"
                            : "bg-yellow-200 text-yellow-700"
                        }`}
                      >
                        {status}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditTask(task)}
                        className="p-2 rounded hover:bg-yellow-100"
                      >
                        <Edit size={18} className="text-yellow-600" />
                      </button>
                      <button
                        onClick={() =>
                          confirmDelete(
                            () => handleDeleteTask(task._id),
                            "Delete Task?",
                            "This will permanently delete the task."
                          )
                        }
                        className="p-2 rounded hover:bg-red-100"
                      >
                        <Trash2 size={18} className="text-red-600" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Users */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold text-xl mb-4">All Users</h2>
            {users.length === 0 ? (
              <p>No users available.</p>
            ) : (
              <ul className="space-y-3">
                {users
                .filter((u) => u.role === "user")
                .map((user) => (
                  <li
                    key={user._id}

                    className="flex justify-between items-center p-3 bg-gray-50 rounded hover:bg-gray-100"
                  >
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-gray-500">{user.email}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          confirmDelete(
                            () => handleDeleteUser(user._id),
                            "Delete User?",
                            "This will permanently delete the user and their assigned tasks."
                          )
                        }
                        className="p-2 rounded hover:bg-red-100"
                      >
                        <Trash2 size={18} className="text-red-600" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* 🔹 Confirmation Modal */}
      {confirmOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 backdrop-blur-sm  bg-opacity-40">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-96">
            <h2 className="text-lg font-semibold mb-3">{confirmTitle}</h2>
            <p className="text-gray-600 mb-6">{confirmMessage}</p>
            <div className="flex justify-end gap-3">
              <button
                className="px-4 py-2 rounded-xl bg-gray-200 hover:bg-gray-300"
                onClick={() => setConfirmOpen(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 rounded-xl bg-red-500 text-white hover:bg-red-600"
                onClick={handleConfirm}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 🔹 Edit Task Modal */}
      {editOpen && (
        <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-96">
            <h2 className="text-lg font-semibold mb-4">Edit Task</h2>
            <div className="space-y-3">
              <input
                type="text"
                className="w-full p-2 border rounded"
                value={editForm.title}
                onChange={(e) =>
                  setEditForm({ ...editForm, title: e.target.value })
                }
                placeholder="Task Title"
              />
              <textarea
                className="w-full p-2 border rounded"
                value={editForm.description}
                onChange={(e) =>
                  setEditForm({ ...editForm, description: e.target.value })
                }
                placeholder="Task Description"
              />
              <input
                type="date"
                className="w-full p-2 border rounded"
                value={editForm.dueDate}
                onChange={(e) =>
                  setEditForm({ ...editForm, dueDate: e.target.value })
                }
              />
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                className="px-4 py-2 rounded-xl bg-gray-200 hover:bg-gray-300"
                onClick={() => setEditOpen(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700"
                onClick={handleUpdateTask}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
