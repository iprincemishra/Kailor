import { SERVICES } from "@/constants/services"

const Services = () => {
    return (
        <section id='services' className='min-h-screen bg-black '>
            <div className="flex  items-center py-10 flex-col">
                <h1 className="text-white/90 text-6xl font-heading flex items-center gap-10">
                    <div className="w-10 h-0.5 lg:w-20 bg-white rounded-xl lg:mt-4" />
                    Services
                    <div className="w-10 h-0.5 bg-white rounded-xl lg:mt-4" />
                </h1>
                <p className="text-neutral-500 text-center ">A collection of projects that showcase my skills in web development</p>
            </div>
            <div className="py-10 flex items-center flex-col gap-5">
                {SERVICES.map((service, key) => (
                    <div key={service.id} className="flex flex-col lg:flex-row items-center justify-between w-[90%] border border-white/20 px-10 py-10 rounded-2xl bg-neutral-900 gap-5">
                        {/* LEFT COLUMN: Service-focused details */}
                        <div className="lg:col-span-6 flex flex-col justify-center">
                            <h1 className="mt-6 font-heading text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl bg-clip-text text-transparent bg-linear-to-b from-white via-white to-neutral-400">
                                {service.title}
                            </h1>
                            <p className="mt-6 max-w-xl text-sm lg:text-lg lg:leading-8 leading-5.5 text-neutral-400">
                                {service.description}
                            </p>
                        </div>

                        {/* RIGHT COLUMN: Custom design process images */}
                        <div className="lg:col-span-5 overflow-hidden">
                            {/* Main image showing custom design work */}
                            <div className="relative w-full h-60 lg:h-90 rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-neutral-900 group lg:flex justify-center ">
                                <img
                                    src={service.imageUrl}
                                    alt="Custom women's tailoring design process"
                                    className="w-full h-full object-cover opacity-75 transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>


                        </div>
                    </div>
                )
                )}
            </div>
        </section>
    )
}

export default Services
