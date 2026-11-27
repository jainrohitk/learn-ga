# Learn GitHub Actions

A minimal Node.js application with local tests and a GitHub Actions CI workflow.
It uses Node.js's built-in test runner and has no external dependencies.

## Run locally

Install Node.js 24 LTS (including npm) and make sure it is on your PATH.
Then run these commands from the repository root:

```sh
npm ci
npm start
npm start -- "GitHub Actions"
npm test
```

## Project structure

- `src/index.js`: example application and greeting function.
- `test/index.test.js`: unit tests and a command-line application test.
- `.github/workflows/ci.yml`: GitHub Actions workflow.
- `package.json`: application metadata and npm scripts.
- `package-lock.json`: committed lockfile for reproducible `npm ci` installs.

## Try GitHub Actions

1. Commit and push this project to GitHub.
2. Open the repository's **Actions** tab and select **Node.js CI**.
3. Inspect the install, test, and application steps in the run logs.
4. You can also select **Run workflow** once the workflow is on the default branch.

The workflow runs on pushes, pull requests, and manual dispatch. It uses an
Ubuntu runner with Node.js 24 and read-only repository permissions.

To experiment, add steps to the workflow and add tests in files named
`*.test.js`. Run `npm test` locally before pushing. A failed assertion makes
both the local test command and the CI test step fail.

This starter runs a Node.js application in GitHub Actions; it is not a reusable
JavaScript action with an `action.yml`. Local tests check application behavior;
the workflow itself runs on GitHub.
