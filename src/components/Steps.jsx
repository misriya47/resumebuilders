
import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Stack, TextField } from '@mui/material';
import { IoCloseSharp } from "react-icons/io5";
import swal from 'sweetalert';
import { addResumeAPI } from '../services/allAPI';




const steps = ['Basic Information', 'Contact Details', 'Education Details', 'Work Experience', 'Skills & Certificates', 'Review & Submit'];


function Steps({ userInput, setUserInput, setFinish,setResumeId }) {


    // console.log(userInput);

    const userSkillsRef = React.useRef('')




    const skillSuggessions = ['ANGULAR', 'NODEJS', 'EXPRESS', 'MONGODB', 'GIT', 'HTML', 'CSS', 'BOOTSTRAP', 'TAILWIND']

    const [activeStep, setActiveStep] = React.useState(0);
    const [skipped, setSkipped] = React.useState(new Set());

    const isStepOptional = (step) => {
        return step === 1;
    };

    const isStepSkipped = (step) => {
        return skipped.has(step);
    };

    const handleNext = () => {
        let newSkipped = skipped;
        if (isStepSkipped(activeStep)) {
            newSkipped = new Set(newSkipped.values());
            newSkipped.delete(activeStep);
        }
        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped(newSkipped);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };
    const handleSkip = () => {
        if (!isStepOptional(activeStep)) {
            // You probably want to guard against something like this,
            // it should never occur unless someone's actively trying to break something.
            throw new Error("You can't skip a step that isn't optional.");
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped((prevSkipped) => {
            const newSkipped = new Set(prevSkipped.values());
            newSkipped.add(activeStep);
            return newSkipped;
        });
    };

    const handleReset = () => {
        setActiveStep(0);
    };


    const addSkills = (inputSkill) => {
        if (inputSkill) {
            if (userInput.skills.includes(inputSkill)) {
                alert("Skill Already Added")
            } else {
                setUserInput({ ...userInput, skills: [...userInput.skills, inputSkill] })
                userSkillsRef.current.value = ""
            }
        }

    }


    const removeSkill = (skill) => {
        setUserInput({ ...userInput, skills: userInput.skills.filter(sk => sk != skill) })
    }

    // render the content corresponding the array number

    const renderArrayStepCount = (stepCount) => {
        switch (stepCount) {
            case 0:
                return (
                    <div>
                        <h3>Personal Details</h3>
                        <div className='d-flex flex-column'>
                            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, name: e.target.value } })} id="standard-basic" label="Full Name" variant="standard" value={userInput.personalData.name} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, jobtitle: e.target.value } })} id="standard-basic" label="Job Title" variant="standard" value={userInput.personalData.jobtitle} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, location: e.target.value } })} id="standard-basic" label="Location" variant="standard" value={userInput.personalData.location} />
                        </div>
                    </div>
                )

            case 1:
                return (
                    <div>
                        <h3>Contact Details</h3>
                        <div className='d-flex flex-column'>
                            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, email: e.target.value } })} id="standard-basic" label="Email" variant="standard" value={userInput.personalData.email} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, phoneno: e.target.value } })} id="standard-basic" label="Phone Number" variant="standard" value={userInput.personalData.phoneno} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, github: e.target.value } })} id="standard-basic" label="Github Public Link" variant="standard" value={userInput.personalData.github} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, linkedin: e.target.value } })} id="standard-basic" label="Linkedin Link" variant="standard" value={userInput.personalData.linkedin} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, portfolio: e.target.value } })} id="standard-basic" label="Portfolio Link" variant="standard" value={userInput.personalData.portfolio} />
                        </div>
                    </div>
                )

            case 2:
                return (
                    <div>
                        <h3>Education Details</h3>
                        <div className='d-flex flex-column'>
                            <TextField onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, course: e.target.value } })} id="standard-basic" label="Course Name" variant="standard" value={userInput.education.course} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, college: e.target.value } })} id="standard-basic" label="College Name" variant="standard" value={userInput.education.college} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, university: e.target.value } })} id="standard-basic" label="University" variant="standard" value={userInput.education.university} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, year: e.target.value } })} id="standard-basic" label="Year of Passout" variant="standard" value={userInput.education.year} />

                        </div>
                    </div>
                )

            case 3:
                return (
                    <div>
                        <h3>Professional Details</h3>
                        <div className='d-flex flex-column'>
                            <TextField onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, jobRole: e.target.value } })} id="standard-basic" label="Job or Internship" variant="standard" value={userInput.experience.jobRole} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, company: e.target.value } })} id="standard-basic" label="Company Name" variant="standard" value={userInput.experience.company} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, jobLocation: e.target.value } })} id="standard-basic" label="Location" variant="standard" value={userInput.experience.jobLocation} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, duration: e.target.value } })} id="standard-basic" label="Duration" variant="standard" value={userInput.experience.duration} />

                        </div>
                    </div>
                )

            case 4:
                return (
                    <div>
                        <h3>Skills</h3>
                        <div className='d-flex flex-column'>
                            <Box display="flex" alignItems="center" sx={{ width: '100%' }}>
                                {/* <TextField ref={userSkillRef} sx={{width:'100%'}} id="standard-basic" label="Add Skill" variant="standard" /> */}
                                <input ref={userSkillsRef} type="text" className='form-control' placeholder='ADD SKILL' />
                                <Button onClick={() => addSkills(userSkillsRef.current.value)} style={{ color: "blue" }} variant="text">ADD</Button>
                            </Box>
                            <div>
                                <h4 className='mt-4 mb-4'>Suggessions:</h4>
                                <Stack direction={"row"} sx={{ flexWrap: 'wrap', gap: '10px' }} spacing={2}>
                                    {
                                        skillSuggessions.map(userSkill => (
                                            <Button onClick={() => addSkills(userSkill)} key={userSkill} className='m-1' variant="outlined"> {userSkill} </Button>
                                        ))
                                    }
                                </Stack>
                            </div>
                            <h4 className='mt-4 mb-4'>Added Skills:</h4>
                            <div className='d-flex flex-wrap '>
                                {
                                    userInput.skills.length > 0 ?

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
                    </div>
                )

            case 5:
                return (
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
                );

        }
    }

    const handleResume = async () => {

        const { name, jobtitle, location } = userInput.personalData

        if (name && jobtitle && location) {
            try {
                const result = await addResumeAPI(userInput)
                console.log(result);
                swal("Success","Resume Added Successfully","success")
                setFinish(true)
                setResumeId(result?.data?.id)

            }
            catch (err) {
                console.log(err);
                swal("Error","Resume Added Failed","error")
                setFinish(false)

            }
        }
    }

    return (
        <Box sx={{ width: '100%', p: 5 }}>
            <Stepper activeStep={activeStep}>
                {steps.map((label, index) => {
                    const stepProps = {};
                    const labelProps = {};
                    if (isStepOptional(index)) {
                        labelProps.optional = (
                            <Typography variant="caption">Optional</Typography>
                        );
                    }
                    if (isStepSkipped(index)) {
                        stepProps.completed = false;
                    }
                    return (
                        <Step key={label} {...stepProps}>
                            <StepLabel {...labelProps}>{label}</StepLabel>
                        </Step>
                    );
                })}
            </Stepper>
            {activeStep === steps.length ? (
                <React.Fragment>
                    <Typography sx={{ mt: 2, mb: 1 }}>
                        All steps completed - you&apos;re finished
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                        <Box sx={{ flex: '1 1 auto' }} />
                        <Button onClick={handleReset}>Reset</Button>
                    </Box>
                </React.Fragment>
            ) : (
                <React.Fragment>
                    <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
                    {/* vie of each step */}
                    <Box>{renderArrayStepCount(activeStep)}</Box>
                    <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                        <Button
                            color="inherit"
                            disabled={activeStep === 0}
                            onClick={handleBack}
                            sx={{ mr: 1 }}
                        >
                            Back
                        </Button>
                        <Box sx={{ flex: '1 1 auto' }} />
                        {isStepOptional(activeStep) && (
                            <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                                Skip
                            </Button>
                        )}
                        {
                            activeStep === steps.length - 1
                                ?
                                <Button onClick={handleResume}>Finish</Button>
                                :
                                <Button onClick={handleNext}>Next</Button>
                        }

                    </Box>
                </React.Fragment>
            )}
        </Box>
    )
}

export default Steps