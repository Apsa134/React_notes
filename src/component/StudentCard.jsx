import React from 'react'

function StudentCard(props) {
  return (
	<div className='card'>
			<h4>{props.name}</h4>
			<p>Phone:{props.phone}</p>
			<p>Dob:{props.dob}</p>
			<p>Address:{props.address}</p>
			<p>Course:{props.course}</p>
	
	</div>
  )
}

export default StudentCard