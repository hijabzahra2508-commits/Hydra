import Vrimg from "../assets/hero.svg";
function Hero() {
  return (
    <>
      <section className="w-full px-10 py-12 ">
        <div className="grid md:grid-cols-2  grid-cols-1 items-center md:gap-8 ">
          {/* HERO_LEFT SIDE TEXT AREA */}

          <div className="flex flex-col gap-6 text-white">
            <h1 className="text-5xl font-bold leading-tight">
              <span className="bg-linear-to-r from-[#8176AF] to-[#C0B7E8] bg-clip-text text-transparent">
                Dive
              </span>{" "}
              Into The Depths <br />
              Of{" "}
              <span className="bg-linear-to-r from-[#8176AF] to-[#C0B7E8] bg-clip-text text-transparent">
                Virtual Reality
              </span>
            </h1>

            <p className="max-w-lg text-sm text-gray-300 leading-7">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore nisl tincidunt eget.
              Lectus mauris eros in vitae .
            </p>

            <button className="w-fit rounded-full bg-linear-to-r from-[#8176AF] to-[#C0B7E8] px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:scale-105 hover:-translate-y-2">
              BUILD YOUR WORLD
            </button>
          </div>

          {/* HERO_IMAGE  */}

          <div className="flex items-center justify-center">
            <img
              src={Vrimg}
              alt="heroImg"
              className="object-contain max-w-xl w-full"
            />
          </div>
        </div>
      </section>
    </>
  );
}
export default Hero;