import { Link, useNavigate } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  const IsAuthenticated = !!localStorage.getItem('access');
  const navigate = useNavigate();

  const logoutbutton = () => {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    navigate('/login');
  };
  
  return (
    <>
      <nav className="navbar">

        <div className="logo">
          <Link className='link_logo' to='/' >PropertyHub</Link>
        </div>

        <ul className="nav-links">
          <li><Link className='link' to="/" >Home</Link></li>
          <li><Link className='link' to="/properties" >Properties</Link></li>
          {
            IsAuthenticated ? (
              <>
                <li><Link className='link' to="/dashboard" >Dashboard</Link></li>
                <button className='link' onClick={logoutbutton} className='danger' >Logout</button>
              </>
            ) : (
              <>
                <li><Link className='link' to="/login" >Login</Link></li>
                <li><Link className='link' to="/register" >Register</Link></li>
              </>
            )
          }
        </ul>

      </nav>
    </>
  )
}

export default Navbar