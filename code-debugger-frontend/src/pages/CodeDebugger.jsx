import "../styles/CodeDebugger.css";
import { useState } from "react";
import axios from "axios";
import Editor from "@monaco-editor/react";
import {
  FaUpload,
  FaCopy,
  FaDownload,
  FaRobot,
  FaExclamationTriangle,
} from "react-icons/fa";

function Debugger() {

  const [language, setLanguage] = useState("java");

  const [code, setCode] = useState(`
===========================================

    // Start typing your code here or upload a source file to debug.
    
===========================================
`);

  const [selectedFile, setSelectedFile] = useState(null);

  const [output, setOutput] = useState(
    `Waiting for execution...

Compile Status : Waiting

Run Status : Waiting

Output will appear here.`
  );

  const [error, setError] = useState("No Errors");
  const [explanation, setExplanation] = useState("");
  const [suggestedFix, setSuggestedFix] = useState("");
const [correctedCode, setCorrectedCode] = useState("");
const [isFullscreen, setIsFullscreen] = useState(false);

  // ==========================
  // Upload File
  // ==========================

  const uploadCode = async () => {

    if (!selectedFile) {
      alert("Please select a file");
      return;
    }

    const reader = new FileReader();

    reader.onload = async (event) => {

      const fileContent = event.target.result;

      try {

        const response = await axios.post(
          "http://localhost:8080/api/files/upload",
          {
            fileName: selectedFile.name,
            language: language,
            code: fileContent,
          }
        );

        alert(response.data);

        setCode(fileContent);

      } catch (err) {

        alert("Upload Failed");
        console.log(err);

      }

    };

    reader.readAsText(selectedFile);

  };

  // ==========================
  // Run Code
  // ==========================

  const runCode = async () => {

    try {
        console.log("Language Selected:", language);
      const response = await axios.post(
        "http://localhost:8080/api/debug",
        {
          language: language,
          code: code,
        }
      );
      console.log("Backend Response:", response.data);
     const ai = response.data.aiAnalysis || "";

const explanation =
    ai.split("[EXPLANATION]")[1]?.split("[SUGGESTED_FIX]")[0]?.trim() || "";

const suggestedFix =
    ai.split("[SUGGESTED_FIX]")[1]?.split("[CORRECTED_CODE]")[0]?.trim() || "";

const correctedCode =
    ai.split("[CORRECTED_CODE]")[1]?.trim() || "";

if (response.data.success) {

    setOutput(response.data.output);
    setError("No Errors");

} else {

    setOutput("");
    setError(response.data.error);

}

setExplanation(response.data.explanation || "");
setSuggestedFix(response.data.suggestion || "");
setCorrectedCode(response.data.correctedCode || "");

    } catch (err) {

      setOutput("");
      setError("Unable to connect to backend.");

      console.log(err);

    }

  };
  const copyCorrectedCode = () => {
    navigator.clipboard.writeText(correctedCode);
    alert("Corrected code copied!");
};


const downloadCorrectedCode = () => {

    const blob = new Blob(
        [correctedCode],
        { type: "text/plain" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "CorrectedCode.txt";

    link.click();

    URL.revokeObjectURL(url);
};

  return (

    <div className="debugger">

      <div className="header">

        <h1>CodeForge</h1>

        <p>
          Analyze, Debug and Fix your code using Artificial Intelligence.
        </p>

      </div>

      <div className="controls">

        <div className="control">

          <label>Programming Language</label>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >

            <option value="java">Java</option>
            <option value="python">Python</option>
            <option value="javascript">JavaScript</option>
            <option value="cpp">C++</option>
            <option value="c">C</option>

          </select>

        </div>

        <div className="control">

          <label>Upload Source File</label>

          <div className="upload-container">

            <input
              type="file"
              accept=".java,.py,.js,.cpp,.c"
              onChange={(e) => setSelectedFile(e.target.files[0])}
            />

            <button
              type="button"
              className="upload-btn"
              onClick={uploadCode}
            >
              <FaUpload />
              Upload
            </button>

          </div>

        </div>

      </div>

      <div className={isFullscreen ? "workspace fullscreen" : "workspace"}>     {/* Source Code */}
      <div className="editor-panel">

        <div className="editor-header">

          <h2>Source Code</h2>

          <div className="editorss-buttons">

            <button
              className="run-btn"
              onClick={runCode}
            >
              ▶ Run
            </button>

           <button
  className="fullscreen-btn"
  onClick={() => setIsFullscreen(!isFullscreen)}
>
  {isFullscreen ? "⛶ Exit Fullscreen" : "⛶ Fullscreen"}
</button>

          </div>

        </div>

        <div className="editor-container">

          <Editor
            height="450px"
            language={language}
            value={code}
            onChange={(value) => setCode(value)}
            theme="vs"
            onMount={(editor, monaco) => {

              monaco.editor.defineTheme("inkBlueTheme", {
                base: "vs-dark",
                inherit: true,

                rules: [
                  { token: "keyword", foreground: "60A5FA", fontStyle: "bold" },
                  { token: "string", foreground: "34D399" },
                  { token: "number", foreground: "FBBF24" },
                  { token: "comment", foreground: "9CA3AF", fontStyle: "italic" }
                ],

                colors: {
                  "editor.background": "#111827",
                  "editor.foreground": "#F9FAFB",
                  "editorCursor.foreground": "#60A5FA",
                  "editor.lineHighlightBackground": "#1F2937",
                  "editor.selectionBackground": "#374151",
                  "editorLineNumber.foreground": "#6B7280",
                  "editorLineNumber.activeForeground": "#F9FAFB"
                }
              });

              monaco.editor.setTheme("inkBlueTheme");

            }}

            options={{
              minimap: { enabled: false },
              fontSize: 15,
              automaticLayout: true,
              lineNumbers: "on",
              wordWrap: "on",
              tabSize: 4,
              scrollBeyondLastLine: false
            }}

          />

        </div>

      </div>

      {/* Output */}

      <div className="output-panel">

        <div className="output-title">

          <h2>Program Output</h2>

          <button
            className="clear-btn"
           onClick={() => {
    setOutput("Waiting for execution...");
    setError("No Errors");
    setExplanation("");
    setSuggestedFix("");
    setCorrectedCode("");
}}
          >
            Clear
          </button>

        </div>

        <div className="console">

          <pre>{output}</pre>

        </div>

      </div>

    </div>

    {/* Results */}

    <div className="results-grid">

      <div className="result-card">

        <h3>

          <FaExclamationTriangle />

          Error Detected

        </h3>

        <p>{error}</p>

      </div>

      <div className="result-card">

        <h3>

          <FaRobot />

          AI Explanation

        </h3>

       <p>{explanation || "No explanation available."}</p>

      </div>

    </div>

    {/* Suggested Fix */}

    <div className="code-result">

      <h2>Suggested Fix</h2>
       <div className="ai-analysis">
<pre>

{suggestedFix || "No suggestions available."}

</pre>
</div>

    </div>

    {/* Corrected Code */}

    <div className="code-result">

      <h2>Corrected Code</h2>

      <pre>

{correctedCode || "No corrected code available."}

      </pre>

      <div className="code-actions">

       <button
    className="copy-btn"
    onClick={copyCorrectedCode}
>
    <FaCopy />
    Copy Code
</button>

<button
    className="download-btn"
    onClick={downloadCorrectedCode}
>
    <FaDownload />
    Download Code
</button>

      </div>

    </div>

  </div>

);


}

export default Debugger;