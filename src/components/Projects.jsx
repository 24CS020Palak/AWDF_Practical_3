import { useEffect, useState } from "react";
import Spinner from "./Spinner";
import ErrorMessage from "./ErrorMessage";
import RepoList from "./RepoList";

function Projects() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  const fetchRepos = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        "https://api.github.com/users/24CS020Palak/repos"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch repositories from GitHub API");
      }

      const data = await response.json();
      setRepos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRepos();
  }, []);

  const filteredRepos = repos.filter((repo) =>
    repo.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="section-container">
      <div className="section-header">
        <span className="section-badge">GITHUB REST API</span>
        <h2 className="section-title">My GitHub Repositories</h2>
        <div className="section-line"></div>
        <p className="section-subtitle">
          These repositories are fetched dynamically from my GitHub profile using the GitHub REST API.
        </p>
      </div>

      {loading && <Spinner />}

      {error && !loading && (
        <ErrorMessage message={error} onRetry={fetchRepos} />
      )}

      {!loading && !error && (
        <>
          {repos.length === 0 ? (
            <div className="empty-state">
              <p>No repositories available.</p>
            </div>
          ) : (
            <div className="repos-content-wrapper">
              <div className="search-container">
                <label htmlFor="repo-search" className="search-label">
                  🔍 Search Repositories
                </label>
                <input
                  id="repo-search"
                  type="text"
                  className="search-input"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search repositories by name..."
                />
                <span className="search-counter">
                  Showing {filteredRepos.length} of {repos.length} repositories
                </span>
              </div>

              <RepoList repos={filteredRepos} />
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default Projects;
