import { useDispatch, useSelector } from "react-redux";
import { loadMore } from "../store/store";
import { portfolioCards } from "../data/panfilaData";

function PortfolioCard({ card, big }) {
  return (
    <div
      className={`flex flex-col items-center justify-center text-center rounded-2xl p-4 cursor-pointer hover:scale-95 transition-transform duration-500 ${
        big ? "w-full max-w-xl" : "w-56"
      }`}
      style={{ background: "#003C16" }}
    >
      <img
        src={card.img}
        alt={card.title}
        className={`rounded-2xl border border-yellow-400 object-cover mb-3 ${big ? "w-full h-56" : "w-44 h-56"}`}
      />
      <h2 className="text-[#FFBB00] font-bold text-lg leading-tight">{card.title}</h2>
      <p className="text-white/80 text-sm mt-1">{card.desc}</p>
    </div>
  );
}

export default function Portfolio() {
  const dispatch = useDispatch();
  const showAll = useSelector((s) => s.portfolio.showAll);

  const smallCards = portfolioCards.filter((c) => c.type === "small");
  const bigCards   = portfolioCards.filter((c) => c.type === "big");

  const visibleSmall1 = smallCards.slice(0, 4);
  const visibleBig    = bigCards;
  const visibleSmall2 = showAll ? smallCards.slice(4) : [];

  return (
    <section style={{ background: "#00240D" }}>
      {/* Heading */}
      <div className="py-16 px-6 text-center" style={{ background: "#00280F" }}>
        <p className="text-[#009B34] text-lg font-medium tracking-widest uppercase mb-3">OUR LATEST WORKS</p>
        <h2 className="text-3xl md:text-5xl font-bold text-[#FFBB00] mb-4">We build websites that build your business!</h2>
        <p className="text-white text-base leading-relaxed max-w-4xl mx-auto">
          As a value driven organisation, we carry a purpose to empower businesses through process improvement and simplification by implementation of technology. With a vision to excel, our each plan and action is inspired by our core values.
        </p>
      </div>

      {/* Small cards row 1 */}
      <div className="flex flex-wrap justify-center gap-8 py-14 px-6" style={{ background: "#00240D" }}>
        {visibleSmall1.map((c) => <PortfolioCard key={c.id} card={c} big={false} />)}
      </div>

      {/* Big cards row */}
      <div className="flex flex-wrap justify-center gap-8 py-10 px-6" style={{ background: "#002A0F" }}>
        {visibleBig.map((c) => <PortfolioCard key={c.id} card={c} big={true} />)}
      </div>

      {/* Small cards row 2 (show after loadMore) */}
      {showAll && (
        <div className="flex flex-wrap justify-center gap-8 py-14 px-6" style={{ background: "#00240D" }}>
          {visibleSmall2.map((c) => <PortfolioCard key={c.id} card={c} big={false} />)}
        </div>
      )}

      {/* Load More button */}
      {!showAll && (
        <div className="flex justify-center items-center py-16" style={{ background: "#002910" }}>
          <button
            onClick={() => dispatch(loadMore())}
            className="bg-[#00B33B] hover:bg-[#FFBB00] hover:text-black text-white font-bold text-xl px-12 py-4 rounded-full transition-all duration-300"
          >
            LOAD MORE
          </button>
        </div>
      )}
    </section>
  );
}
