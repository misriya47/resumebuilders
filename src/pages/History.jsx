import { Button } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Box from '@mui/material/Box';
import { MdDelete } from "react-icons/md";
import { getAllHistoryAPI } from '../services/allAPI';
import { deleteHistoryAPI } from '../services/allAPI';


function History() {

  const [resume,setResume] = useState([])

  useEffect(() => {
    getHistory()
  }, [])

  const getHistory = async () => {
    try{
      const result=await getAllHistoryAPI()
      console.log(result);
      setResume(result.data)
      
    }
    catch(err){
      console.log(err);
      
    }
  }

  const handleDeleteHistory=async(id)=>{
    try{
      await deleteHistoryAPI(id)
      getHistory()
    }
    catch(err){
      console.log(err);
      
    }
  }

  return (
    <>
      <div className='container-fluid'>
        <h1 className='mt-5 d-flex align-items-center justify-content-center'>Resume Downloaded History</h1>
      <div className="d-flex justify-content-end me-5">
        <Link style={{marginTop:'-45px'}} to="/form"><Button variant="contained">Back</Button></Link>
      </div>

      <div className='row m-3'>

        {
          resume?.length > 0 ?
          resume?.map(res => (
            <div className='col-md-4'>
          <Box className='border rounded shadow' component="section" sx={{ p: 1, textAlign: "center", marginTop: '45px', ml: 15, height:'650px' }}>

            <div className='d-flex align-items-center justify-content-around'>
              <h4 className='text-start' style={{fontSize:'10px'}}>Review At: <br />{res?.timeStamp} </h4>
              <Button onClick={() => handleDeleteHistory(res?.id)} className='btn btn-danger fs-3'><MdDelete /></Button>
            </div>

            <div className='border rounded p-3'>
              <img src={res?.imgUrl} alt="resume img" className='img-fluid'/>
            </div>

          </Box>

        </div>
          ))
          :
          <h1 className='text-danger fw-bold my-3'>History is Unavailable</h1>
        }

        

        

        
      </div>
      </div>

    </>
  )
}

export default History
