import aboutImg from "../assets/about.svg";

function About() {
  return (
    <section className="w-full px-6 py-16 text-white md:px-10 lg:px-16">
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">

        {/* LEFT SIDE: VR IMAGE */}
        <div className="flex justify-center md:-translate-x-8">
          <img
            src={aboutImg}
            alt="Person experiencing virtual reality"
            className="w-full max-w-md object-contain"
          />
        </div>

        {/* RIGHT SIDE: CONTENT */}
        <div className="flex flex-col gap-6">
          <h2 className="text-3xl font-bold leading-tight md:text-4xl">
            ABOUT
            <br />
            <span className="font-light">HYDRA VR</span>
          </h2>

          <h3 className="text-lg font-bold">
            EGET MI PROIN SED LIBERO ENIM SED FAUCIBUS TURPIS.
          </h3>

          <p className="text-sm leading-7 text-gray-300">
            Vitae sapien pellentesque habitant morbi tristique senectus
            et netus. Feugiat nibh sed pulvinar proin gravida hendrerit
            lectus. Mi sit amet mauris commodo quis imperdiet massa
            tincidunt nunc.
          </p>

          <p className="text-sm leading-7 text-gray-300">
            Pellentesque habitant morbi tristique senectus et netus.
            Nibh tortor id aliquet lectus proin nibh nisl condimentum.
          </p>

          <button className="w-fit rounded-full bg-gradient-to-r from-[#8176AF] to-[#C0B7E8] px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1">
            LET'S GET IN TOUCH
          </button>
        </div>

      </div>
    </section>
  );
}

export default About;