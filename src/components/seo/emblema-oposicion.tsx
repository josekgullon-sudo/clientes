import type { SlugLanding } from "@/lib/sitio";

/** Emblemas propios. No copian escudos ni marcas oficiales. */
export function EmblemaOposicion({
  oposicion,
  className = "size-8",
  titulo,
}: {
  oposicion: SlugLanding;
  className?: string;
  titulo?: string;
}) {
  const comun = {
    viewBox: "0 0 48 48",
    className,
    role: titulo ? ("img" as const) : undefined,
    "aria-label": titulo,
    "aria-hidden": titulo ? undefined : true,
  };

  switch (oposicion) {
    case "correos":
      return (
        <svg {...comun}>
          <rect x="6" y="12" width="36" height="24" rx="3" fill="#FFD100" stroke="#003A70" strokeWidth="2.2" />
          <path d="M8 14.5 L24 26 L40 14.5" fill="none" stroke="#003A70" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M8 34 L18 24" fill="none" stroke="#003A70" strokeWidth="2" />
          <path d="M40 34 L30 24" fill="none" stroke="#003A70" strokeWidth="2" />
        </svg>
      );
    case "policia-nacional":
      return (
        <svg {...comun}>
          <path d="M24 4 L40 10 v12 c0 11 -7 18 -16 22 C15 40 8 33 8 22 V10 Z" fill="#1D4E89" stroke="#F5C542" strokeWidth="2.2" />
          <path d="M24 14 l2.2 6.6 h7 l-5.6 4.1 2.1 6.6 L24 27.2 18.3 31.3 l2.1 -6.6 -5.6 -4.1 h7 Z" fill="#F5C542" />
        </svg>
      );
    case "guardia-civil":
      return (
        <svg {...comun}>
          <path d="M8 28 L24 8 L40 28 Z" fill="#1E5631" stroke="#E8C547" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="10" y="27" width="28" height="5" rx="1.5" fill="#E8C547" />
          <path d="M14 34 h20 v6 H14 Z" fill="#1E5631" stroke="#E8C547" strokeWidth="1.8" />
        </svg>
      );
    case "policia-local-andalucia":
      return (
        <svg {...comun}>
          <path d="M24 4 L40 10 v12 c0 11 -7 18 -16 22 C15 40 8 33 8 22 V10 Z" fill="#0C3D6E" stroke="#7DCEA0" strokeWidth="2.2" />
          <g>
            {[0, 1, 2, 3].map((i) =>
              [0, 1, 2, 3].map((j) => (
                <rect
                  key={`${i}-${j}`}
                  x={16 + i * 4}
                  y={18 + j * 4}
                  width="4"
                  height="4"
                  fill={(i + j) % 2 === 0 ? "#F8FAFC" : "#111827"}
                />
              )),
            )}
          </g>
          <rect x="16" y="18" width="16" height="16" fill="none" stroke="#7DCEA0" strokeWidth="1.4" />
        </svg>
      );
    case "agente-aeat":
      return (
        <svg {...comun}>
          <rect x="10" y="8" width="28" height="32" rx="3" fill="#F8FAFC" stroke="#0B4F6C" strokeWidth="2.2" />
          <path d="M16 16 h16 M16 22 h16 M16 28 h10" stroke="#0B4F6C" strokeWidth="2" strokeLinecap="round" />
          <circle cx="32" cy="32" r="8" fill="#F0B429" stroke="#0B4F6C" strokeWidth="1.8" />
          <path d="M32 28 v8 M29.5 30.2 h5" stroke="#0B4F6C" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "tramitacion-procesal":
      return (
        <svg {...comun}>
          <path d="M24 8 v28" stroke="#E8C872" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M12 16 h24" stroke="#E8C872" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M12 16 l-5 10 h10 Z" fill="#F8EDEF" stroke="#7A1F3D" strokeWidth="1.6" />
          <path d="M36 16 l-5 10 h10 Z" fill="#F8EDEF" stroke="#7A1F3D" strokeWidth="1.6" />
          <rect x="16" y="36" width="16" height="4" rx="1.5" fill="#E8C872" />
        </svg>
      );
    case "auxilio-judicial":
      return (
        <svg {...comun}>
          <rect x="8" y="20" width="22" height="8" rx="2" fill="#F0A36B" stroke="#3B2458" strokeWidth="1.8" transform="rotate(-28 19 24)" />
          <rect x="26" y="10" width="6" height="28" rx="2" fill="#3B2458" />
          <rect x="14" y="36" width="22" height="5" rx="1.5" fill="#F0A36B" />
        </svg>
      );
    case "aux-age":
      return (
        <svg {...comun}>
          <rect x="10" y="8" width="22" height="30" rx="2.5" fill="#F8FAFC" stroke="#1B4F72" strokeWidth="2.2" />
          <path d="M15 16 h12 M15 22 h12 M15 28 h8" stroke="#1B4F72" strokeWidth="2" strokeLinecap="round" />
          <rect x="26" y="22" width="12" height="16" rx="2" fill="#5EEAD4" stroke="#1B4F72" strokeWidth="1.8" />
        </svg>
      );
    case "admin-age":
      return (
        <svg {...comun}>
          <path d="M8 20 L24 8 L40 20" fill="none" stroke="#FBBF24" strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="12" y="20" width="24" height="18" fill="#1E3A5F" stroke="#FBBF24" strokeWidth="2" />
          <rect x="21" y="26" width="6" height="12" fill="#FBBF24" />
          <rect x="15" y="24" width="4" height="4" fill="#FBBF24" />
          <rect x="29" y="24" width="4" height="4" fill="#FBBF24" />
        </svg>
      );
  }
}
