// Embleem: het ronde gouden monogram "AQ" rechtsonder in de hero.
function Embleem() {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center w-24 h-24 lg:w-28 lg:h-28 rounded-full border-2 border-[#C99E5D] bg-[#0A0806] shadow-[0_0_15px_rgba(212,175,55,0.25)] outline outline-1 outline-offset-[-8px] outline-[#C99E5D]/40"
    >
      <span
        className="text-4xl lg:text-5xl tracking-[0.08em] text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#6B4A1F] translate-x-[0.04em]"
        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
      >
        AQ
      </span>
    </div>
  );
}

export default Embleem;
