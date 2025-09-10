"use client";
import React from "react";

const ApiPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 p-10">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <h1 className="text-5xl font-extrabold text-center text-gray-900 dark:text-white mb-6">
          ⚡ API Reference
        </h1>
        <p className="text-center text-lg text-gray-600 dark:text-gray-300 mb-12">
          Integrate Task Manager with your applications using our REST API.
        </p>

        <div className="space-y-10">
          {/* Section 1 */}
          <article className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              🔑 Authentication
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              All API requests require JWT-based authentication. First, log in to obtain
              an access token, then include it in your request headers as:
            </p>
            <pre className="bg-gray-100 dark:bg-gray-700 text-sm p-4 rounded-lg mt-3 overflow-x-auto">
              {`Authorization: Bearer <your_token>`}
            </pre>
          </article>

          {/* Section 2 */}
          <article className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              📌 Example Endpoint: Create Task
            </h2>
            <pre className="bg-gray-100 dark:bg-gray-700 text-sm p-4 rounded-lg overflow-x-auto">
              {`POST /api/tasks
Content-Type: application/json

{
  "title": "Complete Project",
  "description": "Finish API integration",
  "priority": "High",
  "dueDate": "2025-09-15"
}`}
            </pre>
          </article>
        </div>
      </div>
    </div>
  );
};

export default ApiPage;
