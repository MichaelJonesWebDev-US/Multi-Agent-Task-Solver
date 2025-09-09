import React from "react";
import ProgressBar from "./ProgressBar";

const AgentStatus = ({ agent }) => {
  const getStatusText = (status) => {
    switch (status) {
      case "pending":
        return "Waiting to start";
      case "processing":
        return "Processing request";
      case "completed":
        return "Task completed";
      case "error":
        return "Processing error";
      default:
        return status;
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending":
        return "⏱️";
      case "processing":
        return "🔄";
      case "completed":
        return "✅";
      case "error":
        return "❌";
      default:
        return "";
    }
  };

  return (
    <div className="agent-card">
      <div className="agent-name">
        <span>{getStatusIcon(agent.status)}</span>
        {agent.name}
      </div>
      <div className="agent-status">
        <div className={`status-indicator status-${agent.status}`}></div>
        <span className="status-text">{getStatusText(agent.status)}</span>
      </div>
      <ProgressBar progress={agent.progress} status={agent.status} />
    </div>
  );
};

export default AgentStatus;
