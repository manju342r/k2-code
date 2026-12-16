const formatStars = (stars: number) =>
  stars < 1000 ? String(stars) : `${Math.floor(stars / 1000)}k+`;

// Runs at build time, so each deploy picks up the current count.
// Release builds pass K2CODE_GITHUB_STARS because Vercel's shared IPs get rate limited.
async function fetchGithubStars(): Promise<string> {
  const releaseStars = Number(process.env.K2CODE_GITHUB_STARS);
  if (Number.isInteger(releaseStars) && releaseStars > 0) return formatStars(releaseStars);
  const token = process.env.GITHUB_TOKEN;
  try {
    const response = await fetch("https://api.github.com/repos/manju342r/k2-code", {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!response.ok) throw new Error(`GitHub API responded ${response.status}`);
    const { stargazers_count: stars } = (await response.json()) as { stargazers_count: number };
    return formatStars(stars);
  } catch (error) {
    // The standalone project may not have a public GitHub repository yet.
    // Keep the site buildable and avoid publishing a fabricated count.
    console.warn("Could not fetch GitHub stars; displaying an unknown count", error);
    return "?";
  }
}

export const MARKETING_STATS = {
  githubStars: await fetchGithubStars(),
  users: "500,000",
} as const;
