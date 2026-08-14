function Login(){
	return(
		<section id="login-page">
			<form>
				<h1>Login</h1>
				<div>
					<label > Email</label>
					<input type="mail" name="email" />
				</div>
				<div>
					<label > Password</label>
					<input type="password" name="password" />
				</div>
				<div>
					<button type="submit">Login in</button>
				</div>
			</form>
		</section>
	)
}

export default Login