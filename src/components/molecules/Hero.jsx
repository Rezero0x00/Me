import React from "react";

const Hero = () => {
    return (
        <section className="md:px-20 md:text-[15px] sm:py-36 sm:px-10 lg:px-40 px-5 py-24 md:py-48 lg:py-60 xl:px-60">
            <div className="flex flex-col-reverse items-center justify-between gap-12 sm:flex-row">

                {/* Text */}
                <article className="sm:max-w-lg xs:text-center sm:text-left">
                    <h1 className="text-base font-[600] text-primary md:text-xl">
                        Hello 👋, I'm
                        <span className="mt-1 block text-4xl font-[700] text-white dark:text-[#364252] lg:text-5xl">
                            Muhammad Raihan Alifiandra
                        </span>
                    </h1>

                    <h2 className="mb-5 text-[12px] font-medium font-RobotoMono mt-3">
                        Electrical Engineering Student
                    </h2>

                    <p className="mb-10 font-medium text-[14px] leading-relaxed text-secondary font-RobotoMono">
                        An Electrical Engineering Student at Politeknik Caltex Riau,
                        Tech Enthusiast, and Software Developer. Welcome to my
                        portfolio website where I share projects, experiments,
                        and everything I want to show the{" "}
                        <span className="font-[700] text-dark dark:text-white">
                            World
                        </span>.
                    </p>

                    <div className="buttons mt-7">
                        <a
                            href="/contact"
                            className="px-5 py-3 border rounded-lg bg-[#F3F4F6] text-[#141517] hover:border-slate-400 shadow-lg hover:bg-[#1A1B1F] hover:text-slate-200"
                        >
                            Follow Me
                        </a>

                        <a
                            href="https://github.com/Rezero0x00"
                            target="_blank"
                            rel="noreferrer"
                            className="px-5 py-3 bg-[#1A1B1F] text-slate-200 rounded-lg shadow-lg ml-3 hover:bg-[#F3F4F6] hover:text-black hover:border hover:border-slate-200"
                        >
                            Github
                        </a>
                    </div>
                </article>

                {/* Profile Image */}
                <div className="flex justify-center">
                    <img
                        src="images/rei.png"
                        alt="Rei"
                        className="w-52 h-52 md:w-72 md:h-72 object-cover rounded-full border-4 border-slate-300 shadow-2xl"
                    />
                </div>

            </div>
        </section>
    );
};

export default Hero;