import React from 'react'
import { Link } from 'react-router-dom'




function Landing() {
  return (
    <div>
      <section style={{
        backgroundImage: "url('https://t3.ftcdn.net/jpg/04/40/29/94/360_F_440299419_s4b12RfNDJvpplheVDmKdhFGJiHlAYNs.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        width: "100%",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }} className='container-fluid'>
        <div style={{
          backgroundColor: "rgba(238, 228, 228, 0.5)",
          padding: "30px 50px",
          borderRadius: "12px",
          color: "white",
          textAlign: "center",
          fontSize: "2rem",
          fontWeight: "bold"
        }}>
          <h2>Designed to get Hired</h2>
          <h3>Your skill, your story, your next job - all in one</h3>
          <Link to="/resume">
            <button className='btn mt-3 text-light' style={{ backgroundColor: "purple" }}>
              MAKE YOUR RESUME
            </button>
          </Link>
        </div>
      </section>

      <section className='p-5 bg-light'>
        <div className="row">
          <div className="col-12 mb-4">
            <h1 className="text-center fw-bold">Tools</h1>
          </div>

          <div className='col-md-6 p-4 '>
            <h3 className='fw-bold  pt-5'>Resume</h3>
            <h5>Create unlimited new resumes and easily edit them afterward</h5>
            <h3 className='fw-bold pt-3'>Cover Letter</h3>
            <h5>Easily write professional cover letter</h5>
            <h3 className='fw-bold pt-3'>Jobs</h3>
            <h5>Automatically receive new and relevant job postings</h5>
            <h3 className='fw-bold pt-3'>Applications</h3>
            <h5>Effortlessly manage and track your job applications in an organized manner</h5>
          </div>

          <div className='col-md-6 p-4 d-flex align-items-center justify-content-center'>
            <img src="https://images.pexels.com/photos/5989925/pexels-photo-5989925.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500" alt="" style={{ width: "350px" }} />
          </div>
        </div>
      </section>

      <section style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1709715357520-5e1047a2b691?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YnVzaW5lc3MlMjBtZWV0aW5nfGVufDB8fDB8fHww')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        width: "100%",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }} className='container-fluid'></section>

      <section className='p-5 bg-light '>
        <div className='row m-5'>
          <div className='col-12 fw-bold text-center m-5'>
            <h1 className='fw-bold'>Testimony</h1>
          </div>
          <div className='col-md-6'>
            <h2>Trusted by professional worldwide.</h2>
            <p className='mt-4'>At LiveCareer, we don’t just help you create résumés — we help you land the job. Whether you’re a seasoned professional or just starting out, our tools are designed to get results.</p>
            <p className='mt-2'>In fact, users who used LiveCareer reported getting hired an average of 48 days faster.</p>
            <p className='mt-2'>Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.</p>
          </div>
          <div className='col-md-6'>
            <div className='row ms-5 me-5'>
              <div className='col-12 col-md-3'>
                <img src="https://i.pinimg.com/736x/80/e4/0e/80e40e21f3faa7a7437de07690e1a46d.jpg" alt="" className='w-90' height={120} />
              </div>
              <div className='col-3'>
                <img src="https://i.pinimg.com/736x/2a/7d/4c/2a7d4c4bc1381a476b8b8a85885ac392.jpg" alt="" className='w-90' height={120} />
              </div>
              <div className='col-3'>
                <img src="https://www.shutterstock.com/image-photo/passport-photo-portrait-young-man-600nw-2437772333.jpg" alt="" className='w-90' height={120} />
              </div>
              <div className='col-3'>
                <img src="https://c8.alamy.com/comp/2WRYEE9/passport-photo-portrait-of-young-man-on-white-background-2WRYEE9.jpg" alt="" className='w-90' height={120} />
              </div>
            </div>

            <div className='row ms-5 me-5'>
              <div className='col-3'>
                <img src="https://c8.alamy.com/comp/2WRYEE9/passport-photo-portrait-of-young-man-on-white-background-2WRYEE9.jpg" alt="" className='w-90' height={120} />
              </div>
              <div className='col-3'>
                <img src="https://i.pinimg.com/736x/80/e4/0e/80e40e21f3faa7a7437de07690e1a46d.jpg" alt="" className='w-90' height={120} />
              </div>
              <div className='col-3'>
                <img src="https://i.pinimg.com/736x/2a/7d/4c/2a7d4c4bc1381a476b8b8a85885ac392.jpg" alt="" className='w-90' height={120} />
              </div>
              <div className='col-3'>
                <img src="https://www.shutterstock.com/image-photo/passport-photo-portrait-young-man-600nw-2437772333.jpg" alt="" className='w-90' height={120} />
              </div>
            </div>

            <div className='row ms-5 me-5'>
              <div className='col-3'>
                <img src="https://www.shutterstock.com/image-photo/passport-photo-portrait-young-man-600nw-2437772333.jpg" alt="" className='w-90' height={120} />
              </div>
              <div className='col-3'>
                <img src="https://c8.alamy.com/comp/2WRYEE9/passport-photo-portrait-of-young-man-on-white-background-2WRYEE9.jpg" alt="" className='w-90' height={120} />
              </div>
              <div className='col-3'>
                <img src="https://i.pinimg.com/736x/80/e4/0e/80e40e21f3faa7a7437de07690e1a46d.jpg" alt="" className='w-90' height={120} />
              </div>
              <div className='col-3'>
                <img src="https://i.pinimg.com/736x/2a/7d/4c/2a7d4c4bc1381a476b8b8a85885ac392.jpg" alt="" className='w-90' height={120} />
              </div>
            </div>

          </div>
        </div>
      </section>

      
    </div>
  )
}

export default Landing


