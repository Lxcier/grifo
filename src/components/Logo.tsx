/**
 * Logo Grifo — três arranhões, nunca um chicote.
 * Menor em cima, maior no meio, um embaixo. Só o arranhão do meio
 * carrega o fio vermelho, que termina numa única gota (Vermelho Sangue).
 */
export default function Logo({
  light = false,
  width = 120,
}: {
  light?: boolean;
  width?: number;
}) {
  const stroke = light ? "#f2f3f1" : "#10151b";
  return (
    <svg
      width={width}
      height={(width * 62) / 120}
      viewBox="0 0 120 62"
      fill="none"
      role="img"
      aria-label="Grifo — três arranhões, só o do meio sangra"
    >
      <path d="M20 13 Q44 19 60 25" stroke={stroke} strokeWidth="6" strokeLinecap="round" />
      <path d="M10 31 Q54 37 100 48" stroke={stroke} strokeWidth="8" strokeLinecap="round" />
      <path d="M24 49 Q48 53 70 57" stroke={stroke} strokeWidth="6" strokeLinecap="round" />
      <path d="M62 40 L62 51" stroke="#b91f24" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="62" cy="55" r="3.5" fill="#b91f24" />
    </svg>
  );
}
