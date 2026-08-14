import { useState } from "react"
function Register(){
	let [first_name,setFirstName] = useState("")
	function formSubmit(){
		console.log(first_name)
	}
	return(
		<section id="register-page">
			<form>
				<h1>Register</h1>
				<div>
					<label > First name</label>
					<input type="text" name="first_name" onInput={(e)=>setFirstName(e.target.value)} />
				</div>
				<div>
					<label > Last name</label>
					<input type="text" name="last_name" />
				</div>
				<div>
					<label > Email</label>
					<input type="mail" name="email" />
				</div>
				<div>
					<label > Create Password</label>
					<input type="password" name="create_password" />
				</div>
				<div>
					<label > Confirm Password</label>
					<input type="password" name="confirm_password" />
				</div>
				<div>
					<button type="button" onClick={formSubmit}>Sign in</button>
				</div>
			</form>
		</section>
	)
}

export default Register