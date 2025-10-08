import { Button } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'



function PageNotFound() {
  return (
    <>
      <h1 className='m-5 p-5 fw-bold d-flex align-items-center justify-content-center' style={{fontSize:'200px'}}>Oops!</h1>
      <h4 className=' fw-bold d-flex align-items-center justify-content-center'>404-PAGE NOT FOUND</h4>
      <p className='mb-2 d-flex align-items-center justify-content-center'>The page you are looking for is temporerily unavailable</p>
      <div className='d-flex justify-content-center mb-5'>
        <Link to='/' ><Button variant='contained'>Go to Homepage</Button></Link>
      </div>
      </>
    
  )
}

export default PageNotFound
