// Heart (turn) and bulb (hint) icons. Colored while available; grey outline once used.

const USED = { fill: "none", stroke: "#8a95a3" };

export function Heart({ used }: { used: boolean }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" className="transition-colors duration-500">
      <path
        d="M12 20.5C5.5 16 3 12.6 3 9.2 3 6.6 5 4.5 7.6 4.5c1.8 0 3.4 1 4.4 2.6 1-1.6 2.6-2.6 4.4-2.6C19 4.500 21 6.600 21 9.200c0 3.400-2.500 6.800-9 11.300Z"
        strokeWidth="1.6"
        strokeLinejoin="round"
        {...(used ? USED : { fill: "#ff8a84", stroke: "#9f3d38" })}
      />
    </svg>
  );
}

export function Bulb({ used }: { used: boolean }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" className="transition-colors duration-500">
      <path
        d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17h5v-1.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z"
        strokeWidth="1.6"
        strokeLinejoin="round"
        {...(used ? USED : { fill: "#ffc53d", stroke: "#a86e00" })}
      />
      <path d="M9.8 19.5h4.4M10.8 22h2.4" strokeWidth="1.6" strokeLinecap="round" stroke={used ? "#8a95a3" : "#a86e00"} />
    </svg>
  );
}
