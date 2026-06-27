import React from 'react';
import { AiOutlineDelete } from 'react-icons/ai';
import { BsArchiveFill, BsChatLeftTextFill } from 'react-icons/bs';
import { FaVideo } from 'react-icons/fa';
import { FiPhoneCall } from 'react-icons/fi';
import { MdNotificationsActive } from 'react-icons/md';
import { useLoaderData, useParams } from 'react-router';
import { toast } from 'react-toastify';

const DetailsFriends = () => {
    const { id } = useParams();
    const books = useLoaderData();
    const friend = books.find(book => book.id == id);
    const { name, bio, goal, picture, days_since_contact, next_due_date, status, tags } = friend;

    const handleCallbtn = () => {
        console.log('click Call')
        toast('click')
    }
    const handleTextBtn = () => {
        console.log('click Text')
    }
    const handleVideoBtn = () => {
        console.log('click Video')
    }
    return (
        <div className='w-10/12 mx-auto mt-10 flex '>
            <div>
                <div>
                    <div className='w-87 shadow  rounded-2xl'>
                        <div >
                            <img className='w-20 h-20 rounded-full mx-auto ' src={picture} alt="" />
                        </div>
                        <div className='text-center'>
                            <h2 className='font-bold text-2xl mt-1'>{name}</h2>
                            <p className='mt-2'>{days_since_contact}d ago</p>
                            <div className='flex flex-row justify-center  w-full gap-1 mt-1'>
                                {
                                    tags.map(tag => <div className='bg-green-100 text-green-500 text-sm rounded-full font-semibold   w-max '>{tag}</div>)
                                }
                            </div>
                            <p className={` text-white w-max rounded-full text-sm p-1 leading-none mx-auto mt-2   ${status === 'on-track' ? 'bg-green-700' : status === 'almost due' ? 'bg-yellow-600' : status === 'overdue' ? 'bg-red-600 ' : ""}`}>{status}</p>

                            <p className='text-sm text-gray-500 '>"{bio}"</p>
                            <p className='text-sm text-gray-500 mt-1 '>Preferred: email</p>
                        </div>
                    </div>
                    <div className='space-y-2 mt-4'>
                        <button className='btn w-87'><MdNotificationsActive />Snooze 2 Weeks</button>
                        <br />
                        <button className='btn w-87'><BsArchiveFill />Archive</button>
                        <br />
                        <button className='btn w-87'><AiOutlineDelete />Delete</button>

                    </div>
                </div>
            </div>
            <div>
                <div>
                    <div className='w-11/12 mx-auto mt-10 '>

                        <div className='grid gap-6 grid-cols-3 justify-center '>
                            <div className=' text-center  rounded shadow h-20 w-58'>
                                <h2 className='font-bold  '>{days_since_contact}</h2>
                                <p>Days Since Contract</p>
                            </div>
                            <div className=' text-center rounded shadow h-20 w-58'>
                                <h2 className='font-bold'>{goal}</h2>
                                <p>Goal(Days)</p>
                            </div>
                            <div className=' text-center rounded shadow h-20 w-58'>
                                <h2 className='font-bold '>{next_due_date}</h2>
                                <p>Next Due</p>
                            </div>
                            <div className='mt-6 shadow w-203 h-20  '>
                                <div className='flex justify-between'>
                                    <p >Relationship Goal</p>
                                    <button className='btn'>Edit</button>
                                </div>
                                <div>
                                    <p>Connect every <span className='font-bold'>30 days</span></p>
                                </div>
                            </div>
                        </div>
                        <div className='shadow'>

                            <p className='mt-10 '>Quick Check-In</p>
                            <div className='space-x-15 '>
                                <button onClick={handleCallbtn} className='btn w-58 h-20 mt-6'><FiPhoneCall />Call</button>
                                <button onClick={handleTextBtn} className='btn w-58 h-20 mt-6'><BsChatLeftTextFill />Text</button>
                                <button onClick={handleVideoBtn} className='btn w-58 h-20 mt-6'><FaVideo />Video</button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default DetailsFriends;