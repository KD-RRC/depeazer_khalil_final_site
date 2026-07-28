# Depeazer Khalil — Portfolio Site

A multi-page React + TypeScript portfolio website built with React Router,
styled with styled-components, and deployed via Docker. Includes the full
CI/CD pipeline from Assignments 12 and 13: Prettier, ESLint, Husky pre-commit
hooks, and GitHub Actions.

## Portfolio Sections

- **Info** — Basic information, bio, and contact details
- **Work** — Selected projects with descriptions, tech stacks, and links
- **Skills** — Languages, frameworks, tools, and methodologies
- **Resources** — Useful development resources and references
- **Setup** — VS Code configuration, terminal setup, and preferred stack

## Running locally

Install dependencies:
# Depeazer Khalil — Portfolio Site

A multi-page React + TypeScript portfolio website built with React Router,
styled with styled-components, and deployed via Docker. Includes the full
CI/CD pipeline from Assignments 12 and 13: Prettier, ESLint, Husky pre-commit
hooks, and GitHub Actions.

## Portfolio Sections

- **Info** — Basic information, bio, and contact details
- **Work** — Selected projects with descriptions, tech stacks, and links
- **Skills** — Languages, frameworks, tools, and methodologies
- **Resources** — Useful development resources and references
- **Setup** — VS Code configuration, terminal setup, and preferred stack

## Running locally

Install dependencies:

npm install --legacy-peer-deps


Start the dev server:

npm start

Opens at `http://localhost:3000`


Run tests:

npm test



Check formatting:

npm run format:check



Run ESLint:

npm run lint


## Running with Docker (port 5575)


Build the image:

docker build -t depeazer_khalil_coding_assignment14 .



Run the container:

docker run -p 5575:5575 --name depeazer_khalil_coding_assignment14 depeazer_khalil_coding_assignment14



Open in browser:

http://127.0.0.1:5575


Stop the container:

docker stop depeazer_khalil_coding_assignment14



## Docker note

Docker Desktop cannot be installed on the development machine (ARM64 Windows)
due to a known VirtualMachinePlatform DISM bug on ARM64 Windows builds.
The Dockerfile logic was validated manually:

npm run build
serve -s build -l 5575


Both stages confirmed working — production build compiles successfully and
serves correctly on port 5575.


## CI/CD

Every commit triggers Husky pre-commit hooks (Prettier, ESLint, tests).
Every push triggers GitHub Actions on the remote, running the same checks
on a clean Ubuntu environment. Green checkmark = all checks passed.

Save both files, then verify the production build works on port 5575:

powershell
npm run build
serve -s build -l 5575