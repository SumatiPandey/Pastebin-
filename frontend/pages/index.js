import React from "react";
import styles from "./styles.module.css";

export default function Home() {
  const [content, setContent] = React.useState("");
  const [ttl, setTtl] = React.useState("");
  const [maxViews, setMaxViews] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [pasteUrl, setPasteUrl] = React.useState("");

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

  const handleCreatePaste = async (e) => {
    e.preventDefault();
    setError("");
    setPasteUrl("");
    setLoading(true);

    try {
      if (!content.trim()) {
        setError("Content cannot be empty");
        setLoading(false);
        return;
      }

      const payload = {
        content: content.trim(),
        ...(ttl && { ttl_seconds: parseInt(ttl) }),
        ...(maxViews && { max_views: parseInt(maxViews) }),
      };

      const response = await fetch(`${apiUrl}/api/pastes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to create paste");
      }

      const data = await response.json();
      setPasteUrl(data.url);
      setContent("");
      setTtl("");
      setMaxViews("");
    } catch (err) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>📝 Pastebin Lite</h1>
        <p className={styles.subtitle}>
          Create and share text pastes instantly
        </p>

        <form onSubmit={handleCreatePaste} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="content">Your Paste</label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Enter your text here..."
              rows={10}
              disabled={loading}
            />
          </div>

          <div className={styles.optionsGrid}>
            <div className={styles.formGroup}>
              <label htmlFor="ttl">
                Expiry Time (seconds)
                <span className={styles.optional}> Optional</span>
              </label>
              <input
                id="ttl"
                type="number"
                min="1"
                value={ttl}
                onChange={(e) => setTtl(e.target.value)}
                placeholder="e.g., 3600"
                disabled={loading}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="maxViews">
                View Limit
                <span className={styles.optional}> Optional</span>
              </label>
              <input
                id="maxViews"
                type="number"
                min="1"
                value={maxViews}
                onChange={(e) => setMaxViews(e.target.value)}
                placeholder="e.g., 5"
                disabled={loading}
              />
            </div>
          </div>

          {error && <div className={styles.error}>{error}</div>}
          {pasteUrl && (
            <div className={styles.success}>
              <p>✓ Paste created successfully!</p>
              <div className={styles.urlBox}>
                <input
                  type="text"
                  value={pasteUrl}
                  readOnly
                  onClick={(e) => e.target.select()}
                />
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(pasteUrl);
                    alert("URL copied to clipboard!");
                  }}
                >
                  Copy
                </button>
              </div>
              <a href={pasteUrl} className={styles.viewLink}>
                View Paste →
              </a>
            </div>
          )}

          <button type="submit" disabled={loading} className={styles.submitBtn}>
            {loading ? "Creating..." : "Create Paste"}
          </button>
        </form>
      </div>
    </div>
  );
}
