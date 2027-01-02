import HomeLayout from "../Layouts/HomeLayout";
import aboutMainImange from '../assets/aboutMainImage.png'
import celebrities from "../Constants/CelebritiesData";
import CarousoleSlide from "../components/CarousoleSlide"
function AboutUs(){
    return(
        <HomeLayout>
            <div className="pl-20 pt-20 flex flex-col text-white">
                <div className="flex items-center gap-5 mx-10">
                    <section className="w-1/2 space-y-10">
                        <h1 className="text-5xl text-yellow-500 font-semibold">Affordable and Quality Education</h1>
                        <p className="text-lg text-gray-300">
                            our mission is to provide affordable and quality education to students worldwide.
                            We believe that education is a fundamental right, and we strive to make it accessible to everyone,
                            regardless of their background or financial situation. Our platform offers a wide range of courses 
                            and resources to help students achieve their academic goals and succeed in their careers.
                        </p>
                    </section>
                    <div className="w-1/2">
                        <img 
                        id='test1'
                        style={
                            {filter:"drop-Shadow(0px 10px 10px rgb(0,0,0) )"}
                        }
                        alt="aboutMainImage"
                        className="drop-shadow-2xl"
                        src={aboutMainImange}
                         />
                    </div>
                </div>
                <div className="carousel w-1/2 mx-auto mt-20 rounded-lg">
                    {celebrities && celebrities.map((celebrity, index) => (
                        <CarousoleSlide
                            key={index}
                            image={celebrity.image}
                            name={celebrity.name}
                            quote={celebrity.quote}
                            slideNum={celebrity.slideNum}
                            totalSlides={celebrities.length}
                        />
                    ))}
                </div>    
            </div>

        </HomeLayout>
        
    );
}
export default AboutUs