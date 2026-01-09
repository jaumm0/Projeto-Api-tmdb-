import react from  "react"

function InfoWeb (){
    return(
        <section
            className="bg-bginfoweb h-70" 
            >
            <section
            className="  text-white grid lg:grid-rows-2  sm:grid-1 md:grid-2 lg-grid-2 w-full  place-items-center    "
            >
                <h1
                className="text-4xl py-5 font-bold  "
                >
                    Discover Amazing Movies
                </h1>
                <p
                className="text-2xl w-200 text-center sm:text-xl md:text-lg  "
                >
                    Explore our curated collection of the greatest films ever made. Find your next favorite movie.
                </p>
            </section>
        </section>
    )
}

export default InfoWeb