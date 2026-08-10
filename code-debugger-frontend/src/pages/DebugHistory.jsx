import "../styles/DebugHistory.css";
import { useState, useEffect } from "react";
import axios from "axios";import { FaSearch, FaEye, FaTrash } from "react-icons/fa";

function DebugHistory() {

    const [historyData, setHistoryData] = useState([]);
const [selected, setSelected] = useState(null);
const [searchTerm, setSearchTerm] = useState("");
const [languageFilter, setLanguageFilter] = useState("All Languages");

    useEffect(() => {

    axios.get("http://localhost:8080/api/history")
    .then((response)=>{

        setHistoryData(response.data);

    })
    .catch((error)=>{

        console.log(error);

    });


}, []);

const deleteHistory = async (id) => {

    console.log("Sending delete request:", id);

    try {

        await axios.delete(
            `http://localhost:8080/api/history/${id}`
        );

        setHistoryData(
            historyData.filter(
                (item) => item.id !== id
            )
        );

        alert("History deleted successfully");

    } catch(error) {

        console.log(error.response);
        alert("Delete failed");

    }

};
const copyCode = (code) => {

    navigator.clipboard.writeText(code);

    alert("Code copied!");

};


const downloadCode = (code) => {

    const blob = new Blob(
        [code],
        { type: "text/plain" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "CorrectedCode.txt";

    link.click();

    URL.revokeObjectURL(url);

};
const filteredHistory = historyData.filter((item) => {

    const matchesSearch =
        item.language?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.error?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesLanguage =
        languageFilter === "All Languages" ||
        item.language.toLowerCase() === languageFilter.toLowerCase();

    return matchesSearch && matchesLanguage;

});

    return (

        <div className="history-page">

            <div className="history-header">

                <h1>Debug History</h1>

                <p>
                    View and manage your previous debugging sessions.
                </p>

            </div>

            {/* Search & Filter */}

            <div className="history-controls">

                <div className="search-box">

                    <FaSearch />

                    <input
    type="text"
    placeholder="Search history..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
/>

                </div>
<select
    value={languageFilter}
    onChange={(e) => setLanguageFilter(e.target.value)}
>

                    <option>All Languages</option>

                    <option>Java</option>

                    <option>Python</option>

                    <option>C</option>

                    <option>C++</option>

                    <option>JavaScript</option>

                </select>

            </div>

            {/* History Table */}

            <div className="history-table">

                <table>

                    <thead>

                        <tr>

                            <th>Language</th>

                            <th>Error</th>

                            <th>Date</th>

                            <th>Status</th>

                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {filteredHistory.map((item) => (

                            <tr key={item.id}>

                                <td>{item.language}</td>

                                <td>{item.error}</td>

                                <td>{item.createdAt}</td>

                                <td>

                                    <span className="status">

                                        completed

                                    </span>

                                </td>

                                <td>
<div className="action-buttons">
                                    <button
                                        className="view-btn"
                                        onClick={() => setSelected(item)}
                                    >

                                        <FaEye />

                                        View

                                    </button><br/>

                                    <button
    className="delete-btn"
    onClick={() => {
        console.log("Deleting ID:", item.id);
        deleteHistory(item.id);
    }}
>
    <FaTrash />
    Delete
</button>
</div>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

            {/* Details */}

            {selected && (

                <div className="history-details">

                    <h2>Debug Session Details</h2>

                    <div className="detail-card">

                        <h3>Programming Language</h3>

                        <p>{selected.language}</p>

                    </div>

                    <div className="detail-card">

                        <h3>Original Source Code</h3>

                        <pre>{selected.code}</pre>

                    </div>

                    <div className="detail-card">

                        <h3>Detected Error</h3>

                        <p>{selected.error}</p>

                    </div>

                    <div className="detail-card">

                        <h3>AI Explanation</h3>

                        <p>{selected.explanation}</p>

                    </div>

                    <div className="detail-card">

                        <h3>Suggested Fix</h3>

                        <p>{selected.suggestion}</p>

                    </div>

                    <div className="detail-card">

                        <h3>Corrected Code</h3>

                        <pre>{selected.correctedCode}</pre>

                    </div>

                    <div className="detail-buttons">

                        <div className="detail-buttons">

    <button
    className="copy-btn"
    onClick={() => copyCode(selected.correctedCode)}
>
    Copy Code
</button>

<button
    className="download-btn"
    onClick={() => downloadCode(selected.correctedCode)}
>
    Download Code
</button>

</div>

                    </div>

                </div>

            )}

        </div>

    );

}

export default DebugHistory;