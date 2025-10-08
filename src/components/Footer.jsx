import React from 'react'
import { MdEmail } from "react-icons/md";
import { IoPhonePortraitOutline } from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { GiSelfLove } from "react-icons/gi";
import { BiFontFamily } from 'react-icons/bi';


function Footer() {
  return (
    <div className='d-flex align-items-center justify-content-center text-light' style={{height:'400px', backgroundColor:'purple'}}>
      <div className='text-center'>
        <h1>Contact Us</h1>
        <h5  className='mt-4'><MdEmail /> resumebuilder@gmail.com</h5>
        <h5><IoPhonePortraitOutline /> 8562081793</h5>

              <h4  className='mt-5'>Connect With Us</h4>
              <div className='d-flex align-items-center justify-content-center mt-3 fs-4 mt-3'>
                <FaWhatsapp className='me-3'/>
                <FaInstagram className='me-3' />
                <FaLinkedin className='me-3' />
              </div>

        <h5 style={{BiFontFamily:'Caveat', fontStyle: 'italic'}} className='mt-4 text-decoration-none'>Designed and build with <GiSelfLove /> using react</h5>

      </div>
    </div>
  )
}

export default Footer
