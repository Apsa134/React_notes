import { Link } from "react-router-dom";

function Navbar(){
    return(
        <nav>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li>Services</li>
                <li><Link to="/all-students">All Students</Link></li>
                <li><Link to="/signin">Login</Link></li>
                <li><Link to="/signup">Register</Link></li>
            </ul>
        </nav>
    )
}
export default Navbar;