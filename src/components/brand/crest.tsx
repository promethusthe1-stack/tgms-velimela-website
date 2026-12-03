import { cn } from "@/lib/utils";

type CrestProps = {
  className?: string;
};

/**
 * Placeholder school crest. Replace with the official logo once supplied.
 */
export function Crest({ className }: CrestProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      aria-hidden="true"
      className={cn("size-16", className)}
    >
      <defs>
        <radialGradient id="crestNavy" cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#164a7c" />
          <stop offset="60%" stopColor="#0b2a4a" />
          <stop offset="100%" stopColor="#061c33" />
        </radialGradient>
        <linearGradient id="crestGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd77a" />
          <stop offset="55%" stopColor="#f3a712" />
          <stop offset="100%" stopColor="#c77f06" />
        </linearGradient>
        <linearGradient id="crestBook" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f4e9d0" />
        </linearGradient>
        <linearGradient id="crestFlame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe9b0" />
          <stop offset="100%" stopColor="#f3a712" />
        </linearGradient>
      </defs>

      {/* Outer ring */}
      <circle cx="48" cy="48" r="46" fill="url(#crestGold)" />
      <circle cx="48" cy="48" r="43.5" fill="url(#crestNavy)" />
      <circle
        cx="48"
        cy="48"
        r="43.5"
        fill="none"
        stroke="#ffd77a"
        strokeOpacity="0.55"
        strokeWidth="0.8"
      />
      <circle
        cx="48"
        cy="48"
        r="38.5"
        fill="none"
        stroke="url(#crestGold)"
        strokeWidth="1.1"
      />

      {/* Open book */}
      <path
        d="M25.5 40.5c7.8-2.9 15.1-2.4 22.5 2.4 7.4-4.8 14.7-5.3 22.5-2.4v20.6c-7.8-2.6-15.1-2.1-22.5 2.5-7.4-4.6-14.7-5.1-22.5-2.5V40.5Z"
        fill="url(#crestBook)"
        stroke="#c77f06"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M48 42.9v20.2"
        stroke="#0b2a4a"
        strokeWidth="1.1"
        opacity="0.5"
      />
      <path
        d="M30 44.5c5.5-1.8 10.5-1.4 15.5 1.4M30 49c5.5-1.8 10.5-1.4 15.5 1.4M30 53.5c5.5-1.8 10.5-1.4 15.5 1.4"
        stroke="#b9a37a"
        strokeWidth="0.8"
        strokeLinecap="round"
        fill="none"
        opacity="0.85"
      />
      <path
        d="M66 44.5c-5.5-1.8-10.5-1.4-15.5 1.4M66 49c-5.5-1.8-10.5-1.4-15.5 1.4M66 53.5c-5.5-1.8-10.5-1.4-15.5 1.4"
        stroke="#b9a37a"
        strokeWidth="0.8"
        strokeLinecap="round"
        fill="none"
        opacity="0.85"
      />

      {/* Lamp flame above the book */}
      <path
        d="M48 22.5c2.2 5 .8 8.4-2.4 12.2-2-1.3-3-3.2-2.8-5.2.2-1.6 1.3-2.8 2.6-3.8 1-.9 2-1.9 2.6-3.2Z"
        fill="url(#crestFlame)"
      />
      <path
        d="M48 25.2v6.6"
        stroke="#f7d488"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Wordmarks */}
      <text
        x="48"
        y="73.5"
        textAnchor="middle"
        fill="url(#crestGold)"
        fontFamily="Georgia, serif"
        fontSize="7.2"
        fontWeight="700"
        letterSpacing="1.4"
      >
        TGMS
      </text>
      <text
        x="48"
        y="81"
        textAnchor="middle"
        fill="#f7ead0"
        fontFamily="Arial, sans-serif"
        fontSize="3.7"
        fontWeight="700"
        letterSpacing="2"
        opacity="0.92"
      >
        VELIMELA
      </text>
    </svg>
  );
}
