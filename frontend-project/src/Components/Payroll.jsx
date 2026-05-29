import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {} from "react-icons/bi";
import { FaPlus, FaRegTimesCircle } from "react-icons/fa";
import { MdDelete, MdEdit } from "react-icons/md";

const Payroll = () => {
  const API_URL = "http://localhost:8001/api/department";
  const API_URL_S = "http://localhost:8001/api/staff";
  const API_URL_P = "http://localhost:8001/api/payroll";
  const month = ['January','Feburary','March','April','May','June','July','August','September','October','November','December']
  const [model, setModel] = useState(false);
  const [data, setData] = useState([]);
  const [dataS, setDataS] = useState([]);
  const [dataP, setDataP] = useState([]);
  const [edit, setEdit] = useState(null);
  const [fdata, setFdata] = useState({
    staff_id: "",
    dept_id: "",
    gloss_salary: 0,
    total_deduction: 0,
    month: "",
  });
  const handleData = (e) => {
    const { name, value } = e.target;
    setFdata({ ...fdata, [name]: value });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (
        !fdata.staff_id ||
        !fdata.dept_id ||
        !fdata.gloss_salary ||
        !fdata.total_deduction ||
        !fdata.month
      ) {
        return toast.error("Fill all field");
      }
      if(edit){
              const res = await axios.put(`${API_URL_P}/update/${edit}`, fdata);
              if (!res.data.success) {
                return toast.error(res.data.message);
              }
              setFdata({
                staff_id: "",
                dept_id: "",
                gloss_salary: 0,
                total_deduction: 0,
                month: "",
              });
              return toast.success(res.data.message);
      }
      const res = await axios.post(`${API_URL_P}/create`, fdata);
      if (!res.data.success) {
        return toast.error(res.data.message);
      }
      setFdata({
        staff_id: "",
        dept_id: "",
        gloss_salary: 0,
        total_deduction: 0,
        month: "",
      });
      return toast.success(res.data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleEdit = (d) =>{
    setModel(true)
    setFdata(d)
    setEdit(d._id)

  }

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
        const fetchDataP = async () => {
          try {
            const res = await axios.get(`${API_URL_P}/get`);
            setDataP(res.data.payroll);
          } catch (error) {
            toast.error(error.message);
          }
        };
  const handleDelete = async (d) => {
    try {
      if (!confirm("Are you sure you want to delete")) return;
      const res = await axios.delete(`${API_URL_P}/delete/${d}`);
      if (!res.data.success) {
        return toast.error(res.data.message);
      }
      fetchDataP()
      return toast.success(res.data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };
  useEffect(() => {

        fetchDataP()
    fetchDataS();
    fetchData();
  }, [fdata]);

  const staff = dataS.filter((o)=>o.dept_id?._id === fdata.dept_id)

  console.log(dataP)
  return (
    <div>
      <div className="flex items-center justify-between py-3 px-4 bg-taupe-100">
        <h1 className="text-xl font-semibold text-lime-700">Declare Payroll</h1>
        <div
          className="flex items-center gap-2 font-semibold bg-lime-500 text-white p-2 rounded-md cursor-pointer"
          onClick={() => {
            setModel(true);
            setEdit(null);
            setFdata({
              staff_id: "",
              dept_id: "",
              gloss_salary: 0,
              total_deduction: 0,
              month: "",
            });
          }}
        >
          <FaPlus />
          <p className="hidden md:block">Create</p>
        </div>
      </div>
      <div className="p-2 bg-lime-100">
        <div className="md:hidden block">
          {dataP.length == 0 ? (
            <div className="flex items-center justify-center">
              <div className="w-100 p-2 text-center text-gray-500">
                <p>No Pay Roll Available</p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {dataP.map((d, i) => (
                <div className=" bg-white px-5 py-2 rounded-md" key={i}>
                  <div className="flex justify-between">
                    <h1 className="text-gray-600">#{i + 1}</h1>
                    <div className="flex w-10 justify-between">
                      <MdEdit
                        onClick={() => handleEdit(d)}
                        className="text-blue-500 text-xl"
                      />
                      <MdDelete
                        onClick={() => handleDelete(d._id)}
                        className="text-red-500 text-xl"
                      />
                    </div>
                  </div>
                  <div className="flex justify-between ">
                    <h1 className="text-lime-500 font-semibold">
                      Staff Member:
                    </h1>
                    <p className="text-gray-600">{d.staff?.first_name}</p>
                  </div>
                  <div className="flex justify-between ">
                    <h1 className="text-lime-500 font-semibold">Department:</h1>
                    <p className="text-gray-600">{d.dept_id?.dept_name}</p>
                  </div>
                  <div className="flex justify-between ">
                    <h1 className="text-lime-500 font-semibold">
                      Gloss Salary:
                    </h1>
                    <p className="text-green-500 capitalize">
                      + {parseInt(d.gloss_salary).toLocaleString()} FRW
                    </p>
                  </div>
                  <div className="flex justify-between ">
                    <h1 className="text-lime-500 font-semibold">
                      Total Deduction:
                    </h1>
                    <p className="text-red-500 capitalize">
                      - {parseInt(d.total_deduction).toLocaleString()} FRW
                    </p>
                  </div>
                  <div className="flex justify-between ">
                    <h1 className="text-lime-500 font-semibold">Net Salary</h1>
                    <p className="text-blue-500 capitalize">
                      {parseInt(d.net_salary).toLocaleString()} FRW
                    </p>
                  </div>

                  <div className="flex justify-between ">
                    <h1 className="text-lime-500 font-semibold">Month:</h1>
                    <p className="text-gray-600 capitalize">{d.month}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="bg-white rounded-md p-2 hidden md:block">
          {dataP.length == 0 ? (
            <div className="flex items-center justify-center">
              <div className="w-100 p-2 text-center text-gray-500">
                <p>No Payroll Available</p>
              </div>
            </div>
          ) : (
            <table className="w-full  overflow-x-scroll">
              <thead>
                <tr className="bg-lime-500 text-white/70">
                  <th>#</th>
                  <th>Staff Member</th>
                  <th>Department</th>
                  <th>Gloss Salary</th>
                  <th>Total Deduction</th>
                  <th>Net Salary</th>
                  <th>Month</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {dataP.map((d, i) => (
                  <tr
                    key={i}
                    className="bg-gray-100 text-center hover:bg-white"
                  >
                    <td className="p-1">{i + 1}</td>
                    <td>{d.staff_id?.first_name}</td>
                    <td>{d.dept_id?.dept_name}</td>
                    <td className="text-green-500">
                      +{parseInt(d.gloss_salary).toLocaleString()} FRW
                    </td>
                    <td className="text-red-500">
                      -{parseInt(d.total_deduction).toLocaleString()} FRW
                    </td>
                    <td className="text-blue-500">
                      {parseInt(d.net_salary).toLocaleString()} FRW
                    </td>
                    <td>{d.month}</td>
                    <td className="flex justify-evenly gap-2 pt-2">
                      <MdEdit
                        onClick={() => handleEdit(d)}
                        className="text-blue-500"
                      />
                      <MdDelete
                        onClick={() => handleDelete(d._id)}
                        className="text-red-500"
                      />
                    </td>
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
                  Declare Payroll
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
                <div className="flex flex-col gap-1">
                  <label htmlFor="" className="text-lime-500 font-semibold">
                    Staff Member:
                  </label>
                  <select
                    name="staff_id"
                    value={fdata.staff_id}
                    onChange={handleData}
                    required
                    className="w-full p-1.5 rounded-md border border-lime-500 focus:outline-lime-600"
                  >
                    <option value="">Select Staff Member</option>
                    {staff.map((d, i) => (
                      <option key={i} value={d._id}>
                        {d.first_name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="" className="text-lime-500 font-semibold">
                    Gloss Salary:
                  </label>
                  <input
                    value={fdata.gloss_salary}
                    type="number"
                    name="gloss_salary"
                    placeholder="Enter Gloss Salary...."
                    className="w-full p-1.5 rounded-md border border-lime-500 focus:outline-lime-600"
                    onChange={handleData}
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="" className="text-lime-500 font-semibold">
                    Total Deduction
                  </label>
                  <input
                    value={fdata.total_deduction}
                    type="number"
                    name="total_deduction"
                    placeholder="Enter Total Deduction...."
                    className="w-full p-1.5 rounded-md border border-lime-500 focus:outline-lime-600"
                    onChange={handleData}
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="" className="text-lime-500 font-semibold">
                    Month:
                  </label>
                  <select
                    name="month"
                    value={fdata.month}
                    onChange={handleData}
                    required
                    className="w-full p-1.5 rounded-md border border-lime-500 focus:outline-lime-600"
                  >
                    <option value="">Select month</option>
                    {month.map((d, i) => (
                      <option key={i} value={d}>
                        {d}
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
                  {edit ? "Edit Payroll" : "Declare Payroll"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payroll;
