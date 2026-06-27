import React from 'react';

const SummarySection = () => {
    return (
        <div className='w-11/12 mx-auto mt-10 '>

            <div className='grid grid-cols-4 justify-center items-center'>
                <div className='card text-center shadow-2xl h-34 w-64'>
                        <h2 className='font-bold mt-10'>10</h2>
                        <p>Total Friends</p>
                </div>
                <div className='card text-center shadow-2xl h-34 w-64'>
                        <h2 className='font-bold mt-10'>10</h2>
                        <p>On Track</p>
                </div>
                <div className='card text-center shadow-2xl h-34 w-64'>
                        <h2 className='font-bold mt-10'>10</h2>
                        <p>Need Attention</p>
                </div>
                <div className='card text-center shadow-2xl h-34 w-64'>
                        <h2 className='font-bold mt-10'>10</h2>
                        <p>Intractions This Month</p>
                </div>
               
            </div>
            
        </div>
    );
};

export default SummarySection;