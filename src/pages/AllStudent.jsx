import StudentCard from "../component/StudentCard"
import { useEffect, useState } from 'react';
import axios from 'axios';
function Allstudent(){


const [student,setStudent] = useState([])
  useEffect(()=>{fetchStudent()},[])
    const fetchStudent = async()=>{
        try{
            const response = await axios.get("http://127.0.0.1:8000/api/students/");
            setStudent(response.data.results)
			console.log(student)

        }catch{
            alert("Failed to fetch the Student details")
        }
    }

	return(
		<>
		<h1>All Students</h1>
		<input type="text" placeholder="Search a name" onChange={(e) =>{
			const searchTerm = e.target.value.toLowerCase();
			const filteredStudents = student.filter((std) => 
			  std.std_name.toLowerCase().includes(searchTerm));
			if (searchTerm === ""){
				fetchStudent();

			}

			setStudent(filteredStudents);
		}}/>
		<div style={{display:"flex",gap:"20px",flexWrap:"wrap"}}>
		{
			student.map((std)=>(
				<StudentCard key = {std.id} name = {std.std_name} phone = {std.phone} dob = {std.dob} address ={std.address} course = {std.course}/>

			))
		}
		</div>
		
		</>
	)
}
export default Allstudent

