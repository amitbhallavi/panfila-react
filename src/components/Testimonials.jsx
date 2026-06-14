import { testimonials } from "../data/panfilaData";

export default function Testimonials() {
  return (
    <section style={{ background: "#082E0F" }}>
      {/* Heading */}
      <div className="py-8 flex justify-center" style={{ background: "#082F0F" }}>
        <h2 className="text-5xl md:text-6xl font-bold text-[#FFBB00]">Our Happy Clients!</h2>
      </div>

      {/* Cards */}
      <div className="flex flex-col md:flex-row flex-wrap justify-center gap-12 px-6 py-16">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="w-full max-w-sm rounded-tl-3xl rounded-tr-3xl rounded-bl-[70px] rounded-br-3xl p-8 flex flex-col"
            style={{
              background: "#082D0F",
              boxShadow: `0 0 20px 2px ${t.glow}`,
            }}
          >
            <p className="text-white text-base leading-relaxed flex-1">{t.quote}</p>

            <div className="flex items-center gap-4 mt-6">
              <img
                src={t.logo}
                alt={t.name}
                className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                style={{ border: `6px solid ${t.border}` }}
              />
              <div>
                <h4 className="text-white font-semibold text-base">{t.name}</h4>
                <p className="text-gray-400 text-sm mt-1">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
