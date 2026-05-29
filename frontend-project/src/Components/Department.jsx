import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {} from "react-icons/bi";
import { FaPlus, FaRegTimesCircle } from "react-icons/fa";
import {} from "react-icons/md";

const Department = () => {
  const API_URL = "http://localhost:8001/api/department";
  const [model, setModel] = useState(false);
  const [data,setData] = useState([])
  const [fdata, setFdata] = useState({
    dept_code: "",
    dept_name: "",
    base_salary: "",
  });
  const handleData = (e) => {
    const { name, value } = e.target;
    setFdata({ ...fdata, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log(fdata)
      if (!fdata.dept_code || !fdata.dept_name || !fdata.base_salary) {
        return toast.error("Fill all field");
      }
      const res = await axios.post(`${API_URL}/create`, fdata);
      if (!res.data.success) {
        return toast.error(res.data.message);
      }
      setFdata({
        dept_code: "",
        dept_name: "",
        base_salary: "",
      });
      return toast.success(res.data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(()=>{
    const fetchData= async()=>{
      try {
        const res = await axios.get(`${API_URL}/get`)
        setData(res.data.department);
      } catch (error) {
        toast.error(error.message)
      }
    }
    fetchData()
  },[fdata])
  return (
    <div>
      <div className="flex items-center justify-between py-3 px-4 bg-taupe-100">
        <h1 className="text-xl font-semibold text-lime-700">
          Create Department
        </h1>
        <div
          className="flex items-center gap-2 font-semibold bg-lime-500 text-white p-2 rounded-md cursor-pointer"
          onClick={() => setModel(true)}
        >
          <FaPlus />
          <p className="hidden md:block">Create</p>
        </div>
      </div>
      <div className="p-2 bg-lime-100">
        <div className="md:hidden block">
          {data.length == 0 ? (
            <div className="flex items-center justify-center">
              <div className="w-100 p-2 text-center text-gray-500">
                <p>No Department Available</p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {data.map((d, i) => (
                <div className=" bg-white px-5 py-2 rounded-md" key={i}>
                  <div className="flex justify-between ">
                    <h1 className="text-lime-500 font-semibold">
                      Department Code:
                    </h1>
                    <p className="text-gray-600 font-bold">{d.dept_code}</p>
                  </div>
                  <div className="flex justify-between ">
                    <h1 className="text-lime-500 font-semibold">
                      Department Name:
                    </h1>
                    <p className="text-gray-600">{d.dept_name}</p>
                  </div>
                  <div className="flex justify-between ">
                    <h1 className="text-lime-500 font-semibold">
                      Base Salary:
                    </h1>
                    <p className="text-green-600">
                      {parseInt(d.base_salary).toLocaleString()} FRW
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="bg-white rounded-md p-2 hidden md:block">
          {data.length == 0 ? (
            <div className="flex items-center justify-center">
              <div className="w-100 p-2 text-center text-gray-500">
                <p>No Department Available</p>
              </div>
            </div>
          ) : (
            <table className="w-full  overflow-x-scroll">
              <thead>
                <tr className="bg-lime-500 text-white/70">
                  <th>#</th>
                  <th>Department Code</th>
                  <th>Department Name</th>
                  <th>Base Salary</th>
                </tr>
              </thead>
              <tbody>
                {data.map((d, i) => (
                  <tr
                    key={i}
                    className="bg-gray-100 text-center hover:bg-white"
                  >
                    <td className="p-1">{i + 1}</td>
                    <td className="font-bold">{d.dept_code}</td>
                    <td>{d.dept_name}</td>
                    <td className="text-green-500">{parseInt(d.base_salary).toLocaleString()} FRW</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
      {model && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center"
          onClick={() => {
            setModel(false);
          }}
        >
          <div
            className=" bg-white w-110 p-4 rounded-md"
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-2">
              <div className="flex justify-between items-center pb-2">
                <h1 className="text-lg font-semibold text-lime-500">
                  Create Department
                </h1>
                <div
                  className="text-gray-500 text-2xl"
                  onClick={() => setModel(false)}
                >
                  <FaRegTimesCircle />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <label htmlFor="" className="text-lime-500 font-semibold">
                    Department Code:
                  </label>
                  <input
                    value={fdata.dept_code}
                    type="text"
                    name="dept_code"
                    placeholder="Enter Department Code...."
                    className="w-full p-1.5 rounded-md border border-lime-500 focus:outline-lime-600"
                    onChange={handleData}
                    required
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="" className="text-lime-500 font-semibold">
                    Department Name:
                  </label>
                  <input
                    value={fdata.dept_name}
                    type="text"
                    name="dept_name"
                    placeholder="Enter Department name...."
                    className="w-full p-1.5 rounded-md border border-lime-500 focus:outline-lime-600"
                    onChange={handleData}
                    required
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="" className="text-lime-500 font-semibold">
                    Base Salary:
                  </label>
                  <input
                    value={fdata.base_salary}
                    type="number"
                    name="base_salary"
                    placeholder="Enter Base Salary.."
                    className="w-full p-1.5 rounded-md border border-lime-500 focus:outline-lime-600"
                    onChange={handleData}
                    required
                  />
                </div>
              </div>
              <div className="w-full">
                <button
                  type="submit"
                  className="cursor-pointer p-2 w-100 text-white font-semibold bg-lime-500 rounded-md"
                >
                  Create Department
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Department;
