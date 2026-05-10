export function ProgressRing({ value }: { value: number }) {
  const radius = 25;
  const circumference = 2 * Math.PI * radius;
  const dash = (value / 100) * circumference;

  return (
    <svg aria-label={`${value}% complete`} className="h-16 w-16 shrink-0" viewBox="0 0 68 68">
      <circle cx="34" cy="34" r={radius} fill="none" stroke="#CECBF6" strokeWidth="7" />
      <circle
        cx="34"
        cy="34"
        r={radius}
        fill="none"
        stroke="#534AB7"
        strokeDasharray={`${dash} ${circumference}`}
        strokeLinecap="round"
        strokeWidth="7"
        transform="rotate(-90 34 34)"
      />
      <text x="34" y="38" fill="#3C3489" fontSize="12" fontWeight="600" textAnchor="middle">
        {value}%
      </text>
    </svg>
  );
}
