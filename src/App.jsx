import { useState, useEffect } from 'react'
import PreviewBox from './PreviewBox' // <-- NEW: We import the file here
import './App.css'

function App() {
  const [contentType, setContentType] = useState(localStorage.getItem('savedType') || 'Animation')
  const [projectTitle, setProjectTitle] = useState(localStorage.getItem('savedTitle') || '')
  const [scriptContent, setScriptContent] = useState(localStorage.getItem('savedScript') || '')

  const hasData = projectTitle.length > 0 || scriptContent.length > 0;

  //to check the value inside the variable  and save it
  useEffect(() => {
    localStorage.setItem('savedType', contentType);
    localStorage.setItem('savedTitle', projectTitle);
    localStorage.setItem('savedScript', scriptContent);
  }, [contentType, projectTitle, scriptContent]);

  //clear button function
  const handleClear = () => {
    setContentType('Animation');
    setProjectTitle('');
    setScriptContent('');
  };

  //The Api Fetch Function.async used for not making the app to get freeze until the data comes
  const handleInspire = async () => {
    try {
      setScriptContent('Loading Inspiration from server...');
      //fetch is a tool for making https request to a public server.The await keyword forces this line to pause until the data arrives
      const response = await fetch('https://dummyjson.com/quotes/random');
      //it converts the data into json so that js can be able to read
      const data = await response.json();
      setScriptContent(`Prompt Idea: "${data.quote}"\n- ${data.author}`);
    } catch (error) {
      setScriptContent('Error : Could not connect to the Api.');
    }
  }; // try tells to attempt the connection to the server.if it failes catch will throw an error message

  //PDF trigger
  const handleDownloadPDF = () => {
    window.print();
  }
  return (
    <div className='app-container'>
      <div className="no-print"> {/* class name to hide this entire section during PDF generation */}
        <h1>Creative Brief Generator</h1>
        <h2>System Ready: Animation Scripts & ASMR Prompts</h2>

        {/*dropdown button */}
        <div className='form-group'>
          <label>Project Type: </label>
          <select
            value={contentType}
            onChange={(event) => setContentType(event.target.value)}
          >
            <option value="Animation">Animation Script</option>
            <option value="ASMR">ASMR Audio Prompt</option>
          </select>
        </div>

        {/*Title Input */}
        <div className='form-grou;'>
          <label>Project Title: </label>
          <input
            type="text"
            placeholder="e.g., Cyberpunk City Scene..."
            value={projectTitle}
            onChange={(event) => setProjectTitle(event.target.value)}
          />
        </div>

        {/*Prompt Input */}
        <div className='form-group'>
          <label>Script / Prompt Content: </label>
          <textarea
            rows="6"
            placeholder="Type your animation script or ASMR prompt here..."
            value={scriptContent}
            onChange={(event) => setScriptContent(event.target.value)}
          />
        </div>




        <div className='button-group' >
          {/*The download PDF button*/}
          <button
            onClick={handleDownloadPDF}
            className='btn-success'
          >
            Download PDF
          </button>

          {/*The inspire button next to clear */}
          <button
            onClick={handleInspire}
            className='btn-primmary'
          >
            Inspire Me (API)
          </button>

          {/*Clear Button */}
          <button
            onClick={handleClear}
            className='btn-danger'
          >
            Clear Brief
          </button>
        </div>
      </div>






      {/* NEW: Handing the data down to the new file */}
      {hasData && (
        <PreviewBox
          contentType={contentType}
          projectTitle={projectTitle}
          scriptContent={scriptContent}
        />
      )}
    </div>
  )
}

export default App