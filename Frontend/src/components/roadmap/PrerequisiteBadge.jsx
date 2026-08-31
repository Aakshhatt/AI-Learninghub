import React from "react";

const PrerequisiteBadge = ({ prerequisite }) => {
  if (!prerequisite) return null;

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20">
      <span className="text-xs">🔗</span>

      <span className="text-xs font-medium text-blue-300">
        Prerequisite: {prerequisite}
      </span>
    </div>
  );
};

export default PrerequisiteBadge;