import { useState } from "react";

// recieving  the data as props
function PreviewBox({ contentType, projectTitle, scriptContent }) {

    //the copy button
    const [copyStatus, setCopyStatus] = useState('Copy Brief')

    const handleCopy = () => {
        const fulltext = `Type:${contentType}\n\nTitle: ${projectTitle}\n\nContent:\n${scriptContent}`;
        navigator.clipboard.writeText(fulltext);

        setCopyStatus('Copied!');
        setTimeout(() => {
            setCopyStatus('Copy Brief');
        }, 2000);
    };

    return (
        <div className="preview-container">
            {/*Copy Button*/}
            <button
                onClick={handleCopy}
                className="btn-success copy-btn"
            >
                {copyStatus}
            </button>


            <h3>Generated Brief Preview:</h3>
            <p><strong>Format:</strong>{contentType}</p>
            <p><strong>Title:</strong>{projectTitle}</p>
            {/*Displaying the Script */}
            <p><strong>Content:</strong></p>
            <p className="content-box">
                {scriptContent}
            </p>
        </div>
    );
}

export default PreviewBox;