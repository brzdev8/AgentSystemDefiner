# AgentSystemDefiner

**Framework for building and managing context-aware, agent-based application workflows and user interfaces.**

AgentSystemDefiner is a robust framework designed to streamline the development of sophisticated, dynamic application systems powered by interacting agents. It focuses on managing complex workflows, orchestrating agent interactions, establishing context-aware policies, and providing comprehensive mechanisms for user interface and API connectivity.

## ✨ Features

*   **Context-Aware Workflows:** Define and manage complex application workflows based on real-time context.
*   **Agent Management:** Comprehensive modules for managing agent sessions, defining contributions, and loading dynamic plugin use cases.
*   **Core Configuration:** Centralized definitions for routing, models, and system policies.
*   **API Integration:** Facilitate connection to external services and define action schemas for agent execution.
*   **System Utilities:** Tools for managing caching, form field processing, and file/download hook operations.
*   **Testing Suite:** Extensive unit and flow testing to ensure reliability across all agent and core logic.
*   **Modular Design:** Supports clear separation between core logic, agent architecture, APIs, and front-end components.

## 🚀 Getting Started

### Prerequisites

You will need [Docker](https://www.docker.com/) installed to run the development and application environment provided by the `dockerfile`.

### Installation

1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/brzdev8/AgentSystemDefiner.git
    cd AgentSystemDefiner
    ```

2.  **Build the Environment:**
    Execute the provided Dockerfile to set up the necessary application environment and dependencies.
    ```bash
    docker build -t agent-system-definer .
    ```

3.  **Run the Application:**
    Start the designed agent system. Specific commands will depend on the entry point defined in the Dockerfile.
    ```bash
    docker run <agent-system-definer-image>
    ```

## 🏗️ Architecture

The framework is divided into core modules responsible for defining and executing agent behaviors:

*   **Core Management (`src/core/`):** Houses the foundational logic, including state management, model configuration (`model_config.ts`), routing (`route_tree.ts`), agent logic (`worker_logic.ts`), and plugin management (`plugin_manager_load_plugin_use_case.ts`).
*   **API Layer (`src/api/`):** Defines the necessary schemas and clients for interacting with external systems and publishing agent actions (`api_schema.ts`, `api_client.ts`, `action_definitions.ts`).
*   **Agent Specifics (`src/agent/`):** Manages the lifecycle and interactions of individual agents.
*   **Utility Functions (`src/utils/`):** Provides reusable functions for operational tasks, caching, text manipulation, and hook handling.
*   **Presentation Layer:** Contains interface definitions and state handling for the application frontend.

## 🧪 Testing

The repository includes a comprehensive testing suite designed to ensure the integrity of all system components.

Running the test suite:
```bash
# Depending on your setup, this command is presumed to execute defined tests.
npm test
```