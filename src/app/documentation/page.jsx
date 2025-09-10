"use client";
import React from "react";

const Documentation = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 dark:from-gray-900 dark:to-gray-800 p-10">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <h1 className="text-5xl font-extrabold text-center text-gray-900 dark:text-white mb-6">
          📚 Documentation
        </h1>
        <p className="text-center text-lg text-gray-600 dark:text-gray-300 mb-12">
          Learn how to use Task Manager efficiently with our simple guides.
        </p>

        <div className="space-y-10">
          {/* Section 1 */}
          <article className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              🚀 Getting Started
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              To begin using Task Manager, create an account, log in, and set up your profile.
              Once logged in, you can start creating tasks, assigning deadlines, and tracking
              your progress. Navigate to the Dashboard for a full overview of your daily work.
            </p>
          </article>

          {/* Section 2 */}
          <article className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              🛠 Managing Tasks
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              You can create tasks with a title, description, priority, and due date. Tasks can
              be marked as complete, edited, or deleted anytime. Use the filters and search bar
              to quickly find the tasks you need.
            </p>
          </article>
        </div>
      </div>
    </div>
  );
};

export default Documentation;
