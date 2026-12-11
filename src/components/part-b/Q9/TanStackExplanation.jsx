
import "./TanStackExplanation.css";

function TanStackExplanation() {
    return (
        <div className="q9-card">

            <h2>Q9 - TanStack Query</h2>

            <p className="q9-question">
                Why is TanStack Query better for server data?
            </p>

            <div className="q9-section">
                <h3>1. Caching</h3>
                <p>
                    Stores previously fetched API data and
                    reuses it to avoid unnecessary requests.
                </p>
            </div>

            <div className="q9-section">
                <h3>2. Automatic Refetching</h3>
                <p>
                    Fetches updated server data in the
                    background when required.
                </p>
            </div>

            <div className="q9-section">
                <h3>Other Features</h3>
                <ul>
                    <li>Loading and Error States</li>
                    <li>Automatic Retries</li>
                    <li>Query Invalidation</li>
                    <li>Request Deduplication</li>
                </ul>
            </div>

            <div className="q9-answer">
                <strong>Conclusion:</strong>
                <p>
                    TanStack Query is designed for server
                    state management. It simplifies API
                    fetching, caching and synchronization.
                </p>
            </div>

        </div>
    );
}

export default TanStackExplanation;
