import {FiMenu} from 'react-icons/fi'
import {AiFillCloseCircle} from 'react-icons/ai'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'

function HomeLayout({children}) {

    function hideDrawer() {
    document.getElementById('my-drawer').checked = false
}

return (
    <div className="min-h-[60vh]">
        <div className="drawer absolute left-0 z-50 w-fit">
            <input className="drawer-toggle " id='my-drawer' type='checkbox'/>
                <div className="drawer-content">
                    <label htmlFor="my-drawer" className="cursor-pointer relative">
                            <FiMenu  size={30} className='text-3xl text-black absolute top-5 left-5'/>
                    </label>
                </div>
                <div className="drawer-side ">
                    <label htmlFor="my-drawer" className="drawer-overlay"></label>
                    <ul className="menu p-4 w-80 h-full bg-gray-800 text-white">
                        <li className="w-fit absolute right-2 z-50 top-2">
                            <button onClick={hideDrawer} className='cursor-pointer'>
                                    <AiFillCloseCircle size={30} className='text-3xl text-white'/>
                            </button>
                        </li>
                        <li><Link to='/' >Home</Link></li>
                        <li><Link to='/course' >All Courses</Link></li>
                        <li><Link to='/contact' >Contact us</Link></li>
                        <li><Link to='/about' >About us</Link></li>
                        <li><Link to='/login' >Login</Link></li>
                        <li><Link to='/register' >Register</Link></li>
                    </ul>
                </div>    
        </div>
            {children}
           <Footer/>
    </div>  
);
}
export default HomeLayout