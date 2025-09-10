"use client";
import React from "react";

const Support = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 dark:from-gray-900 dark:to-gray-800 p-10">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <h1 className="text-5xl font-extrabold text-center text-gray-900 dark:text-white mb-6">
          💬 Support
        </h1>
        <p className="text-center text-lg text-gray-600 dark:text-gray-300 mb-12">
          Need help with Task Manager? We're here to guide you every step of the way.
        </p>

        <div className="space-y-10">
          {/* Section 1 */}
          <article className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              🛟 Getting Help
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Check out our <strong>Documentation</strong> to find
              answers to common questions like task creation, account setup, and managing teams.  
              Most issues can be resolved quickly by following our step-by-step guides.
            </p>
          </article>

          {/* Section 2 */}
          <article className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              📩 Contact Support
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              If you’re still facing issues, feel free to reach out to our support team.  
              You can email us at <a href="mailto:nexcorealliance@gmail.com" className="text-blue-600 dark:text-blue-400 underline">support@taskmanager.com</a>  
              or open a support ticket from your dashboard.
            </p>
          </article>
        </div>
      </div>
    </div>
  );
};

export default Support;
