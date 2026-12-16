import Logo from "../assets/hydralog.png";
import Text from "../assets/hydratext.png";
function Navbar() {
  const link = ["ABOUT", "SERVICES", "TECHNOLOGIES", "HOW TO"];

  return (
    <>
      <nav className="flex justify-between items-center pt-4 px-6">
        <div className="flex items-center gap-4">
          <img src={Logo} alt="" className="h-15 w-16" />
          <img src={Text} alt="Hydra_Text" className="h-10 w-10" />
        </div>
        <div className="flex items-center gap-8 text-white">
          {link.map((link) => (
            <a
              key={link}
              href="#"
              className="text-white text-sm font-bold hover:text-purple-400 transition-colors"
            >
              {link}
            </a>
          ))}
        </div>
        <div className="flex gap-3">
          <button className="rounded-full text-white border-2 border-white font-bold px-6 py-3 text-xs transition-colors hover:bg-white hover:text-purple-400">
            Contact us
          </button>
          <button className="rounded-full bg-linear-to-r from-[#8176AF] to-[#C0B7E8] text-black transition px-6 py-3">
            Join Hydra
          </button>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
