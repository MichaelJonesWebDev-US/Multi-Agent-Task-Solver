import React from "react";

const Timeline = ({ events }) => {
  return (
    <div className="timeline">
      {events.map((event, index) => (
        <div key={index} className={`timeline-event ${event.type}`}>
          <div className="timeline-content">
            <p className="timeline-message">{event.message}</p>
            <div className="timeline-time">
              {event.timestamp.toLocaleTimeString()}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Timeline;
