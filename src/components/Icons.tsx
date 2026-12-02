// Chunky pixel-style desktop icons (32×32 grid, crisp edges).
type P = { size?: number };
const S = ({ size = 32, children }: P & { children: React.ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges" aria-hidden="true">
    {children}
  </svg>
);

export const FolderIcon = ({ size }: P) => (
  <S size={size}>
    <path d="M2 7h11l2 3h15v17H2z" fill="#000" />
    <path d="M3 8h9l2 3h15v15H3z" fill="#f8d775" />
    <path d="M3 13h26v13H3z" fill="#e8b93a" />
    <path d="M3 13h26v1H3z" fill="#fff6c8" />
  </S>
);

export const CameraIcon = ({ size }: P) => (
  <S size={size}>
    <path d="M2 9h28v18H2z" fill="#000" />
    <path d="M3 10h26v16H3z" fill="#c0c0c0" />
    <path d="M10 6h10v4H10z" fill="#000" />
    <path d="M11 7h8v3h-8z" fill="#808080" />
    <path d="M10 12h12v12H10z" fill="#000" />
    <path d="M11 13h10v10H11z" fill="#004aad" />
    <path d="M13 15h4v3h-4z" fill="#9cc3ff" />
    <path d="M24 12h3v2h-3z" fill="#dc1400" />
  </S>
);

export const FilmIcon = ({ size }: P) => (
  <S size={size}>
    <path d="M4 4h24v24H4z" fill="#000" />
    <path d="M9 5h14v22H9z" fill="#c0c0c0" />
    <path d="M10 7h12v8H10z" fill="#00bf63" />
    <path d="M10 17h12v8H10z" fill="#dc1400" />
    {[6, 10, 14, 18, 22].map((y) => (
      <g key={y}>
        <path d={`M5 ${y}h2v2H5z`} fill="#fff" />
        <path d={`M25 ${y}h2v2h-2z`} fill="#fff" />
      </g>
    ))}
  </S>
);

export const BikeIcon = ({ size }: P) => (
  <S size={size}>
    <circle cx="8" cy="21" r="6" fill="none" stroke="#000" strokeWidth="2.5" />
    <circle cx="24" cy="21" r="6" fill="none" stroke="#000" strokeWidth="2.5" />
    <path d="M8 21l6-9h8l2 9M14 12l3 9h-9M20 8h4l-2 4" fill="none" stroke="#dc1400" strokeWidth="2.5" />
  </S>
);

export const ShirtIcon = ({ size }: P) => (
  <S size={size}>
    <path d="M10 3h12l8 6-4 6-3-2v16H9V13l-3 2-4-6z" fill="#000" />
    <path d="M11 4h3c0 2 1 3 2 3s2-1 2-3h3l7 5-3 4-3-2v17H10V11l-3 2-3-4z" fill="#004aad" />
    <path d="M13 15h6v4h-6z" fill="#fff" />
  </S>
);

export const MailIcon = ({ size }: P) => (
  <S size={size}>
    <path d="M2 7h28v19H2z" fill="#000" />
    <path d="M3 8h26v17H3z" fill="#fff" />
    <path d="M3 8l13 10L29 8v2L16 20 3 10z" fill="#808080" />
  </S>
);

export const DocIcon = ({ size }: P) => (
  <S size={size}>
    <path d="M6 2h14l6 6v22H6z" fill="#000" />
    <path d="M7 3h12v6h6v20H7z" fill="#fff" />
    <path d="M20 3l5 5h-5z" fill="#c0c0c0" />
    {[12, 15, 18, 21, 24].map((y) => (
      <path key={y} d={`M9 ${y}h14v1H9z`} fill="#808080" />
    ))}
  </S>
);
