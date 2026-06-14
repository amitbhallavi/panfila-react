import { services } from "../data/panfilaData";

// Inline SVG icons map
const iconMap = {
  "fab fa-wordpress":       <svg viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 text-white"><path d="M21.469 6.825c.84 1.537 1.318 3.3 1.318 5.175 0 3.979-2.156 7.456-5.363 9.325l3.295-9.527c.615-1.54.82-2.771.82-3.864 0-.405-.026-.78-.07-1.109m-7.981.105c.647-.03 1.232-.105 1.232-.105.582-.075.514-.93-.067-.899 0 0-1.755.138-2.88.138-1.057 0-2.834-.138-2.834-.138-.583-.031-.659.855-.075.899 0 0 .551.075 1.13.105l1.68 4.605-2.37 7.08L5.524 6.93c.646-.03 1.23-.105 1.23-.105.582-.075.514-.93-.068-.899 0 0-1.753.138-2.878.138-.203 0-.44-.006-.691-.017C4.86 3.952 8.174 2.056 12 2.056c2.904 0 5.544 1.107 7.526 2.92-.047-.003-.095-.006-.145-.006-1.05 0-1.8.913-1.8 1.891 0 .872.518 1.609 1.063 2.483.411.72.891 1.643.891 2.977 0 .915-.354 1.994-.821 3.479l-1.075 3.585-3.903-11.56zm-1.6 17.459c-1.006 0-1.976-.148-2.892-.416l3.068-8.914 3.151 8.633c.021.055.048.104.078.15-1.07.346-2.211.547-3.405.547M2.056 12c0-1.566.34-3.053.94-4.39l5.181 14.2C4.461 20.183 2.056 16.371 2.056 12M12 0C5.373 0 0 5.372 0 12 0 18.627 5.373 24 12 24c6.628 0 12-5.373 12-12 0-6.628-5.372-12-12-12"/></svg>,
  "fas fa-laptop-code":     <svg viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 text-white"><path d="M4 6h16v10H4zm0 12h16a2 2 0 002-2V6a2 2 0 00-2-2H4a2 2 0 00-2 2v10a2 2 0 002 2zm-1 2h18v2H3z"/></svg>,
  "fas fa-feather-pointed": <svg viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 text-white"><path d="M20.707 5.826l-3.535-3.533a.999.999 0 00-1.408-.006L3.343 15.37a.999.999 0 00-.283.679l-.026 3.287a1 1 0 001 1.012h.013l3.285-.026a.998.998 0 00.679-.283L20.707 7.234a1 1 0 000-1.408zm-4.242 2.830l-1.414-1.414 1.414-1.414 1.414 1.414-1.414 1.414z"/></svg>,
  "fab fa-digital-ocean":   <svg viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 text-white"><path d="M12 1.5C6.201 1.5 1.5 6.201 1.5 12S6.201 22.5 12 22.5 22.5 17.799 22.5 12 17.799 1.5 12 1.5zm0 18.75v-3.75a5.25 5.25 0 010-10.5 5.25 5.25 0 010 10.5v3.75z"/></svg>,
  "fas fa-cart-shopping":   <svg viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 text-white"><path d="M6 2l1.5 9h9L18 2H6zM1 1h3l.5 3H20l-2 9H5L3 4H1V1zm5 16a2 2 0 100 4 2 2 0 000-4zm11 0a2 2 0 100 4 2 2 0 000-4z"/></svg>,
  "fas fa-paintbrush":      <svg viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 text-white"><path d="M7 14c-1.66 0-3 1.34-3 3 0 1.31-1.16 2-2 2 .92 1.22 2.49 2 4 2 2.21 0 4-1.79 4-4 0-1.66-1.34-3-3-3zm13.71-9.37l-1.34-1.34c-.39-.39-1.02-.39-1.41 0L9 12.25 11.75 15l9.96-9.96c.39-.39.39-1.02 0-1.41z"/></svg>,
  "fas fa-globe":           <svg viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 text-white"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>,
  "fas fa-server":          <svg viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 text-white"><path d="M4 1h16a1 1 0 011 1v4a1 1 0 01-1 1H4a1 1 0 01-1-1V2a1 1 0 011-1zm0 8h16a1 1 0 011 1v4a1 1 0 01-1 1H4a1 1 0 01-1-1v-4a1 1 0 011-1zm0 8h16a1 1 0 011 1v4a1 1 0 01-1 1H4a1 1 0 01-1-1v-4a1 1 0 011-1zM7 4a1 1 0 100 2 1 1 0 000-2zm0 8a1 1 0 100 2 1 1 0 000-2zm0 8a1 1 0 100 2 1 1 0 000-2z"/></svg>,
};

export default function Services() {
  return (
    <section style={{ background: "#0A2F10" }}>
      {/* Heading */}
      <div className="py-14 flex justify-center items-center">
        <h2 className="text-6xl md:text-7xl font-bold text-[#FFBB00]">Our Services</h2>
      </div>

      {/* Row 1 */}
      <div className="flex flex-wrap justify-center gap-10 px-6 pb-10">
        {services.slice(0, 4).map((s) => (
          <ServiceCard key={s.id} service={s} />
        ))}
      </div>

      {/* Row 2 */}
      <div className="flex flex-wrap justify-center gap-10 px-6 pb-16">
        {services.slice(4).map((s) => (
          <ServiceCard key={s.id} service={s} />
        ))}
      </div>
    </section>
  );
}

function ServiceCard({ service }) {
  return (
    <div
      className="relative w-64 h-52 rounded-3xl flex flex-col justify-center items-center gap-2 hover:scale-105 transition-transform duration-300 cursor-pointer"
      style={{ background: service.boxBg }}
    >
      {/* Icon box floating above */}
      <div
        className="absolute -top-8 left-10 w-24 h-24 rounded-2xl flex items-center justify-center shadow-lg"
        style={{ background: service.iconBg }}
      >
        {iconMap[service.icon]}
      </div>

      <h3 className="text-white font-bold text-3xl mt-10">{service.label}</h3>
      <p className="text-white/80 text-lg">{service.sub}</p>
    </div>
  );
}
