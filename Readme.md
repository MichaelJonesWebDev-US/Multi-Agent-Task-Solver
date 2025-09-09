# Multi-Agent Request System

A React-based application that simulates a multi-agent system for
processing business requests with real-time progress visualization.

## Live Demo

[View on
CodeSandbox](https://github.com/MichaelJonesWebDev-US/multi-agent-task-solver)

## Overview

This project implements a interactive UI where users can submit business
requests and monitor the processing through a simulated multi-agent
system. The system demonstrates three agents working sequentially
(Planning, Execution, and Aggregation) with real-time progress updates.

## Core Requirements Implemented

-   ✅ **Input**: Text-based business request submission
-   ✅ **Planning**: System determines needed agents and tasks
-   ✅ **Execution**: Agents complete tasks with progress tracking
-   ✅ **Aggregation**: Results combined into final answer
-   ✅ **Visibility**: Real-time progress updates for each agent
-   ✅ **FullStack UI**: Interactive interface with progress
    visualization
-   ✅ **Event-driven updates**: Simulated SSE for real-time feedback
-   ✅ **Smooth animations**: CSS transitions and progress indicators
-   ✅ **Error handling**: Retry mechanism with user feedback

## Design Decisions

### Architecture

-   **Component-based structure**: Separated concerns with dedicated
    components for each UI element
-   **Mock service layer**: Simulated backend functionality to focus on
    frontend polish
-   **State management**: React hooks for efficient state handling
-   **CSS-in-JS approach**: Modular styling with clear visual hierarchy

### UI/UX Choices

-   **Timeline visualization**: Chronological event tracking for clear
    process understanding
-   **Color-coded status**: Intuitive color system (blue=processing,
    green=complete, red=error)
-   **Animated progress indicators**: Pulsing animations for active
    processes
-   **Responsive design**: Grid-based layout that works on various
    screen sizes
-   **Immediate feedback**: Real-time updates without page refresh

### Technical Implementation

-   **Simulated SSE**: Mock event system instead of WebSockets for
    simplicity
-   **Progress simulation**: Incremental progress updates for realistic
    feel
-   **Error boundary**: Graceful error handling with retry functionality
-   **Modular components**: Reusable and testable component structure

## Trade-offs (24-Hour Constraint)

Due to the time constraint, several trade-offs were made:

1.  **Backend Simulation**:
    -   Used mock services instead of real WebSockets/SSE
    -   Simulated agent processing rather than integrating with real AI
        agents
2.  **Simplified Agent Logic**:
    -   Fixed three-agent structure instead of dynamic agent selection
    -   Sequential processing rather than parallel execution
3.  **Basic Error Handling**:
    -   Simple retry mechanism rather than comprehensive error recovery
    -   Mock error simulation instead of real error cases
4.  **UI Polish**:
    -   Functional animations but limited micro-interactions
    -   Basic responsive design without mobile-specific optimizations
5.  **Testing**:
    -   Manual testing instead of comprehensive test suite
    -   Focus on core functionality over edge cases

## Installation & Setup

### Prerequisites

-   Node.js (v14 or higher)
-   npm or yarn

### Running in CodeSandbox(Github)

1.  Visit the [Live Demo
    link](https://github.com/MichaelJonesWebDev-US/multi-agent-task-solver)
2.  No installation needed - runs directly in browser
3.  Fork the sandbox to make your own changes

### Running Locally

``` bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd multi-agent-task-solver

# Install dependencies
npm install

# Start development server
npm start

# Open browser and navigate to http://localhost:3000
```

## Testing the System

### Manual Testing Procedure

1.  **Submit a Business Request**
    -   Enter text in the textarea (e.g., "Analyze Q3 sales data")
    -   Click "Submit Request" button
2.  **Monitor Progress**
    -   Watch the three agent cards update in sequence
    -   Observe progress bars filling from 0% to 100%
    -   Follow the timeline events in chronological order
3.  **View Final Result**
    -   See the aggregated result after all agents complete
    -   Note how your original request is incorporated
4.  **Test Error Handling** (Optional)
    -   Temporarily modify `mockAgentService.js` to throw an error
    -   Submit a request to see error state and retry option

### Test Scenarios

  ------------------------------------------------------------------------
  Test Case         Input Example            Expected Outcome
  ----------------- ------------------------ -----------------------------
  Normal flow       "Create marketing plan"  All agents complete
                                             successfully

  Empty submit      (empty)                  Form validation prevents
                                             submission

  Long text         Paragraphs of text       System handles without layout
                                             issues

  UI responsiveness Interact during          UI remains responsive
                    processing               
  ------------------------------------------------------------------------

### Expected Behavior

-   Each request takes \~10-15 seconds to complete
-   Agents process sequentially: Planning → Execution → Aggregation
-   Timeline shows minimum of 10 events during processing
-   Final result incorporates the original request text

## Project Structure

    src/
      components/
        AgentStatus.js    # Individual agent status card
        ProgressBar.js    # Visual progress indicator
        RequestForm.js    # User input form
        Timeline.js       # Processing history timeline
      services/
        mockAgentService.js  # Simulates agent processing
        sseService.js        # Mock Server-Sent Events
      App.js             # Main application component
      App.css            # Application styles
      index.js           # Application entry point
      index.css          # Global styles

## Future Enhancements

With more time, the system could be improved with:

1.  **Real Backend Integration**
    -   Actual WebSockets/SSE for real-time communication
    -   Integration with real AI agents or processing services
2.  **Dynamic Agent System**
    -   Intelligent agent selection based on request content
    -   Parallel processing capabilities
3.  **Advanced Features**
    -   Request history and persistence
    -   Multiple request processing
    -   Agent configuration options
4.  **Enhanced UI/UX**
    -   More detailed agent information
    -   Process customization options
    -   Advanced visualization (charts, graphs)
5.  **Testing**
    -   Comprehensive test suite
    -   End-to-end testing
    -   Performance testing

## License

This project is created for demonstration purposes of my assignment(Michael Jones).
