import { useDispatch, useSelector } from "react-redux";
import { setActiveLink, toggleMenu, closeMenu } from "../store/store";

const links = ["home", "design", "marketing", "portfolio"];

export default function Navbar() {
  const dispatch = useDispatch();
  const { activeLink, menuOpen } = useSelector((s) => s.nav);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex h-[70px]" style={{ background: "#00220D" }}>
      {/* Logo section */}
      <div className="flex items-center px-8 w-[40%]" style={{ background: "#00220D" }}>
        <img
          src="https://panfila.in/wp-content/uploads/2023/07/PGS_PANFILA_RC8000_WHITE-250x63.png"
          alt="Panfila"
          className="h-10 object-contain cursor-pointer hover:scale-110 transition-transform"
        />
      </div>

      {/* Desktop nav links */}
      <div className="hidden md:flex w-[60%] items-center justify-evenly" style={{ background: "#00220D" }}>
        {links.map((link) => (
          <button
            key={link}
            onClick={() => dispatch(setActiveLink(link))}
            className={`text-xl font-semibold uppercase tracking-wide transition-all duration-300 hover:scale-110 flex items-center gap-1 ${
              activeLink === link ? "text-[#FFBB00]" : "text-white hover:text-[#FFBB00]"
            }`}
          >
            {link}
            {(link === "design" || link === "marketing") && (
              <svg className="w-3 h-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            )}
          </button>
        ))}
      </div>

      {/* Mobile hamburger */}
      <div className="md:hidden ml-auto flex items-center pr-6">
        <button onClick={() => dispatch(toggleMenu())} className="text-white flex flex-col gap-1.5">
          <span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu dropdown */}
      {menuOpen && (
        <div className="absolute top-[70px] left-0 w-full md:hidden flex flex-col gap-2 px-6 py-4" style={{ background: "#00220D" }}>
          {links.map((link) => (
            <button
              key={link}
              onClick={() => { dispatch(setActiveLink(link)); dispatch(closeMenu()); }}
              className="text-left text-white uppercase font-semibold py-2 border-b border-green-900 hover:text-[#FFBB00] transition-colors"
            >
              {link}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
