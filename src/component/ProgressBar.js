import React from "react";

const ProgressBar = ({ progress, status }) => {
  return (
    <div className="progress-container">
      <div className="progress-info">
        <span className="progress-label">Progress</span>
        <span className="progress-percentage">{progress}%</span>
      </div>
      <div className="progress-bar">
        <div
          className={`progress-fill progress-${status}`}
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;
