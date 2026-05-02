import React from 'react'
import bannerleft from '../../assets/vector1.png'
import bannerright from '../../assets/vector1 - Copy.png'

function Banner({ inProgress = 0, resolved = 0 }) {
    return (
        <div className='flex flex-col md:flex-row w-full px-4 gap-4 my-10'>
            <div className='flex-1 flex justify-between items-center bg-linear-to-r from-[#632ee3] to-[#9f62f2] rounded-2xl overflow-hidden shadow-md relative'>
                <img src={bannerleft} alt="left-decoration" className='h-24 sm:h-32 object-contain shrink-0 absolute left-0 top-0 opacity-80' />
                <div className='text-white text-center flex-1 z-10 py-5'>
                    <p className='text-lg sm:text-xl font-medium'>In-Progress</p>
                    <h1 className='text-3xl sm:text-4xl font-bold'>{inProgress}</h1>
                </div>
                <img src={bannerright} alt="right-decoration" className='h-24 sm:h-32 object-contain shrink-0 absolute right-0 bottom-0 opacity-80' />
            </div>

            <div className='flex-1 flex justify-between items-center bg-linear-to-r from-[#54cf68] to-[#00827a] rounded-2xl overflow-hidden shadow-md relative'>
                <img src={bannerleft} alt="left-decoration" className='h-24 sm:h-32 object-contain shrink-0 absolute left-0 top-0 opacity-80' />
                <div className='text-white text-center flex-1 z-10 py-5'>
                    <p className='text-lg sm:text-xl font-medium'>Resolved</p>
                    <h1 className='text-3xl sm:text-4xl font-bold'>{resolved}</h1>
                </div>
                <img src={bannerright} alt="right-decoration" className='h-24 sm:h-32 object-contain shrink-0 absolute right-0 bottom-0 opacity-80' />
            </div>
        </div>
    )
}

export default Banner