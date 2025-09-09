import React from "react";
import ProgressBar from "./ProgressBar";

const AgentStatus = ({ agent }) => {
  const getStatusText = (status) => {
    switch (status) {
      case "pending":
        return "Pending";
      case "processing":
        return "Processing";
      case "completed":
        return "Completed";
      case "error":
        return "Error";
      default:
        return status;
    }
  };

  return (
    <div className="agent-card">
      <div className="agent-name">{agent.name}</div>
      <div className="agent-status">
        <div className={`status-indicator status-${agent.status}`}></div>
        <span>{getStatusText(agent.status)}</span>
      </div>
      <ProgressBar progress={agent.progress} status={agent.status} />
    </div>
  );
};

export default AgentStatus;
