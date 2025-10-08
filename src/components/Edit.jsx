import React, { useEffect } from 'react'
import { FaEdit } from 'react-icons/fa'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { TextField } from '@mui/material';
import { CgOverflow } from 'react-icons/cg';
import { IoCloseSharp } from 'react-icons/io5';
import { editResumeAPI, getResumeIdAPI } from '../services/allAPI';



const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 600,
    maxHeight: '80vh',
    overflow: 'auto',
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
};

function Edit({ resumeId,setUpdatedUserInput }) {
    console.log(resumeId);


    const [open, setOpen] = React.useState(false);
    const [userInput, setUserInput] = React.useState({})
    const [userSkill,setUserSkill] = React.useState("")

    useEffect(() => {
        getResumeId();
    }, [resumeId]);

    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    const getResumeId = async () => {
        try {
            const result = await getResumeIdAPI(resumeId);

            console.log(result);
            setUserInput(result.data)

        }
        catch (err) {
            console.log(err);

        }
    }

    const addSkill = () => {
        if (userSkill) {
            if (userInput?.skills?.includes(userSkill)) {
                alert("Given skills already exist...Add another one")
            } else {
                setUserInput({...userInput,skills:[...userInput.skills,userSkill]})
            }
            setUserSkill('')
        }
    }

    const removeSkill = (skill) => {
        setUserInput({...userInput,skills:userInput.skills.filter(sk => sk!=skill)})
    }

    const editResume=async()=> {
        try {
            const result = await editResumeAPI(resumeId,userInput)
            console.log(result);
            setUpdatedUserInput(result?.data)
            swal("Resume Successfully Updated")
            handleClose()
            
        } catch (err) {
            console.log(err);
            
        }
    }

    return (
        <>
            <Button onClick={handleOpen} className='btn'> <FaEdit className='text-primary fs-3 m-2' /></Button>
            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={style}>
                    <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                        <div>
                            <h3>Personal Details</h3>
                            <div className='d-flex flex-column'>
                                <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput?.personalData, name: e.target.value } })} id="standard-basic" label="Full Name" variant="standard" value={userInput.personalData?.name} />
                                <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput?.personalData, jobtitle: e.target.value } })} id="standard-basic" label="Job Title" variant="standard" value={userInput.personalData?.jobtitle} />
                                <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput?.personalData, location: e.target.value } })} id="standard-basic" label="Location" variant="standard" value={userInput.personalData?.location} />
                            </div>
                        </div>

                        <div>
                            <h3>Contact Details</h3>
                            <div className='d-flex flex-column'>
                                <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput?.personalData, email: e.target.value } })} id="standard-basic" label="Email" variant="standard" value={userInput.personalData?.email} />
                                <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput?.personalData, phoneno: e.target.value } })} id="standard-basic" label="Phone Number" variant="standard" value={userInput.personalData?.phoneno} />
                                <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput?.personalData, github: e.target.value } })} id="standard-basic" label="Github Public Link" variant="standard" value={userInput.personalData?.github} />
                                <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput?.personalData, linkedin: e.target.value } })} id="standard-basic" label="Linkedin Link" variant="standard" value={userInput.personalData?.linkedin} />
                                <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput?.personalData, portfolio: e.target.value } })} id="standard-basic" label="Portfolio Link" variant="standard" value={userInput.personalData?.portfolio} />
                            </div>
                        </div>

                        <div>
                            <h3>Education Details</h3>
                            <div className='d-flex flex-column'>
                                <TextField onChange={(e) => setUserInput({ ...userInput, education: { ...userInput?.education, course: e.target.value } })} id="standard-basic" label="Course Name" variant="standard" value={userInput.education?.course} />
                                <TextField onChange={(e) => setUserInput({ ...userInput, education: { ...userInput?.education, college: e.target.value } })} id="standard-basic" label="College Name" variant="standard" value={userInput.education?.college} />
                                <TextField onChange={(e) => setUserInput({ ...userInput, education: { ...userInput?.education, university: e.target.value } })} id="standard-basic" label="University" variant="standard" value={userInput.education?.university} />
                                <TextField onChange={(e) => setUserInput({ ...userInput, education: { ...userInput?.education, year: e.target.value } })} id="standard-basic" label="Year of Passout" variant="standard" value={userInput.education?.year} />

                            </div>
                        </div>

                        <div>
                            <h3>Professional Details</h3>
                            <div className='d-flex flex-column'>
                                <TextField onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput?.experience, jobRole: e.target.value } })} id="standard-basic" label="Job or Internship" variant="standard" value={userInput.experience?.jobRole} />
                                <TextField onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput?.experience, company: e.target.value } })} id="standard-basic" label="Company Name" variant="standard" value={userInput.experience?.company} />
                                <TextField onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput?.experience, jobLocation: e.target.value } })} id="standard-basic" label="Location" variant="standard" value={userInput.experience?.jobLocation} />
                                <TextField onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput?.experience, duration: e.target.value } })} id="standard-basic" label="Duration" variant="standard" value={userInput.experience?.duration} />

                            </div>
                        </div>

                        <div>

                            <h3>Skills</h3>
                            <div className='d-flex align-items-center justify-content-between' >
                                {/* <TextField  ref={userSkillRef} sx={{ width: '80%' }} id="standard-skill" label="Add skill" variant="standard" /> */}
                                <input onChange={(e) => setUserSkill(e.target.value)} type="text" className='form-control' placeholder='Add skill' />
                                <button onClick={addSkill} className='btn btn-primary' >ADD</button>
                            </div>

                            <h4 className='mt-4 mb-4'>Added Skills:</h4>
                            <div className='d-flex flex-wrap '>
                                {
                                    userInput?.skills?.length > 0 ?

                                        userInput.skills.map(skill => (
                                            <span className='btn btn-primary'>{skill}
                                                <button onClick={() => removeSkill(skill)} className='btn text-light ms-2'><IoCloseSharp className='fs-4' /></button>
                                            </span>
                                        )
                                        ) :
                                        (<span>NIL</span>)
                                }

                            </div>


                        </div>

                        <div>
                            <h3>Professional Summary</h3>
                            <div className="d-flex flex-column">
                                <TextField
                                    onChange={(e) => setUserInput({ ...userInput, summary: e.target.value })}
                                    value={userInput.summary}
                                    multiline
                                    rows={6}
                                    id="standard-basic"
                                    label="Write a short summary of yourself"
                                    variant="standard"
                                />

                            </div>
                        </div>

                    </Typography>
                    <Button onClick={editResume} className='mt-5'>UPDATE</Button>
                </Box>
            </Modal>
        </>
    )
}

export default Edit
