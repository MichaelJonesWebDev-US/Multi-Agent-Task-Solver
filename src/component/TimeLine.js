import React from "react";

const Timeline = ({ events }) => {
  const getEventIcon = (type) => {
    switch (type) {
      case "info":
        return "📋";
      case "success":
        return "✅";
      case "error":
        return "❌";
      case "agent_update":
        return "👤";
      default:
        return "📝";
    }
  };

  return (
    <div className="timeline">
      {events.map((event, index) => (
        <div key={index} className={`timeline-event ${event.type}`}>
          <div className="timeline-content">
            <p className="timeline-message">
              <span style={{ marginRight: "8px" }}>
                {getEventIcon(event.type)}
              </span>
              {event.message}
            </p>
            <div className="timeline-time">
              <span>🕒</span>
              {event.timestamp.toLocaleTimeString()}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Timeline;
