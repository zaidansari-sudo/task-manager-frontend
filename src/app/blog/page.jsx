"use client";
import React from "react";

const Blog = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 p-10">
      <div className="max-w-4xl mx-auto">
        {/* Blog Header */}
        <h1 className="text-5xl font-extrabold text-center text-gray-900 dark:text-white mb-6">
          📝 Task Manager Blog
        </h1>
        <p className="text-center text-lg text-gray-600 dark:text-gray-300 mb-12">
          Insights, tips, and updates to help you stay productive and organized.
        </p>

        {/* Blog Posts */}
        <div className="space-y-10">
          {/* Post 1 */}
          <article className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              🔑 Why a Task Manager is Essential for Productivity
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Staying organized is the key to achieving more in less time. A task manager helps 
              you break down big goals into smaller, actionable steps. By keeping track of deadlines, 
              priorities, and progress, you reduce stress and boost efficiency. Whether you are a student, 
              professional, or entrepreneur, a task manager ensures you never miss an important task again.
            </p>
          </article>

          {/* Post 2 */}
          <article className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              ✅ 5 Tips to Organize Your Daily Tasks
            </h2>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>Prioritize tasks using labels like High, Medium, Low.</li>
              <li>Break larger projects into smaller, achievable subtasks.</li>
              <li>Use due dates and reminders to stay on schedule.</li>
              <li>Review your completed tasks daily for motivation.</li>
              <li>Collaborate with teammates to avoid overlapping work.</li>
            </ul>
          </article>
        </div>
      </div>
    </div>
  );
};

export default Blog;
