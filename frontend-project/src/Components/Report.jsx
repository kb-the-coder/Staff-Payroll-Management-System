import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {} from "react-icons/bi";
import { FaPlus, FaRegTimesCircle } from "react-icons/fa";
import {} from "react-icons/md";

const Report = () => {
  const API_URL_D = "http://localhost:8001/api/staff";
  const API_URL = "http://localhost:8001/api/department";
  const API_URL_P = "http://localhost:8001/api/payroll";
  const [data, setData] = useState([]);
  const [dataD, setDataD] = useState([]);
  const [dataP, setDataP] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${API_URL}/get`);
        setData(res.data.department);
      } catch (error) {
        toast.error(error.message);
      }
    };
    const fetchDataD = async () => {
      try {
        const res = await axios.get(`${API_URL_D}/get`);
        setDataD(res.data.staff);
      } catch (error) {
        toast.error(error.message);
      }
    };
    const fetchDataP = async () => {
      try {
        const res = await axios.get(`${API_URL_P}/get`);
        setDataP(res.data.payroll);
      } catch (error) {
        toast.error(error.message);
      }
    };
    fetchDataP();
    fetchDataD();
    fetchData();
  }, []);

  

  const report = dataD.map((s) => {
    const fname = s.first_name;
    const lname = s.last_name;
    const jtitle = s.job_title;
    const dept = s.dept_id?.dept_name
    const net = dataP.filter((p) => p.staff_id?._id === s._id);

    return {
      fname,
      lname,
      jtitle,
      department: dept,
      netSalary: net.length ==0?null: net[0]?.net_salary,
    };
  });


  return (
    <div>
      <div className="py-3 px-4 bg-taupe-100">
        <h1 className="text-xl text-center font-semibold text-lime-700">Report Analysis</h1>
      </div>
      <div className="p-2 bg-lime-100">
        <div className="md:hidden block">
          {report.length == 0 ? (
            <div className="flex items-center justify-center">
              <div className="w-100 p-2 text-center text-gray-500">
                <p>No Report Available</p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {report.map((d, i) => (
                <div className=" bg-white px-5 py-2 rounded-md" key={i}>
                  <div className="flex justify-between ">
                    <h1 className="text-lime-500 font-semibold">Firstname:</h1>
                    <p className="text-gray-600">{d.fname}</p>
                  </div>
                  <div className="flex justify-between ">
                    <h1 className="text-lime-500 font-semibold">LastName:</h1>
                    <p className="text-gray-600">{d.lname}</p>
                  </div>
                  <div className="flex justify-between ">
                    <h1 className="text-lime-500 font-semibold">Job Title:</h1>
                    <p className="text-gray-600">{d.jtitle}</p>
                  </div>
                  <div className="flex justify-between ">
                    <h1 className="text-lime-500 font-semibold">Department:</h1>
                    <p className="text-gray-600">{d.department}</p>
                  </div>
                  <div className="flex justify-between ">
                    <h1 className="text-lime-500 font-semibold">Net Salary:</h1>
                    <p
                      className={`${!d.netSalary ? "text-red-500" : "text-green-600"}`}
                    >
                      {d.netSalary
                        ? parseInt(d.netSalary).toLocaleString() + " FRW"
                        : "Doesn't Get Paid Yet"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="bg-white rounded-md p-2 hidden md:block">
          {report.length == 0 ? (
            <div className="flex items-center justify-center">
              <div className="w-100 p-2 text-center text-gray-500">
                <p>No Report Available</p>
              </div>
            </div>
          ) : (
            <table className="w-full  overflow-x-scroll">
              <thead>
                <tr className="bg-lime-500 text-white/70">
                  <th>#</th>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>Job Title</th>
                  <th>Department </th>
                  <th>Net Salary</th>
                </tr>
              </thead>
              <tbody>
                {report.map((d, i) => (
                  <tr
                    key={i}
                    className="bg-gray-100 text-center hover:bg-white"
                  >
                    <td className="p-1">{i + 1}</td>
                    <td>{d.fname}</td>
                    <td>{d.lname}</td>
                    <td>{d.jtitle}</td>
                    <td>{d.department}</td>
                    <td
                      className={`${!d.netSalary ? "text-red-500" : "text-green-600"}`}
                    >
                      {d.netSalary
                        ? parseInt(d.netSalary).toLocaleString() + " FRW"
                        : "Doesn't Get Paid Yet"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Report;
