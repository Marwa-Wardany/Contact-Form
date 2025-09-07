import React from 'react'

export default function FormModal({errorMessage, isVisible}){
    if(isVisible){
          return (
    <div className=' flex justify-center items-center m-4'>
        <div className=' bg-gradient-to-r from-pink-300 to-black w-full text-center p-4 rounded-xl'>
            <h1 className='font-serif text-2xl'>
                {errorMessage != null ? errorMessage : 'Your message has been sent successfully'}
            </h1>
        </div>
    </div>
  )
}else{
    (<></>)
}
}

