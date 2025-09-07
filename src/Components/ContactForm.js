import React from 'react'
import { useState } from 'react'
import FormModal from './FormModal'
import { IoIosSend } from "react-icons/io";
export default function ContactForm(){
  const [formInputs, setFormInputs] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  })
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null)
  const btnIsDisabled = formInputs.name === "" || formInputs.email === "" || formInputs.subject === "" || formInputs.message === "" ;

  function handleBtnSubmit(event){
    event.preventDefault();
    setErrorMessage(null)
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if(!re.test(formInputs.email)){
      setErrorMessage('This email not valid')
    }
    setSubmitted(true)
  }
  function handleDivClick(){
    if(submitted){
        setSubmitted(false)
    }
  }
  return (
    <div className='contact-form w-screen h-screen bg-gradient-to-r from-black via-pink-300 to-black  flex items-center' onClick={handleDivClick}>
        <div className='container flex justify-center items-center pt-5'>
            <form onSubmit={handleBtnSubmit} className='bg-gradient-to-r from-black to-pink-300 text-white w-2/3 p-8 rounded-lg shadow-lg hover:rounded-xl hover:shadow-xl transition-all '>
                <h1 className='text-center font-serif text-4xl mb-4'><span className='text-pink-300'>Get</span> In Touch</h1>
                <FormModal errorMessage={errorMessage}  isVisible={submitted}/>
                <div className='mb-8'>
                  <label>
                    Full Name 
                  </label><br />
                  <input value={formInputs.name} onChange={ (e)=> setFormInputs({...formInputs, name: e.target.value})} placeholder='John Doe' className='bg-transparent border-none outline-none w-full mt-2'/>
                  <hr />
                </div>
                <div className='mb-8'>
                  <label>
                    Email 
                  </label><br />
                  <input value={formInputs.email} onChange={(e)=> setFormInputs({...formInputs, email: e.target.value})} placeholder='mrjohns@gmail.com' className='bg-transparent border-none outline-none w-full mt-2'/>
                  <hr />
                </div>
                <div className='mb-8'>
                  <label>
                    Subject
                  </label><br />
                  <input value={formInputs.subject} onChange={(e)=>setFormInputs({...formInputs, subject: e.target.value})} placeholder='Subject of your message' className='bg-transparent border-none outline-none w-full mt-2'/>
                  <hr />
                </div>
                <div className='mb-8'>
                  <label>
                    Message 
                  </label><br />
                  <textarea value={formInputs.message} onChange={(e)=>setFormInputs({...formInputs, message: e.target.value})} placeholder='Type your message' className='bg-transparent border-none outline-none w-full mt-2'/>
                  <hr />
                </div>
                <div className='flex justify-center'>
                  <button type='submit' disabled={btnIsDisabled} className={`font-serif text-lg p-3 flex rounded-lg shadow-pink-200 items-center ${btnIsDisabled ? 'bg-black' : 'bg-pink-300 '}`}><IoIosSend className='mr-2'/> Send Message</button>
                </div>
            </form>
        </div>
    </div>
  )
}
