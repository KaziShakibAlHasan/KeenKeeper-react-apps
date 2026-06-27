import React from 'react';
import { FaPlus } from 'react-icons/fa';

const Banner = () => {
    return (
        <div className='w-11/12 mx-auto mt-10 text-center '>
            <h1 className='text-4xl font-bold'>Friends to keep chose in your Life</h1>
            <p className='mt-4'>your parsonal shelf of meaningful conections, Browse, tend and nuture the <br />relationships that matter most </p>
           <div className='mt-8'>
            <button className='btn bg-[#244D3F] text-white' ><FaPlus />Add a Friend</button>
           </div>
        </div>
    );
};

export default Banner;