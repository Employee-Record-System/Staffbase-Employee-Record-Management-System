---
description: How to set up the Jenkins CI/CD pipeline for the Employee Record System
---

This workflow guides you through setting up Jenkins to automate the building, testing, and deployment of the Employee Record System.

### Prerequisites
1.  **Jenkins Installed**: Ensure Jenkins is running (you mentioned port 8090).
2.  **Plugins Required**:
    -   `Pipeline`
    -   `Docker Pipeline`
    -   `NodeJS`
3.  **Global Tool Configuration** (Manage Jenkins > Tools):
    -   **JDK**: Configure Java 17 or higher.
    -   **NodeJS**: Add an installation named `node` (version 20+).
    -   **Docker**: Ensure Docker Desktop is running and in your system PATH.

### Steps to Create the Pipeline

1.  **Commit Your Code**:
    Jenkins "Pipeline from SCM" needs a commit to work. Run these in your project folder:
    ```powershell
    git add .
    git commit -m "Add Jenkinsfile and project files"
    git branch -M main
    ```

2.  **Create a New Job**:
    -   Open [http://localhost:8090](http://localhost:8090).
    -   Click **New Item** > Enter `Employee-System` > Select **Pipeline** > Click **OK**.

3.  **Configure Pipeline**:
    -   Scroll to **Pipeline**.
    -   Definition: **Pipeline script from SCM**.
    -   SCM: **Git**.
    -   Repository URL: Your project folder path (e.g., `E:\Employee Record System UI Design`).
    -   Branch Specifier: `*/main`.
    -   Script Path: `Jenkinsfile`.

4.  **Run the Pipeline**:
    -   Click **Build Now**.
    -   Check **Console Output** if it fails.

### Troubleshooting
- **Git Error**: If it says "couldn't find remote ref", ensure you have committed at least once (Step 1).
- **Docker Error**: Ensure Docker Desktop is running.
- **Node Error**: Ensure the NodeJS tool in Jenkins is named exactly `node`.
