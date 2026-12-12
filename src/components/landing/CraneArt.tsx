/* Stand-in drawings, used until photos are added to public/images/story. */

export function Crane() {
  /* Zigzag bracing down the mast. */
  const mast = Array.from({ length: 22 }, (_, i) => `L${i % 2 ? 790 : 850} ${230 + i * 60}`).join("");
  return (
    <svg viewBox="0 0 1000 1500" preserveAspectRatio="xMidYMin meet" className="size-full">
      <g fill="none" stroke="#e83627" strokeWidth="7" strokeLinejoin="round">
        <path d={`M790 130V1500M850 130V1500M790 170${mast}`} />
        <path d="M40 130H970M40 170H970M40 130v40" />
        <path d={`M40 170${Array.from({ length: 23 }, (_, i) => `L${80 + i * 40} ${i % 2 ? 170 : 130}`).join("")}`} strokeWidth="5" />
        <path d="M790 130l30-110 30 110M820 20L250 130M820 20l140 110" />
      </g>
      <rect x="880" y="170" width="90" height="80" fill="#111" />
      <rect x="735" y="170" width="55" height="70" fill="#e83627" />
      <rect x="743" y="180" width="30" height="30" fill="#fff" />
    </svg>
  );
}

