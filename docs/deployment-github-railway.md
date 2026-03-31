# GitHub + Railway Deployment

This project is now structured so the local static frontend can be deployed as a public website through a GitHub repo and a Railway service.

## Deployment Shape

- `frontend/` contains the static site.
- `server.js` serves the static site and exposes `/health`.
- `package.json` gives Railway a `start` command.
- `railway.json` provides a simple Railway deploy contract.

## Local Check Before You Push

From the project root:

```powershell
node server.js
```

Then open:

- `http://localhost:3000`
- `http://localhost:3000/health`

## Recommended GitHub Flow

1. Initialize a repo in this folder if one does not exist:

```powershell
git init
git add .
git commit -m "Initial deployable BDC Sniper site"
```

2. Create a new empty GitHub repo, for example `bdc-sniper`.

3. Add the remote and push:

```powershell
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

## Recommended Railway Flow

1. Create a new Railway project.
2. Choose `Deploy from GitHub repo`.
3. Connect the GitHub repository that contains this project.
4. Keep the root directory as the repository root.
5. Railway should detect `package.json` and run `node server.js`.
6. After deploy, confirm the service health endpoint:

- `/health`

## Domain And Review Flow

- Use the default Railway domain first.
- Share that URL with friends for the first review round.
- Once the product direction is stable, add a custom domain.

## Update Loop

For each product iteration:

1. Regenerate `frontend/data.js` if research data changed.
2. Commit the updated frontend and data artifacts.
3. Push to GitHub.
4. Railway redeploys automatically from the connected repo.

## Current Limits

- This deploy shape serves the existing static build only.
- There is no backend refresh job yet.
- Data updates still depend on rerunning the local research scripts and recommitting the generated frontend payload.
