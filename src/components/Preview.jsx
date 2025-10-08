import React, { useState } from 'react';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { FaFileDownload, FaEdit, FaHistory } from "react-icons/fa";
import Edit from './Edit';
import { Link } from 'react-router-dom';
import html2canvas from 'html2canvas'
import { jsPDF } from "jspdf";
import { addDownloadHistoryAPI } from '../services/allAPI';





function Preview({ userInput, finish, resumeId , setUserInput}) {
    const [downloadStatus, setDownloadStatus] = useState(false)

    // get element for taking screenshot
    const downloadCV = async () => {
        console.log("inside download CV");


        try {
            const input = document.getElementById('result')
            console.log(input);


            const canvas = await html2canvas(input, { scale: 2 })
            const imgUrl = canvas.toDataURL('image/png')
            console.log(imgUrl);

            // generate PDF 
            const pdf = new jsPDF()

            // get height and width of PDF
            const pdfWidth = pdf.internal.pageSize.getWidth()
            const pdfHeight = pdf.internal.pageSize.getHeight()

            // place image into PDF
            pdf.addImage(imgUrl, 'PNG', 0, 0, pdfWidth, pdfHeight)
            pdf.save('resume.pdf')

            // to get date and time
            let toLocalTime = new Date()
            // console.log(toLocalTime.toLocaleString);
            const timeStamp = toLocalTime.toLocaleString()

            // add downloaded CV to history using api call
            try {
                const result = await addDownloadHistoryAPI({ ...userInput, imgUrl, timeStamp })
                console.log(result);
                setDownloadStatus(true)

            }
            catch (err) {
                console.log(err);

            }
        }
        catch (err) {
            console.log("Error Generating PDF", err);

        }




    }

    return (
        <>
            {
                userInput.personalData.name != "" &&

                <div>
                    {
                        finish &&
                        <Stack direction={'row'} sx={{ justifyContent: 'flex-end' }}>
                            <Button className='btn' onClick={downloadCV}><FaFileDownload className='text-primary fs-3 ms-4' /></Button>

                            { downloadStatus &&
                                <>
                                    <div>
                                        <Edit resumeId={resumeId} setUpdatedUserInput={setUserInput}/>
                                        
                                    </div>
                                    <Link to={'/history'}><FaHistory className='text-primary fs-3 mt-3' /></Link>
                                </>
                            }
                            
                            <Link to={'/resume'} className='text-decoration-none ms-3 mt-3 fs-5'>Back</Link>

                        </Stack>
                    }


                    <Box id='result' component="section" sx={{ p: 5, textAlign: "center", marginTop: '45px', ml: 15 }}>
                        <Paper style={{ fontFamily: '"Mozilla Headline", sans-serif' }} elevation={3} sx={{ p: 5 }}>
                            <h2>{userInput.personalData.name}</h2>
                            <h5>{userInput.personalData.jobtitle}</h5>
                            <p><span>{userInput.personalData.phoneno}</span>|<span>{userInput.personalData.email}</span>|<span>{userInput.personalData.location}</span></p>
                            <p>
                                <a href={userInput.personalData.github}>{userInput.personalData.github}</a>|
                                <a href={userInput.personalData.linkedin}>{userInput.personalData.linkedin}</a>|
                                <a href={userInput.personalData.portfolio}>{userInput.personalData.portfolio}</a>
                            </p>
                            <Divider sx={{ fontSize: '20px' }}>SUMMARY</Divider>
                            <p className='text-start'>{userInput.summary} </p>
                            <Divider sx={{ fontSize: '20px' }}>EDUCATION</Divider>
                            <h5>{userInput.education.course}</h5>
                            <p><span>{userInput.education.college}</span>|<span>{userInput.education.university}</span>|<span>{userInput.education.year}</span></p>
                            <Divider sx={{ fontSize: '20px' }}>professional Experience</Divider>
                            <h5>{userInput.experience.jobRole}</h5>
                            <p><span>{userInput.experience.company}</span>|<span>{userInput.experience.jobLocation}</span>|<span>{userInput.experience.duration}</span></p>
                            <Divider sx={{ fontSize: '20px' }}>Skills </Divider>
                            <Stack direction={"row"} sx={{ flexWrap: 'wrap', gap: '10px' }} spacing={2}>

                                {
                                    userInput.skills?.map((skill, index) => (
                                        <Button key={index} variant="contained">{skill}</Button>
                                    ))
                                }

                            </Stack>

                        </Paper >
                    </Box>
                </div>
            }




        </>
    )
}

export default Preview