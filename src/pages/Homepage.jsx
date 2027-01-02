import { Link } from "react-router-dom"
import HomeLayout from "../Layouts/HomeLayout"

function Homepage(){
    return (
        <HomeLayout>
            <div className="pt-10 text-white flex  items-center justify-center gap-10 mx-16 h-[90vh]">
                <div className="w-1/2 space-y-6">
                    <h1 className="text-5xl font-semibold">
                       Find out best <span className="text-yellow-500 font-weight-bold">Online courses</span>
                    </h1>
                    <p className="text-lg text-gray-300">
                        Discover the most popular online courses and advance your career with our expert-led training programs.
                    </p>

                    <div className="space-x-6">
                        <Link to='/course' >
                            <button className="bg-yellow-500 cursor-pointer text-black font-semibold text-lg px-6 py-3 rounded-lg hover:bg-yellow-600 transition-all ease-in-out duration-300">
                                Explore courses
                            </button>
                        </Link>
                        <Link to='/register' >
                            <button className="bg-transparent border-2 cursor-pointer border-gray-500 text-yellow-400 font-semibold text-lg px-6 py-3 rounded-lg hover:bg-yellow-500 hover:text-black transition-all ease-in-out duration-300">
                                Get started
                            </button>
                        </Link>
                    </div>
                </div>
                <div className="w-1/2 flex items-center justify-center">
                    <img src="https://i.postimg.cc/HkM9GkzK/watermarked-img-7351973346984849197.webp " alt="Hero" className="w-full h-full object-cover"/>
                </div>
            </div>
        </HomeLayout>
    )
}
export default Homepage