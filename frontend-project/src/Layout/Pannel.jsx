import React from 'react'
import { userAuth } from '../Context/AuthContext'
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

import { BiBuildings, BiLogOut, BiMoney, BiSolidReport } from "react-icons/bi";
import { FaRegUserCircle, FaUsers } from 'react-icons/fa'
import {} from "react-icons/md";


const Pannel = () => {
    const {user,logout} = userAuth()
      const nav = useNavigate();
      useEffect(() => {
        if (!user) {
          return nav("/login");
        }
      }, []);

  return (
    <div>
      <div className="">
        <div className=" bg-lime-500 px-6 py-3 flex justify-between items-center">
          <h1 className="text-white font-bold">SPMS</h1>
          <ul className="w-100 flex items-center justify-evenly">
            <li>
              <NavLink
                to="/"
                className="font-semibold text-white/90 hover:text-white"
              >
                <p className="hidden md:block">Department</p>
                <BiBuildings className="text-xl md:hidden block" />
              </NavLink>
            </li>
            <li>
              <NavLink
                to="staff"
                className="font-semibold text-white/90 hover:text-white"
              >
                <p className="hidden md:block">Staff</p>
                <FaUsers className="text-xl md:hidden block" />
              </NavLink>
            </li>

            <li>
              <NavLink
                to="payroll"
                className="font-semibold text-white/90 hover:text-white"
              >
                <p className="hidden md:block">Payroll</p>
                <BiMoney className="text-xl md:hidden block" />
              </NavLink>
            </li>
            <li>
              <NavLink
                to="report"
                className="font-semibold text-white/90 hover:text-white"
              >
                <p className="hidden md:block">Report</p>
                <BiSolidReport className="text-xl md:hidden block" />
              </NavLink>
            </li>
          </ul>
          <div className="flex gap-2">
            <div className="flex gap-2 items-center bg-white p-1.5 text-lime-700 rounded-md">
              <FaRegUserCircle className="" title={user?.name} />
              <p className="hidden md:block capitalize text-sm md:text-lg">
                {user?.name}
              </p>
            </div>
            <div onClick={()=>{
                if(!confirm("Are you sure want to logout?")) return;
                logout()
                nav('/login')
            }} className="p-1.5 cursor-pointer bg-red-500 text-xl text-white rounded-md text-center">
              <BiLogOut />
            </div>
          </div>
        </div>
      </div>
      <div className="">
        <Outlet/>
      </div>
    </div>
  );
}

export default Pannel