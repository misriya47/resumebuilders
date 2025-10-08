import React, { useState } from 'react'
import Preview from '../components/Preview'
import Steps from '../components/steps'


function UserForm() {

  const [userInput, setUserInput] = React.useState({
    personalData: {
      name: "",
      jobtitle: "",
      location: "",
      email: "",
      phoneno: "",
      github: "",
      linkedin: "",
      portfolio: ""
    },

    education: {
      course: "",
      college: "",
      university: "",
      year: ""
    },

    experience: {
      jobRole: "",
      company: "",
      jobLocation: "",
      duration: ""
    },
    skills: [],
    summary: ""
  })

  // state for finish
const [finish,setFinish]=useState(false)

const [resumeId,setResumeId] = useState("")



  return (
    
    <>
    {
      finish ?
      <div style={{minHeight:'100vh'}} className='d-flex align-items-center justify-content-center'>
        <Preview userInput={userInput} finish={finish} resumeId={resumeId} setUserInput={setUserInput}/>
      </div>
      :
      <div className='container'>
      <div className='row py-5'>
        <div className='col-lg-6'>
          <Steps userInput={userInput} setUserInput={setUserInput} setFinish={setFinish} setResumeId={setResumeId} />
        </div>
        <div className='col-lg-6'>
          <Preview  userInput={userInput} />
        </div>
      </div>
    </div>
    }
    </>
  )
}

export default UserForm