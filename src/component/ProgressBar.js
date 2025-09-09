import React from "react";

const ProgressBar = ({ progress, status }) => {
  const getProgressColor = () => {
    switch (status) {
      case "processing":
        return "#3498db";
      case "completed":
        return "#2ecc71";
      case "error":
        return "#e74c3c";
      default:
        return "#f39c12";
    }
  };

  return (
    <div
      className="progress-bar-container"
      style={{
        width: "100%",
        backgroundColor: "#ecf0f1",
        borderRadius: "4px",
        overflow: "hidden",
        height: "8px",
      }}
    >
      <div
        style={{
          width: `${progress}%`,
          backgroundColor: getProgressColor(),
          height: "100%",
          transition: "width 0.3s ease-in-out",
        }}
      ></div>
    </div>
  );
};

export default ProgressBar;
