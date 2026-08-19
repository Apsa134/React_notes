import { useState } from "react"
function Register(){
	// let [first_name,setFirstName] = useState("")
	let [formData,setFormData] = useState({
		first_name :"",
		last_name :"",
		email :"",
		create_password:"",
		confirm_password:""
	})

	const updateFormData = (e) =>{
		setFormData({...formData,[e.target.name]:e.target.value})
	}

	function formSubmit(){
		console.log(formData)
	}
	return(
		<section id="register-page">
			<form>
				<h1>Register</h1>
				<div>
					<label > First name</label>
					<input type="text" name="first_name" onInput={updateFormData} />
				</div>
				<div>
					<label > Last name</label>
					<input type="text" name="last_name" onInput={updateFormData} />
				</div>
				<div>
					<label > Email</label>
					<input type="mail" name="email" onInput={updateFormData}/>
				</div>
				<div>
					<label > Create Password</label>
					<input type="password" name="create_password" onInput={updateFormData}/>
				</div>
				<div>
					<label > Confirm Password</label>
					<input type="password" name="confirm_password" onInput={updateFormData} />
				</div>
				<div>
					<button type="button" onClick={formSubmit}>Sign in</button>
				</div>
			</form>
		</section>
	)
}

export default Register