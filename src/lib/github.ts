export interface Release {
  name: string;
  tag: string;
  date: Date;
  url: string;
}

const cache = new Map<string, Release[]>();

/**
 * Latest releases of a public GitHub repo, read once at build time.
 * Never breaks the build: if GitHub is slow, down or rate-limited, it returns [].
 * In GitHub Actions the built-in GITHUB_TOKEN is used, which allows far more requests.
 */
export async function getReleases(repo: string, limit = 6): Promise<Release[]> {
  if (cache.has(repo)) return cache.get(repo)!;
  let out: Release[] = [];
  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'bassamtiano.com-build',
    };
    const token = process.env.GITHUB_TOKEN;
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=${limit}`, {
      headers,
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) {
      const json = (await res.json()) as any[];
      out = json
        .filter((r) => !r.draft)
        .map((r) => ({
          name: r.name || r.tag_name,
          tag: r.tag_name,
          date: new Date(r.published_at ?? r.created_at),
          url: r.html_url,
        }));
    } else {
      console.warn(`[github] ${repo}: releases request returned ${res.status}; skipping the Updates list.`);
    }
  } catch (err) {
    console.warn(`[github] ${repo}: could not reach GitHub (${(err as Error).message}); skipping the Updates list.`);
  }
  cache.set(repo, out);
  return out;
}
