import {FiMenu} from 'react-icons/fi'
import {AiFillCloseCircle} from 'react-icons/ai'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

function HomeLayout({children}) {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    //checking if user is logged in or not
    const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

    //for displaying property according to the role of the user
    const role = useSelector((state) => state.auth.role);



    function hideDrawer() {
    document.getElementById('my-drawer').checked = false
    }

    function handleLogout(e) {
        e.preventDefault();
        //const res = await dispatch(logout());
        //if(res?.payload?.success) {
            navigate('/login');
        //}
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
                        {isLoggedIn && role === 'admin' && (
                            <li><Link to='/admin/dashboard' >Admin Dashboard</Link></li>
                        )}
                        <li><Link to='/course' >All Courses</Link></li>
                        <li><Link to='/contact' >Contact us</Link></li>
                        <li><Link to='/about' >About us</Link></li>
                        {!isLoggedIn && (
                        <li className="absolute bottom-4 w-[90%]">
                            <div className='w-full flex justify-around cursor-pointer'>
                                <button onClick={() => {navigate('/login'); hideDrawer()}} className='bg-yellow-500 text-black font-semibold text-lg px-6 py-3 rounded-lg hover:bg-yellow-600 transition-all ease-in-out duration-300'>
                                   <Link to='/login'>Login</Link>
                                </button>
                                <button onClick={() => {navigate('/register'); hideDrawer()}} className='bg-blue-500 text-white font-semibold text-lg px-6 py-3 rounded-lg hover:bg-blue-600 transition-all ease-in-out duration-300'>
                                      <Link to='/register'>Register</Link>
                                </button>
                            </div>
                        </li>    
                        )}
                        {isLoggedIn && (
                        <li className="absolute bottom-4 w-[90%]">
                            <div className='w-full flex justify-around cursor-pointer'>
                                <button onClick={() => {navigate('/login'); hideDrawer()}} className='bg-yellow-500 text-black font-semibold text-lg px-6 py-3 rounded-lg hover:bg-yellow-600 transition-all ease-in-out duration-300'>
                                   <Link to='/user/profile'>Profile</Link>
                                </button>
                                <button onClick={() => {navigate('/register'); hideDrawer()}} className='bg-blue-500 text-white font-semibold text-lg px-6 py-3 rounded-lg hover:bg-blue-600 transition-all ease-in-out duration-300'>
                                      <Link onClick={handleLogout}>Logout</Link>
                                </button>
                            </div>
                        </li>    
                        )}
                    </ul>
                </div>    
        </div>
            {children}
           <Footer/>
    </div>  
);
}
export default HomeLayout