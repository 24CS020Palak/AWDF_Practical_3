function RepoList({ repos }) {
  if (!repos || repos.length === 0) {
    return (
      <div className="empty-state">
        <p>No repositories found.</p>
      </div>
    );
  }

  return (
    <div className="repos-grid">
      {repos.map((repo) => (
        <div key={repo.id || repo.name} className="repo-card">
          <div className="repo-header">
            <div className="repo-badge">GitHub Repo</div>
            <div className="repo-stars">
              ⭐ Stars: <span className="star-count">{repo.stargazers_count}</span>
            </div>
          </div>

          <h3 className="repo-name">{repo.name}</h3>

          <p className="repo-description">
            {repo.description || "No description provided."}
          </p>

          <div className="repo-footer">
            {repo.language && (
              <span className="repo-language">
                <span className="language-dot"></span>
                {repo.language}
              </span>
            )}
            <a
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="btn btn-repo"
            >
              View Repository ↗
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}

export default RepoList;
