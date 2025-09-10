"use client";
import React from "react";

function Services() {
  const services = [
    {
      title: "Task Management",
      description:
        "Organize your daily tasks, set priorities, and track progress with ease.",
      icon: "📝",
    },
    {
      title: "Team Collaboration",
      description:
        "Invite team members, assign roles, and work together in real-time.",
      icon: "🤝",
    },
    {
      title: "Deadline Reminders",
      description:
        "Never miss a deadline with our smart notifications and reminders.",
      icon: "⏰",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-14">
          Our <span className="text-indigo-600">Services</span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl hover:-translate-y-1 transition"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
