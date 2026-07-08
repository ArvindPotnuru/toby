type OrnamentProps = {
  className?: string;
};

/**
 * Stylized palmette / lotus fan mark taken from the Toby Grill and Bar
 * signboard. Uses currentColor so it can be tinted per placement.
 */
export default function Ornament({ className }: OrnamentProps) {
  // Six-petal lotus/palmette fan per the brand font specification.
  const leafAngles = [-50, -30, -10, 10, 30, 50];

  return (
    <svg
      viewBox="0 0 100 64"
      className={className}
      fill="currentColor"
      role="presentation"
      aria-hidden="true"
    >
      {leafAngles.map((angle) => (
        <path
          key={angle}
          d="M50 5 C 56 24, 56 36, 50 46 C 44 36, 44 24, 50 5 Z"
          transform={`rotate(${angle} 50 46)`}
        />
      ))}
      <path d="M50 49 l3.8 4.9 -3.8 4.9 -3.8 -4.9 Z" />
    </svg>
  );
}
