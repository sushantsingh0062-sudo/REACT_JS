import React from 'react'

const RightCardContent = (props) => {
  return (
    <div>
      <div className='absolute top-0 left-0 h-full w-full  p-8 flex flex-col justify-between'>
            <h2 className='bg-white text-xl font-bold rounded-full h-12 w-12 flex justify-center items-center'>{props.id+1}</h2>
            <div>
                <p  className='text-lg leading-relaxed text-white mb-14'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Odit, similique! Impedit pariatur veritatis tempore cum.</p>
                <div className='flex justify-between'>
                    <button className='bg-blue-600 text-white font-medium  px-7 py-3 rounded-full '>{props.tag}</button>
                    <button className='bg-blue-600 text-white font-medium  px-4 py-2 rounded-full text-lg'><i className="ri-arrow-right-line"></i></button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default RightCardContent
