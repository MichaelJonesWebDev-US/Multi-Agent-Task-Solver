// Mock service to simulate agent processing
export const mockAgentSystem = async (requestText, eventSource) => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Simulate an error for testing
  if (requestText.toLowerCase().includes("error")) {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    throw new Error(
      "Simulated processing error - please try a different request"
    );
  }

  // Initialize all agents at once with "waiting" status
  const agents = [
    { id: 1, name: "Planning Agent", status: "waiting", progress: 0 },
    { id: 2, name: "Execution Agent", status: "waiting", progress: 0 },
    { id: 3, name: "Aggregation Agent", status: "waiting", progress: 0 },
  ];

  // Send initial state for all agents
  agents.forEach((agent) => {
    simulateAgentUpdate(eventSource, agent);
  });

  // Send thinking emoji at the bottom
  const thinkingEvent = new MessageEvent("message", {
    data: JSON.stringify({
      type: "thinking",
      emoji: "🤔",
      message: "Processing your request...",
    }),
  });
  eventSource.onmessage(thinkingEvent);

  // Simulate planning agent
  agents[0].status = "processing";
  simulateAgentUpdate(eventSource, agents[0]);

  for (let i = 0; i <= 100; i += 10) {
    await new Promise((resolve) => setTimeout(resolve, 400));
    agents[0].progress = i;
    simulateAgentUpdate(eventSource, agents[0]);
  }

  agents[0].status = "completed";
  simulateAgentUpdate(eventSource, agents[0]);

  // Simulate execution agent
  agents[1].status = "processing";
  simulateAgentUpdate(eventSource, agents[1]);

  for (let i = 0; i <= 100; i += 20) {
    await new Promise((resolve) => setTimeout(resolve, 800));
    agents[1].progress = i;
    simulateAgentUpdate(eventSource, agents[1]);
  }

  agents[1].status = "completed";
  simulateAgentUpdate(eventSource, agents[1]);

  // Simulate aggregation agent
  agents[2].status = "processing";
  simulateAgentUpdate(eventSource, agents[2]);

  for (let i = 0; i <= 100; i += 25) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    agents[2].progress = i;
    simulateAgentUpdate(eventSource, agents[2]);
  }

  agents[2].status = "completed";
  simulateAgentUpdate(eventSource, agents[2]);

  // Keep all agents visible with completed status
  await new Promise((resolve) => setTimeout(resolve, 800));

  // Remove thinking emoji before showing final result
  const clearThinkingEvent = new MessageEvent("message", {
    data: JSON.stringify({
      type: "clear_thinking",
    }),
  });
  eventSource.onmessage(clearThinkingEvent);

  // Send final result
  const event = new MessageEvent("message", {
    data: JSON.stringify({
      type: "final_result",
      result: `Analysis Complete\n\nRequest: "${requestText}"\n\nSummary:\nOur analysis team has processed your request and generated comprehensive insights. The planning phase established the optimal approach, the execution phase gathered and processed relevant data, and the aggregation phase synthesized everything into actionable recommendations.\n\nKey Findings:\n• Identified 3 main opportunity areas\n• Developed 5 strategic recommendations\n• Created implementation timeline\n\nNext Steps:\nReview the detailed recommendations and schedule a follow-up discussion to implement the strategy.`,
    }),
  });

  eventSource.onmessage(event);
};

const simulateAgentUpdate = (eventSource, agentData) => {
  const event = new MessageEvent("message", {
    data: JSON.stringify({
      type: "agent_update",
      agent: agentData,
    }),
  });

  eventSource.onmessage(event);
};
