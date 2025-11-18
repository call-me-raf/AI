export const TatarOrnament = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M100 20 L120 60 L160 60 L130 85 L145 125 L100 100 L55 125 L70 85 L40 60 L80 60 Z"
        fill="currentColor"
        opacity="0.2"
      />
      <circle cx="100" cy="100" r="70" stroke="currentColor" strokeWidth="2" fill="none" />
      <circle cx="100" cy="100" r="50" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <path
        d="M100 30 Q120 50 100 70 Q80 50 100 30 M100 130 Q120 150 100 170 Q80 150 100 130 M30 100 Q50 120 70 100 Q50 80 30 100 M130 100 Q150 120 170 100 Q150 80 130 100"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <circle cx="100" cy="30" r="5" fill="currentColor" />
      <circle cx="100" cy="170" r="5" fill="currentColor" />
      <circle cx="30" cy="100" r="5" fill="currentColor" />
      <circle cx="170" cy="100" r="5" fill="currentColor" />
    </svg>
  );
};

export const TatarBorder = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 400 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <pattern id="tatarPattern" x="0" y="0" width="40" height="20" patternUnits="userSpaceOnUse">
        <path
          d="M0 10 L10 5 L20 10 L10 15 Z M20 10 L30 5 L40 10 L30 15 Z"
          fill="currentColor"
          opacity="0.6"
        />
        <circle cx="10" cy="10" r="2" fill="currentColor" />
        <circle cx="30" cy="10" r="2" fill="currentColor" />
      </pattern>
      <rect width="400" height="20" fill="url(#tatarPattern)" />
    </svg>
  );
};

export const TatarCorner = ({ className = "", position = "top-left" }: { className?: string; position?: string }) => {
  const rotations = {
    "top-left": "0",
    "top-right": "90",
    "bottom-right": "180",
    "bottom-left": "270"
  };

  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform: `rotate(${rotations[position as keyof typeof rotations]}deg)` }}
    >
      <path
        d="M0 0 L30 0 Q40 0 40 10 L40 30 Q40 40 30 40 L10 40 Q0 40 0 30 Z"
        fill="currentColor"
        opacity="0.3"
      />
      <path
        d="M0 0 L20 0 L20 20 L0 20 Z"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <circle cx="10" cy="10" r="3" fill="currentColor" />
      <path
        d="M5 5 L15 15 M15 5 L5 15"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
};
