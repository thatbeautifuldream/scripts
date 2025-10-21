import { Octokit } from "octokit";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";

async function fetchAllRepos(username: string, token: string) {
  const octokit = new Octokit({ auth: token });

  console.log(`Fetching repositories for ${username}...`);

  const repos = await octokit.paginate(octokit.rest.repos.listForUser, {
    username,
    per_page: 100,
  });

  // Ensure out directory exists
  await mkdir("out", { recursive: true });

  const filename = join("out", `${username}_repos.json`);
  await Bun.write(filename, JSON.stringify(repos, null, 2));
  console.log(`✓ Saved ${repos.length} repositories to ${filename}`);
}

const username = process.env.GITHUB_USERNAME;
const token = process.env.GITHUB_TOKEN;

if (!username) {
  console.error(
    "Error: GITHUB_USERNAME is required. Set it in .env file or environment variables."
  );
  process.exit(1);
}

if (!token) {
  console.error(
    "Error: GITHUB_TOKEN is required. Set it in .env file or environment variables."
  );
  process.exit(1);
}

fetchAllRepos(username, token).catch(console.error);
