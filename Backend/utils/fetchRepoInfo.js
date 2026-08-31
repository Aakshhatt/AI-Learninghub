const GITHUB_API = "https://api.github.com/repos";

// Parses a GitHub URL and fetches basic public repo metadata + README.
// Throws a RepoFetchError with a user-facing reason if the repo can't be
// verified (not found, private, rate-limited, etc).
export class RepoFetchError extends Error {
  constructor(message, reason) {
    super(message);
    this.reason = reason;
  }
}

export async function fetchRepoInfo(githubUrl) {
  const match = githubUrl.match(/github\.com\/([^/]+)\/([^/#?]+)/i);
  if (!match) {
    throw new RepoFetchError(
      "That doesn't look like a GitHub repository URL (expected github.com/owner/repo).",
      "invalid_url"
    );
  }

  const [, owner, rawRepo] = match;
  const repo = rawRepo.replace(/\.git$/, "");

  const repoRes = await fetch(`${GITHUB_API}/${owner}/${repo}`, {
    headers: { "User-Agent": "AILearningHub" },
  });

  if (repoRes.status === 404) {
    throw new RepoFetchError(
      "Couldn't find that repository. Make sure it exists and is public.",
      "not_found"
    );
  }

  if (repoRes.status === 403) {
    throw new RepoFetchError(
      "GitHub's API rate limit was hit. Please wait a few minutes and try again.",
      "rate_limited"
    );
  }

  if (!repoRes.ok) {
    throw new RepoFetchError(
      "Couldn't reach GitHub to check that repository. Please try again.",
      "unknown"
    );
  }

  const repoData = await repoRes.json();

  let readme = "";
  try {
    const readmeRes = await fetch(`${GITHUB_API}/${owner}/${repo}/readme`, {
      headers: {
        "User-Agent": "AILearningHub",
        Accept: "application/vnd.github.raw",
      },
    });
    if (readmeRes.ok) {
      readme = (await readmeRes.text()).slice(0, 3000);
    }
  } catch {
    // README is optional — verification still proceeds without it.
  }

  return {
    name: repoData.name,
    description: repoData.description || "",
    language: repoData.language || "",
    topics: repoData.topics || [],
    stars: repoData.stargazers_count,
    isFork: repoData.fork,
    pushedAt: repoData.pushed_at,
    readme,
  };
}
