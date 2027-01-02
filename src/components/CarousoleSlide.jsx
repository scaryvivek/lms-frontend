function CarousoleSlide({ image, name, quote,slideNum,totalSlides }) {
  return (
         <div id={`slide${slideNum}`} className="carousel-item relative w-full">
            <div className="flex flex-col items-center justify-center gap-3 px-[15%]">
                <img src={image} className="w-40 rounded-full border-2 border-gray-50" />
                <h1 className="text-2xl font-semibold">{name}</h1>
                <p className="text-lg text-gray-300 text-center">
                {quote}
                </p>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href={`#slide${(slideNum - 2 + totalSlides) % totalSlides + 1}`} className="btn btn-circle">❮</a>
                    <a href={`#slide${(slideNum )%totalSlides+ 1}`} className="btn btn-circle">❯</a>
                </div>
            </div>
        </div>
  );
}
export default CarousoleSlide