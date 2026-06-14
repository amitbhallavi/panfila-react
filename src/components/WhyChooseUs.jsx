import { whyUs } from "../data/panfilaData";

export default function WhyChooseUs() {
  return (
    <section style={{ background: "#082E0F" }}>
      {/* Heading */}
      <div className="py-10 px-6 text-center" style={{ background: "#082E0F" }}>
        <p className="text-[#FFBB00] text-base font-bold uppercase tracking-widest">KNOW US</p>
        <h2 className="text-4xl md:text-6xl font-black text-[#FFBB00] mt-2">Why choose us?</h2>
      </div>

      {/* 3 boxes */}
      <div className="flex flex-col md:flex-row justify-center items-stretch pb-16 px-6 gap-0" style={{ background: "#002910" }}>
        {whyUs.map((item, i) => (
          <div
            key={item.id}
            className={`flex-1 max-w-sm p-8 border border-[#00B33B] ${
              i === 0 ? "rounded-tl-3xl rounded-bl-3xl" : i === 2 ? "rounded-tr-3xl rounded-br-3xl" : ""
            }`}
            style={{ background: "#082D0F" }}
          >
            <img src={item.icon} alt={item.title} className="w-32 mb-4" />
            <h3 className="text-[#00B33B] text-2xl font-bold mb-4">{item.title}</h3>
            <p className="text-white text-base leading-loose">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
