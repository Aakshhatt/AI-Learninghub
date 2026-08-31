import React from "react";
import DashboardLayout from "../layouts/DashboardLayout";

const History = ({ user, onLogout }) => {
  return (
    <DashboardLayout user={user} onLogout={onLogout} title="Learning History">
      <div className="max-w-3xl mx-auto bg-brand-navy border border-white/10 rounded-2xl p-8 text-center text-gray-400">
        No learning history yet. Start a course to see it here.
      </div>
    </DashboardLayout>
  );
};

export default History;