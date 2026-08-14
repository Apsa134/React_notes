import StudentCard from "../component/StudentCard"

function Allstudent(){
	const students = [
	{
		id : 1,
		name : "Apsa",
		place : "Alappuzha",
		course : "Python"
	},
	{
		id : 2,
		name : "Biona",
		place : "Kottayam",
		course : "Python"
	},
	{
		id : 3,
		name : "Ardra",
		place : "Kollam",
		course : "Python"
	}
]
	return(
		<>
		<h1>All Students</h1>
		{
			students.map((std)=>(
				<StudentCard key = {std.id} name = {std.name} place = {std.place} course = {std.course}/>

			))
		}
		
		</>
	)
}
export default Allstudent

