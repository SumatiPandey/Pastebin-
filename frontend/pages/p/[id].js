import React from "react";
import styles from "../view.module.css";

export default function ViewPaste({ pasteId, content, error }) {
  const [copied, setCopied] = React.useState(false);

  const handleCopyContent = () => {
    if (content) {
      navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.card}>
          <h1>404 - Paste Not Found</h1>
          <p>{error}</p>
          <a href="/" className={styles.link}>
            ← Create a new paste
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h1>Paste #{pasteId}</h1>
          <button onClick={handleCopyContent} className={styles.copyBtn}>
            {copied ? "✓ Copied" : "📋 Copy"}
          </button>
        </div>
        <pre className={styles.content}>{content}</pre>
        <a href="/" className={styles.link}>
          ← Create another paste
        </a>
      </div>
    </div>
  );
}

export async function getServerSideProps(context) {
  const { id } = context.params;
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

  try {
    const response = await fetch(`${apiUrl}/api/pastes/${id}`);

    if (!response.ok) {
      return {
        props: {
          pasteId: id,
          content: null,
          error: "Paste has expired or view limit exceeded",
        },
      };
    }

    const data = await response.json();
    return {
      props: {
        pasteId: id,
        content: data.content,
        error: null,
      },
    };
  } catch (err) {
    return {
      props: {
        pasteId: id,
        content: null,
        error: "Failed to fetch paste",
      },
    };
  }
}
