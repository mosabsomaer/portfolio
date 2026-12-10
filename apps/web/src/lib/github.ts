type Repo = { name: string; stargazers_count: number };

let starsRequest: Promise<Map<string, number>> | undefined;

async function fetchStars(user: string): Promise<Map<string, number>> {
	try {
		const response = await fetch(
			`https://api.github.com/users/${user}/repos?per_page=100`,
			{ headers: { Accept: "application/vnd.github+json" } },
		);
		if (!response.ok) return new Map();
		const repos = (await response.json()) as Repo[];
		return new Map(repos.map((repo) => [repo.name, repo.stargazers_count]));
	} catch {
		return new Map();
	}
}

/** Star counts by repo name, fetched once per build. Empty when GitHub is unreachable or rate-limited. */
export function getStars(user: string): Promise<Map<string, number>> {
	starsRequest ??= fetchStars(user);
	return starsRequest;
}
