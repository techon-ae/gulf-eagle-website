/* A faint city and its cranes, repeated sideways behind the truck. */

/* x, width and height of each building. */
const towers = [
  [0, 70, 120], [80, 46, 200], [136, 90, 90], [240, 54, 250], [304, 80, 140], [400, 40, 210], [452, 110, 100],
  [580, 60, 180], [650, 90, 130], [760, 44, 260], [814, 70, 110], [900, 58, 190], [970, 100, 80], [1080, 50, 230], [1140, 60, 150],
];

export function Skyline() {
  return (
    <svg viewBox="0 0 1200 300" preserveAspectRatio="xMinYMax meet" className="h-full w-auto shrink-0" fill="#000" opacity="0.055">
      {towers.map(([x, w, h]) => (
        <path key={x} d={`M${x} 300V${300 - h}h${w}V300Z`} />
      ))}
      {/* Tower cranes. */}
      <path d="M196 300V30h6V300ZM120 40H300v6H120ZM199 8l90 32M699 300V60h6V300ZM640 70H840v6H640ZM702 40l-56 30M1022 300V20h6V300ZM940 30h170v6H940ZM1025 0l74 30" stroke="#000" strokeWidth="2" />
    </svg>
  );
}
