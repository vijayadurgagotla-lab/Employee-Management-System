import axios from 'axios'
import React, { useEffect, useState } from 'react'
import {useNavigate, useParams} from 'react-router-dom'

const EditDepartment = () =>{
    const {id} = useParams()
    const [department,setDepartment] = useState([])
    const[depLoading,setDepLoading] = useState(false)
    const navigate = useNavigate()
     useEffect(() => {
       const fetchDepartments = async () => {
        setDepLoading(true)
         try {
           const response = await axios.get(`http://localhost:5000/api/department/${id}`, {
             headers: {
               Authorization: `Bearer ${localStorage.getItem('token')}`
             }
           });
           if (response.data.success) {
             setDepartment(response.data.department)
           }
         } catch (error) {
           if (error.response && !error.response.data.success) {
             alert(error.response.data.error);
           }
         }finally{
            setDepLoading(false)
         }
       };
       fetchDepartments(); // ✅ call the function
     }, []);
      const handleChange = (e) => {
    const { name, value } = e.target;
    setDepartment({ ...department, [name]: value });
  };
  const handleSubmit = async(e) => {
    e.preventDefault();
        try {
          const response = await axios.put(
            `http://localhost:5000/api/department/${id}`,
            department,
            {
              headers: {
                "Authorization": `Bearer ${localStorage.getItem('token')}`  // ✅ fixed typo: tocken → token
              }
            }
          );
          if (response.data.success) {
            navigate("/admin-dashboard/departments");
          }
        } catch (error) {
          if (error.response && !error.response.data.success) {
            alert(error.response.data.error);
          }
        }
  }
    return(
        <>{depLoading? <div>Loading...</div>:
         <div className="add-dep-wrapper">
      <div className="add-dep-card">
        <h3 className="add-dep-title">Edit Department</h3>
        <form onSubmit ={handleSubmit}>
          <div className="input-group">
            <label>Department Name</label>
            <input
              type="text"
              name="dep_name"
              onChange={handleChange}
              value={department.dep_name}
              placeholder="Department Name"
              className="add-dep-input"
            />
          </div>
          <div className="input-group">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Description"
              onChange={handleChange}
              value={department.description}
              className="add-dep-input"
              rows="4"
            />
          </div>
          <button type="submit" className="add-dep-btn">
            Edit Department
          </button>
        </form>
      </div>
    </div>
    }</>
    )
}
export default EditDepartment