import { useState,useEffect} from "react"
import axios from "axios"
import { useParams } from "react-router-dom"
function StudentDetail(){
	const{id} = useParams();
	const[student,setStudent] = useState([])
	useEffect(()=>{fetchStudent()},[])
    const fetchStudent = async()=>{
        try{
            const response = await axios.get("http://127.0.0.1:8000/api/students/${id}/");
            setStudent(response.data)

        }catch{
            alert("Failed to fetch the Student details")
        }
    }
	return(
		<>
		(
			<div>
					<h2>{student.name}</h2>
					<p>Phone :{student.phone}</p>
					<p>Dob ; {student.dob}</p>
			</div>
		)
		</>
	)
}

export default StudentDetail
