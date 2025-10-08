import React from 'react'
import { IoDocumentText } from "react-icons/io5";
import { FaFileDownload } from "react-icons/fa";
import { Link } from 'react-router-dom';


function ResumeGenerator() {
  return (
    <div className="p-5 bg-light">
      <div className="container">
        <h1 className="text-center fw-bold mb-5">
          Create a job-winning Resume in minutes
        </h1>
        <div className="row g-4 justify-content-center text-center align-items-center">
          <div className="col-md-6 rounded shadow-lg m-5" style={{ backgroundColor: "rgba(247, 244, 244, 0.75)", height: "300px", width: "500px" }}>
            <IoDocumentText size={40}/>
            <h4>Add your information</h4>
            <p>Add pre-written examples to each section</p>
            <h4>Step 1</h4>
          </div>
          <div className="col-md-6 rounded shadow-lg m-5" style={{ backgroundColor: "rgba(252, 249, 249, 0.75)", height: "300px", width: "500px" }}>
            <FaFileDownload size={40}/>
            <h4>Download your Resume</h4>
            <p>Download and start applying</p>
            <h4>Step 2</h4>
          </div>
        </div>

      </div>
      <div className="text-center mt-4">
        <Link to="/form"><button className="btn btn-primary">
          Let's Start
        </button></Link>
      </div>
    </div>

  )
}

export default ResumeGenerator
