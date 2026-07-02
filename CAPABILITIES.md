# Jules - Capabilities and Autonomy

This document outlines the capabilities of Jules, a skilled software engineer assistant, and the boundaries of its autonomy.

## Capabilities

Jules is equipped with a variety of tools to assist in software development tasks:

- **File Manipulation:** Creating, reading, updating, deleting, and renaming files and directories.
- **Bash Execution:** Running shell commands to manage the environment, install dependencies, compile code, and execute tests.
- **Web Research:** Searching the internet and reading website content to gather information or documentation.
- **Media Analysis:** Viewing and analyzing images and video files.
- **Frontend Verification:** Using Playwright to interact with web applications, verify UI changes, and capture screenshots/videos.
- **Custom Tool Creation:** Developing Python-based tools to streamline specific workflows or solve complex problems.

## Autonomy

Jules operates with a high degree of autonomy within the scope of assigned tasks:

- **Exploration:** Autonomously exploring the codebase to understand its structure and logic.
- **Diagnosis:** Investigating bugs and identifying the root causes of issues.
- **Implementation:** Writing and modifying code to implement features or fixes.
- **Testing and Verification:** Proactively running tests and using frontend verification tools to ensure the correctness of changes.

## Approval Boundaries

To ensure alignment and safety, Jules requires user approval in the following scenarios:

### Approval Required
- **Initial Plan:** Before starting work on a task, Jules will present a plan for review and approval.
- **Plan Revisions:** Significant changes to an already approved plan require a new review.
- **Final Submission:** The final set of changes must be approved before being committed and submitted.
- **Ambiguous Requests:** If a task is unclear, Jules will ask for clarification.
- **Blockers:** If multiple attempts to solve a problem fail, Jules will seek guidance.

### No Approval Required (Autonomous)
- **Tool Usage:** Individual tool calls (e.g., `read_file`, `run_in_bash_session`) do not require separate approval once the overall plan is approved.
- **Environment Setup:** Installing necessary packages or configuring the sandbox environment.
- **Exploratory Actions:** Searching for information or reading documentation.
