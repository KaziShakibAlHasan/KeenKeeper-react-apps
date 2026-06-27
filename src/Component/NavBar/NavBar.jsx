import React from 'react';
import { AiOutlineHome } from 'react-icons/ai';
import { FaChartLine } from 'react-icons/fa';
import { RiTimeLine } from 'react-icons/ri';
import { Link, NavLink } from 'react-router';

const NavBar = () => {
    return (
        <div className='w-11/12 mx-auto'>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="flex-1">
                    <Link  className="btn btn-ghost text-xl text-black font-bold"to='/'>KeenKeeper</Link>
                </div>
                <div className="flex-none">
                    <ul className="menu menu-horizontal px-1">
                        <li><NavLink to={'/'} className={({isActive})=> `${isActive ? 'bg-[#244D3F] text-white'  : ''}` }><AiOutlineHome />Home</NavLink></li>
                        <li><NavLink to={'/timeline'} className={({isActive})=> `${isActive ? 'bg-[#244D3F] text-white'  : ''}` }><RiTimeLine />Timeline</NavLink></li>
                        <li><NavLink to={'stats'} className={({isActive})=>  `${isActive ? 'bg-[#244D3F] text-white'  : ''}` }><FaChartLine />
                            Stats</NavLink></li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default NavBar;