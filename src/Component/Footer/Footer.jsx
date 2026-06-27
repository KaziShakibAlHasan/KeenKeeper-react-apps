import React from 'react';
import { FaFacebook, FaGithub, FaInstagram } from 'react-icons/fa';
import { MdOutlineCopyright } from 'react-icons/md';

const Footer = () => {
    return (
        <div className='h-103 bg-[#244D3F] mt-10'>
            <div className='text-center '>
                    <h2 className='text-white text-5xl font-bold pt-20'>KeenKeeper</h2>
                    <p className='text-white mt-4'>your parsonal shelf of meaningful conections, Browse, tend and nuture the relationships that matter most</p>
                    <h5 className='text-white font-semibold text-xl mt-8'>Social Links</h5>
                    <div className='space-x-1 text-xl  mt-2'>
                        <button className='bg-white rounded-full w-7 h-7'><FaInstagram className='mx-auto'/></button>
                        <button className='bg-white rounded-full w-7 h-7'><FaFacebook className='mx-auto' /></button>
                        <button className='bg-white rounded-full w-7 h-7'><FaGithub className='mx-auto' /></button>
                    </div>
            </div>
           

                
            <div className='flex justify-between text-white w-11/12 mx-auto mt-18'>
                <div className='flex items-center'><MdOutlineCopyright /> 2026 KeenKeeper. All rights reserved</div>
                <div>
                    <ul className='flex gap-2'>
                        <li>Privacy Policy</li>
                        <li>Terms of Service</li>
                        <li>Cookies</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Footer;