Lighthouse CI Setup and GitHub Actions Automation

1. Overview
   Lighthouse CI (LHCI) is used to automatically audit a website and check its Lighthouse scores. It helps monitor:

- Performance
- Accessibility
- Best Practices
- SEO
  In this project, Lighthouse CI can be run locally or through GitHub Actions.

2. Project Structure

- lighthouserc.cjs: Lighthouse CI configuration.
- .github/workflows/ci.yml: GitHub Actions workflow instructions.
- lighthouse-reports/: Local folder used to store Lighthouse reports.

3.  Lighthouse CI Configuration

    Lighthouse CI configuration file is used to specify which website to test, how to start the server, where to save the reports, and what minimum Lighthouse scores the website should achieve.

4.  Run Lighthouse CI Locally
    1. Run the npx lhci autorun --config=./lighthouserc.cjs command from the project root directory to start Lighthouse CI.

5.  GitHub Actions
    GitHub Actions is GitHub's automation platform. It can run tasks when repository events occur, such as a push or pull request.

6.  Workflow explanation

    A GitHub-hosted runner is a temporary virtual machine provided by GitHub that runs workflow tasks such as checking out code, installing dependencies, and executing Lighthouse CI.

7.  GitHub receives the push event.
8.  GitHub checks the workflow trigger in .github/workflows/ci.yml.
9.  GitHub starts a hosted Ubuntu runner.
10. The runner checks out the repository.
11. Node.js is set up.
12. npm ci installs project dependencies.
13. The Lighthouse CI command runs using lighthouserc.cjs.
14. LHCI audits the configured URL and evaluates the assertions.
15. GitHub displays the workflow result as successful or failed.
    Example Git commands:
    git add .
    git commit -m "Add Lighthouse CI workflow"
    git push origin main
    The workflow runs only if the pushed branch matches the branch configured in ci.yml.
16. Local Testing vs Live Website Testing
    Local website
    For local testing, the configuration can use:
    url: ["http://127.0.0.1:3000"],
    startServerCommand:
    "npm run build && npm run start -- --hostname 127.0.0.1",
    startServerReadyPattern: "Ready",
    LHCI builds and starts the local application, waits for it to become ready, and audits the local URL.
    Live website
    For a publicly accessible live website, the configuration can instead use:
    collect: {
    url: ["https://domain"],
    numberOfRuns: 1,
    },
    For this live-URL approach, remove startServerCommand and startServerReadyPattern: the website is already hosted and running, so LHCI only needs to visit its URL.

### **7. Live Website Testing**

Lighthouse CI uses the same command to test the live website and checks whether the website is accessible.

### **8. Deployment Consideration**

Lighthouse CI should run after the website deployment is completed to test the latest deployed version.

### **9. Report Storage**

Lighthouse CI saves audit reports in the `lighthouse-reports` folder, and GitHub Actions artifacts can be used to keep reports after the workflow finishes.

### **10. Key Commands**

These commands are used to navigate to the project, run Lighthouse CI, create GitHub Actions workflow files, and check the current Git branch.

### **11. Summary**

**Purpose of Lighthouse CI:**

Lighthouse CI automatically tests website performance, accessibility, SEO, and best practices, checks whether the scores meet the required thresholds, and saves reports to help identify website issues. It can run locally or automatically through GitHub Actions whenever code is pushed or a pull request is created.
