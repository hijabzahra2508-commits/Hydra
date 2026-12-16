import Img_1 from "../assets/card_1.svg";
import Img_2 from "../assets/card_2.svg";
import Img_3 from "../assets/card_3.svg";
import Img_4 from "../assets/card_4.svg";

function Services() {
  const services = [
    {
      title: "SIMULATION",
      description:
        "Explore immersive virtual environments with realistic simulations.",
      image: Img_1,
    },
    {
      title: "EDUCATION",
      description:
        "Learn new skills through interactive virtual reality experiences.",
      image: Img_2,
    },
    {
      title: "SELF-CARE",
      description:
        "Discover relaxing virtual spaces designed for your wellbeing.",
      image: Img_3,
    },
    {
      title: "OUTDOOR",
      description: "Experience exciting outdoor adventures in virtual worlds.",
      image: Img_4,
    },
  ];

  return (
    <section className="w-full px-6 py-16 text-white md:px-10 lg:px-16">
      <div className="mb-12 grid grid-cols-1 items-center gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold md:text-4xl">WHY BUILD</h2>
          <div className="flex items-center gap-4">
            <span className="text-2xl font-light">WITH HYDRA?</span>
            <span className="text-3xl text-[#C0B7E8]">⟶</span>
          </div>
        </div>

        <p className="text-sm leading-7 text-gray-300">
         Vitae sapien pellentesque habitant morbi tristique senectus et netus et. Feugiat 
nibh sed pulvinar proin gravida hendrerit lectus. Mi sit amet mauris commodo 
quis imperdiet massa tincidunt nunc. Viverra aliquet eget sit amet tellus. Ornare 
lectus sit amet est placerat in. Lectus magna fringilla urna porttitor rhoncus vitae.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
        {services.map((service) => (
          <div
            key={service.image}
            className="rounded-[35px] bg-[#211E2E] p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-950/40"
          >
            <div className="mx-auto mb-6 h-44 w-44 overflow-hidden rounded-full border-[10px] border-[#0E0E16] bg-gradient-to-br from-[#8176AF] to-[#C0B7E8]">
              <img
                src={service.image}
                alt={service.title}
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
              />
            </div>
            <h3 className="mb-4 text-lg font-bold">{service.title}</h3>
            <div className="mx-auto mb-4 h-px w-3/4 bg-[#C0B7E8]/50" />
            <p className="mb-6 text-sm leading-6 text-gray-300">
              {service.description}
            </p>
            <button className="rounded-full bg-gradient-to-r from-[#8176AF] to-[#C0B7E8] px-7 py-3 text-xs font-bold text-[#211E2E] transition-transform duration-300 hover:scale-105">
              TRY IT NOW
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
