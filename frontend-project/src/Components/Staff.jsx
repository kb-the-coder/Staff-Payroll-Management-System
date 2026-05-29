import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {} from "react-icons/bi";
import { FaPlus, FaRegTimesCircle } from "react-icons/fa";
import {} from "react-icons/md";

const Staff = () => {
  const API_URL = "http://localhost:8001/api/department";
  const API_URL_S = "http://localhost:8001/api/staff";
  const [model, setModel] = useState(false);
  const [data, setData] = useState([]);
  const [dataS, setDataS] = useState([]);
  const [fdata, setFdata] = useState({
    first_name: "",
    last_name: "",
    job_title: "",
    gender: "",
    address: "",
    phone_number: "",
    dept_id: "",
  });
  const handleData = (e) => {
    const { name, value } = e.target;
    setFdata({ ...fdata, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (
        !fdata.first_name ||
        !fdata.last_name ||
        !fdata.gender ||
        !fdata.job_title ||
        !fdata.address ||
        !fdata.phone_number ||
        !fdata.dept_id
      ) {
        return toast.error("Fill all field");
      }
      const res = await axios.post(`${API_URL_S}/create`, fdata);
      if (!res.data.success) {
        return toast.error(res.data.message);
      }
      setFdata({
        first_name: "",
        last_name: "",
        job_title: "",
        gender: "",
        address: "",
        phone_number: "",
        dept_id: "",
      });
      return toast.success(res.data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${API_URL}/get`);
        setData(res.data.department);
      } catch (error) {
        toast.error(error.message);
      }
    };
    const fetchDataS = async () => {
          try {
            const res = await axios.get(`${API_URL_S}/get`);
            setDataS(res.data.staff);
          } catch (error) {
            toast.error(error.message);
          }
        };
        fetchDataS()
    fetchData();
  }, [fdata]);
  return (
    <div>
      <div className="flex items-center justify-between py-3 px-4 bg-taupe-100">
        <h1 className="text-xl font-semibold text-lime-700">
          Register Staff Member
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
                <p>No Staff Available</p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {dataS.map((d, i) => (
                <div className=" bg-white px-5 py-2 rounded-md" key={i}>
                  <div className="flex justify-between ">
                    <h1 className="text-lime-500 font-semibold">First Name:</h1>
                    <p className="text-gray-600">{d.first_name}</p>
                  </div>
                  <div className="flex justify-between ">
                    <h1 className="text-lime-500 font-semibold">Last Name:</h1>
                    <p className="text-gray-600">{d.last_name}</p>
                  </div>
                  <div className="flex justify-between ">
                    <h1 className="text-lime-500 font-semibold">Gender:</h1>
                    <p className="text-gray-600 capitalize">{d.gender}</p>
                  </div>
                  <div className="flex justify-between ">
                    <h1 className="text-lime-500 font-semibold">Address:</h1>
                    <p className="text-gray-600 capitalize">{d.address}</p>
                  </div>
                  <div className="flex justify-between ">
                    <h1 className="text-lime-500 font-semibold">
                      Phone Number:
                    </h1>
                    <p className="text-gray-600 capitalize">{d.phone_number}</p>
                  </div>
                  <div className="flex justify-between ">
                    <h1 className="text-lime-500 font-semibold">Job Title</h1>
                    <p className="text-gray-600 capitalize">{d.job_title}</p>
                  </div>
                  <div className="flex justify-between ">
                    <h1 className="text-lime-500 font-semibold">Department:</h1>
                    <p className="text-gray-600 font-semibold capitalize">
                      {d.dept_id?.dept_name}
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
                <p>No Staff Available</p>
              </div>
            </div>
          ) : (
            <table className="w-full  overflow-x-scroll">
              <thead>
                <tr className="bg-lime-500 text-white/70">
                  <th>#</th>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>Gender</th>
                  <th>Address</th>
                  <th>Phonenumber</th>
                  <th>Job Title</th>
                  <th>Department</th>
                </tr>
              </thead>
              <tbody>
                {dataS.map((d, i) => (
                  <tr
                    key={i}
                    className="bg-gray-100 text-center hover:bg-white"
                  >
                    <td className="p-1">{i + 1}</td>
                    <td>{d.first_name}</td>
                    <td>{d.last_name}</td>
                    <td>{d.gender}</td>
                    <td>{d.address}</td>
                    <td>{d.phone_number}</td>
                    <td>{d.job_title}</td>
                    <td className="font-semibold">{d.dept_id?.dept_name}</td>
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
                  Register Staff Member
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
                    First Name:
                  </label>
                  <input
                    value={fdata.first_name}
                    type="text"
                    name="first_name"
                    placeholder="Enter Department Code...."
                    className="w-full p-1.5 rounded-md border border-lime-500 focus:outline-lime-600"
                    onChange={handleData}
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="" className="text-lime-500 font-semibold">
                    Last Name:
                  </label>
                  <input
                    value={fdata.last_name}
                    type="text"
                    name="last_name"
                    placeholder="Enter Department name...."
                    className="w-full p-1.5 rounded-md border border-lime-500 focus:outline-lime-600"
                    onChange={handleData}
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="" className="text-lime-500 font-semibold">
                    Gender:
                  </label>
                  <select
                    name="gender"
                    value={fdata.gender}
                    onChange={handleData}
                    required
                    className="w-full p-1.5 rounded-md border border-lime-500 focus:outline-lime-600"
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="" className="text-lime-500 font-semibold">
                    Address:
                  </label>
                  <input
                    value={fdata.address}
                    type="text"
                    name="address"
                    placeholder="Enter Address...."
                    className="w-full p-1.5 rounded-md border border-lime-500 focus:outline-lime-600"
                    onChange={handleData}
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="" className="text-lime-500 font-semibold">
                    PhoneNumber:
                  </label>
                  <input
                    value={fdata.phone_number}
                    type="number"
                    name="phone_number"
                    placeholder="Enter Phone Number...."
                    className="w-full p-1.5 rounded-md border border-lime-500 focus:outline-lime-600"
                    onChange={handleData}
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="" className="text-lime-500 font-semibold">
                    PhoneNumber:
                  </label>
                  <input
                    value={fdata.job_title}
                    type="text"
                    name="job_title"
                    placeholder="Enter Job Title...."
                    className="w-full p-1.5 rounded-md border border-lime-500 focus:outline-lime-600"
                    onChange={handleData}
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="" className="text-lime-500 font-semibold">
                    Department:
                  </label>
                  <select
                    name="dept_id"
                    value={fdata.dept_id}
                    onChange={handleData}
                    required
                    className="w-full p-1.5 rounded-md border border-lime-500 focus:outline-lime-600"
                  >
                    <option value="">Select Department</option>
                    {data.map((d, i) => (
                      <option key={i} value={d._id}>
                        {d.dept_name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="w-full">
                <button
                  type="submit"
                  className="cursor-pointer p-2 w-100 text-white font-semibold bg-lime-500 rounded-md"
                >
                  Register Staff Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Staff;
