import React, { useState } from "react";
import Editor from "@monaco-editor/react";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import "bootstrap/dist/css/bootstrap.min.css";

const Home = () => {
  const [code, setCode] = useState(
    `// Write your code here
function example() {
  console.log("Hello, world!");
}`,
  );

  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);

    try {
      const response = await fetch("http://localhost:3000/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code }),
      });

      const data = await response.json();

      setReview(data?.review || data || "No response received.");
    } catch (error) {
      console.error(error);
      setReview("Error fetching review.");
    }

    setLoading(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(review);
    alert("AI response copied!");
  };

  return (
    <main
      className="container-fluid p-3"
      style={{ height: "calc(100vh - 120px)" }}
    >
      <div className="row h-100 g-3">
        {/* Code Editor */}
        <div className="col-12 col-md-6 d-flex flex-column">
          <div
            className="bg-dark text-light p-3 rounded shadow-sm d-flex flex-column"
            style={{ height: "100%", minHeight: 0 }}
          >
            <h5 className="mb-3">Code Editor</h5>

            <div
              className="flex-grow-1 rounded overflow-hidden mb-3"
              style={{ border: "1px solid #444", minHeight: 0 }}
            >
              <Editor
                height="100%"
                defaultLanguage="javascript"
                theme="vs-dark"
                value={code}
                onChange={(value) => setCode(value)}
                options={{
                  fontSize: 14,
                  minimap: { enabled: false },
                  wordWrap: "on",
                  scrollBeyondLastLine: false,
                }}
              />
            </div>

            <button
              className="btn btn-primary w-100"
              onClick={fetchData}
              disabled={loading}
            >
              {loading ? "Generating..." : "Generate Review"}
            </button>
          </div>
        </div>

        {/* AI Review Output */}
        <div className="col-12 col-md-6 d-flex flex-column">
          <div
            className="bg-light p-3 rounded shadow-sm d-flex flex-column"
            style={{ height: "100%", minHeight: 0 }}
          >
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h5 className="m-0">AI Review Output</h5>

              <button
                className="btn btn-sm btn-outline-secondary"
                onClick={copyToClipboard}
              >
                Copy
              </button>
            </div>

            {/* Scroll Container */}
            <div
              className="flex-grow-1 border rounded p-3"
              style={{
                overflowY: "auto",
                backgroundColor: "#f8f9fa",
                minHeight: 0,
              }}
            >
              <ReactMarkdown
                components={{
                  code({ inline, className, children, ...props }) {
                    const match = /language-(\w+)/.exec(className || "");

                    return !inline && match ? (
                      <SyntaxHighlighter
                        style={vscDarkPlus}
                        language={match[1]}
                        PreTag="div"
                        {...props}
                      >
                        {String(children).replace(/\n$/, "")}
                      </SyntaxHighlighter>
                    ) : (
                      <code className={className} {...props}>
                        {children}
                      </code>
                    );
                  },
                }}
              >
                {review || "AI response will appear here."}
              </ReactMarkdown>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Home;
