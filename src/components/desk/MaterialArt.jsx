import { useId } from 'react';

/**
 * Hand-built SVG product illustrations for the market board, category cards
 * and the trade desk. Everything is local, crisp at any size and animated with
 * CSS so the artwork stays on-theme with the trading terminal.
 */
export default function MaterialArt({ id = 'tmt-steel', accent = '#f6b35a', className = '' }) {
  const raw = useId();
  const gid = `art-${raw.replace(/[^a-zA-Z0-9]/g, '')}`;
  const bg = `url(#${gid}-bg)`;
  const glow = `url(#${gid}-glow)`;
  const grid = `url(#${gid}-grid)`;
  const metal = `url(#${gid}-metal)`;
  const tint = `url(#${gid}-tint)`;

  const art = (() => {
    switch (id) {
      case 'hr-coil':
        return (
          <g className="art-coils">
            {[
              { x: 84, y: 86, r: 38 },
              { x: 158, y: 76, r: 46 },
              { x: 238, y: 92, r: 32 },
            ].map((coil) => (
              <g key={coil.x}>
                <ellipse cx={coil.x} cy={coil.y + 16} rx={coil.r + 8} ry={7} fill="#000" opacity="0.28" />
                <circle cx={coil.x} cy={coil.y} r={coil.r} fill="none" stroke={metal} strokeWidth="15" />
                <circle cx={coil.x} cy={coil.y} r={coil.r} fill="none" stroke="#0b1424" strokeWidth="2" opacity="0.55" />
                <circle
                  cx={coil.x}
                  cy={coil.y}
                  r={coil.r - 2}
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity="0.2"
                  strokeWidth="2"
                  strokeDasharray="18 34"
                  className="art-spin-slow"
                />
                <circle cx={coil.x} cy={coil.y} r={coil.r - 12} fill="none" stroke="#111d31" strokeWidth="2" />
              </g>
            ))}
            <path d="M30 142h260" stroke={accent} strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="4 8" />
          </g>
        );

      case 'copper-cathode':
        return (
          <g className="art-plates">
            {[0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(${62 + i * 52} 44)`}>
                <path d={`M18 0v-14`} stroke="#d9e2f1" strokeWidth="2.5" />
                <circle cx="18" cy="-17" r="3.2" fill="none" stroke="#d9e2f1" strokeWidth="2" />
                <path d="M2 0h32l5 96H-3z" fill={tint} opacity={0.92 - i * 0.08} />
                <path d="M2 0h32l1.5 9H0.5z" fill="#ffd2b8" opacity="0.55" />
                <path d="M8 14v72M18 14v72M28 14v72" stroke="#7f3515" strokeOpacity="0.28" strokeWidth="1.4" />
              </g>
            ))}
            <ellipse cx="160" cy="152" rx="112" ry="12" fill={accent} opacity="0.12" />
            <g className="art-spark" fill="#ffd9c2">
              <circle cx="244" cy="56" r="2.2" />
              <circle cx="260" cy="44" r="1.4" />
              <circle cx="232" cy="36" r="1.1" />
            </g>
          </g>
        );

      case 'aluminium-ingot':
        return (
          <g className="art-ingots">
            {[
              { x: 44, y: 106, s: 1 },
              { x: 128, y: 106, s: 1 },
              { x: 212, y: 106, s: 1 },
              { x: 86, y: 70, s: 0.92 },
              { x: 170, y: 70, s: 0.92 },
            ].map((ingot, i) => (
              <g key={i} transform={`translate(${ingot.x} ${ingot.y}) scale(${ingot.s})`}>
                <path d="M0 26h64l-9 28H9z" fill={metal} />
                <path d="M0 26h64l-3 8H3z" fill="#ffffff" opacity="0.45" />
                <path d="M9 54h46" stroke="#2b3b54" strokeOpacity="0.4" strokeWidth="1.4" />
              </g>
            ))}
            <ellipse cx="160" cy="158" rx="120" ry="10" fill={accent} opacity="0.12" />
            <path d="M240 54l10-10M254 62l8-8" stroke="#bfe3ff" strokeOpacity="0.7" strokeWidth="1.6" className="art-spark" />
          </g>
        );

      case 'cement-opc':
        return (
          <g className="art-cement">
            <path d="M236 34h44l-8-18h-28z" fill="#3a475e" />
            <rect x="240" y="34" width="36" height="94" rx="5" fill="#26344b" stroke="#63728c" strokeOpacity="0.45" />
            <path d="M240 52h36M240 72h36M240 92h36" stroke="#63728c" strokeOpacity="0.28" />
            {[
              { x: 48, y: 108, r: -4 },
              { x: 102, y: 112, r: 2 },
              { x: 156, y: 106, r: -2 },
            ].map((bag, i) => (
              <g key={i} transform={`translate(${bag.x} ${bag.y}) rotate(${bag.r})`}>
                <rect width="80" height="36" rx="9" fill="#cdc1b1" />
                <rect width="80" height="36" rx="9" fill="none" stroke="#8a7d6d" strokeOpacity="0.55" />
                <path d="M40 0v36" stroke="#9b8d7a" strokeOpacity="0.5" />
                <text x="40" y="22" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="9" fontWeight="700" fill="#5d5246">
                  OPC 53
                </text>
              </g>
            ))}
            <g className="art-dust" fill="#e7ddcf" opacity="0.55">
              <circle cx="84" cy="78" r="1.6" />
              <circle cx="104" cy="62" r="1.1" />
              <circle cx="142" cy="82" r="1.3" />
            </g>
            <path d="M28 156h264" stroke={accent} strokeOpacity="0.18" />
          </g>
        );

      case 'natural-rubber':
        return (
          <g className="art-rubber">
            {[
              { x: 78, y: 100, r: 36 },
              { x: 158, y: 90, r: 44 },
              { x: 240, y: 104, r: 28 },
            ].map((roll, i) => (
              <g key={i}>
                <ellipse cx={roll.x} cy={roll.y + 10} rx={roll.r + 4} ry={8} fill="#000" opacity="0.24" />
                <circle cx={roll.x} cy={roll.y} r={roll.r} fill="#31413a" stroke="#7fae8c" strokeOpacity="0.55" strokeWidth="1.6" />
                <circle cx={roll.x} cy={roll.y} r={roll.r * 0.52} fill="#1e2a25" stroke="#7fae8c" strokeOpacity="0.4" />
                <path
                  d={`M${roll.x - roll.r * 0.8} ${roll.y} a${roll.r * 0.8} ${roll.r * 0.8} 0 1 1 ${roll.r * 1.6} 0 a${roll.r * 0.55} ${roll.r * 0.55} 0 1 1 ${-roll.r * 1.1} 0`}
                  fill="none"
                  stroke="#9be29b"
                  strokeOpacity="0.45"
                  strokeWidth="1.6"
                />
              </g>
            ))}
            <path d="M78 44c4 12 2 20-4 28" stroke="#9be29b" strokeOpacity="0.45" strokeWidth="1.6" fill="none" />
            <circle cx="72" cy="78" r="4" fill="#d9ffe9" className="art-drop" />
            <path d="M28 156h264" stroke={accent} strokeOpacity="0.18" />
          </g>
        );

      case 'cotton':
        return (
          <g className="art-cotton">
            <rect x="82" y="66" width="156" height="84" rx="18" fill="#e7ddc9" />
            <rect x="82" y="66" width="156" height="84" rx="18" fill="none" stroke="#b7a98c" strokeOpacity="0.6" />
            <path d="M120 66v84M160 66v84M200 66v84" stroke="#b7a98c" strokeOpacity="0.55" strokeWidth="2" />
            <path d="M96 84h128M96 110h128" stroke="#c9bda5" strokeOpacity="0.55" />
            <g fill="#fffaf0">
              {[
                { x: 56, y: 58, r: 15 },
                { x: 76, y: 46, r: 12 },
                { x: 42, y: 42, r: 10 },
                { x: 250, y: 56, r: 14 },
                { x: 270, y: 46, r: 10 },
                { x: 234, y: 38, r: 9 },
              ].map((fluff, i) => (
                <g key={i} className="art-fluff">
                  <circle cx={fluff.x} cy={fluff.y} r={fluff.r} opacity="0.92" />
                  <circle cx={fluff.x + fluff.r * 0.55} cy={fluff.y - fluff.r * 0.4} r={fluff.r * 0.66} opacity="0.8" />
                  <circle cx={fluff.x - fluff.r * 0.5} cy={fluff.y - fluff.r * 0.3} r={fluff.r * 0.56} opacity="0.75" />
                </g>
              ))}
            </g>
            <path d="M62 74c-8 14-8 26 2 38M258 70c8 14 8 24 0 36" stroke="#8d8a6c" strokeOpacity="0.55" strokeWidth="1.6" fill="none" />
          </g>
        );

      case 'iron-ore':
        return (
          <g className="art-ore">
            <path d="M24 150L66 102l34 22 34-46 40 38 30-26 54 60z" fill="#4d3a30" />
            <path d="M50 132l34-28 30 20 22-18 30 24 26-14 38 36z" fill="#6b5040" opacity="0.85" />
            <path d="M94 120l18-12 16 12-10 14H98z" fill="#8d6a51" opacity="0.8" />
            <path d="M168 100l16-10 16 14-12 14h-16z" fill="#8d6a51" opacity="0.75" />
            <path d="M230 116l14-8 14 12-10 12h-14z" fill="#8d6a51" opacity="0.7" />
            <path d="M40 70h84M124 70l28 32" stroke="#63728c" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
            <circle cx="38" cy="70" r="5" fill="none" stroke="#93a4c3" strokeOpacity="0.6" strokeWidth="2" />
            <circle cx="124" cy="70" r="5" fill="none" stroke="#93a4c3" strokeOpacity="0.6" strokeWidth="2" />
            <g className="art-dust" fill="#c98f6b" opacity="0.5">
              <circle cx="118" cy="56" r="1.6" />
              <circle cx="140" cy="44" r="1.1" />
              <circle cx="214" cy="48" r="1.4" />
            </g>
          </g>
        );

      case 'teak-timber':
        return (
          <g className="art-timber">
            {[0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(${46 + i * 7} ${58 + i * 22})`}>
                <rect width="226" height="24" rx="4" fill={i % 2 ? '#b9874e' : '#a97843'} />
                <rect width="226" height="24" rx="4" fill="none" stroke="#6d4a26" strokeOpacity="0.65" />
                <path d="M20 8h188M32 16h164" stroke="#7d552e" strokeOpacity="0.55" />
                <ellipse cx="12" cy="12" rx="5" ry="10" fill="none" stroke="#6d4a26" strokeOpacity="0.7" />
                <ellipse cx="12" cy="12" rx="2" ry="5" fill="none" stroke="#6d4a26" strokeOpacity="0.7" />
              </g>
            ))}
            <path d="M276 50l-18 92" stroke="#e0b070" strokeOpacity="0.4" strokeWidth="2" strokeDasharray="3 6" />
            <circle cx="262" cy="50" r="4" fill="none" stroke="#e0b070" strokeOpacity="0.6" />
          </g>
        );

      case 'basmati-rice':
        return (
          <g className="art-rice">
            <path d="M96 70h128l-11 82H107z" fill="#b4945c" />
            <path d="M96 70h128l-3 14H99z" fill="#c8a86f" />
            <path d="M104 70c0-12 10-18 22-18h68c12 0 22 6 22 18" fill="#c8a86f" />
            <rect x="118" y="94" width="84" height="40" rx="6" fill="#efe3ca" />
            <text x="160" y="112" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="13" fontWeight="700" fill="#6d5b3d">
              1121
            </text>
            <text x="160" y="125" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="7" letterSpacing="1.4" fill="#8b7752">
              BASMATI
            </text>
            <g fill="#f7eed8" stroke="#c9b78e" strokeWidth="0.8">
              {[
                { x: 78, y: 150, r: -24 },
                { x: 92, y: 158, r: 18 },
                { x: 108, y: 148, r: -12 },
                { x: 224, y: 150, r: 20 },
                { x: 240, y: 156, r: -16 },
                { x: 212, y: 160, r: 8 },
              ].map((grain, i) => (
                <ellipse key={i} cx={grain.x} cy={grain.y} rx="7" ry="3" transform={`rotate(${grain.r} ${grain.x} ${grain.y})`} />
              ))}
            </g>
            <g className="art-fluff" fill="#f7eed8" opacity="0.8">
              <circle cx="150" cy="52" r="1.5" />
              <circle cx="176" cy="44" r="1.1" />
              <circle cx="204" cy="56" r="1.3" />
            </g>
          </g>
        );

      case 'ship-plate':
        return (
          <g className="art-ship">
            <path d="M26 118h268l-28 34H58z" fill="#17243a" stroke="#8fb8ff" strokeOpacity="0.35" strokeWidth="1.5" />
            <path d="M92 118V74h42v44M168 118V60h44v58" fill="#111c2e" stroke="#8fb8ff" strokeOpacity="0.22" />
            <path d="M234 118V84h26v34" fill="#111c2e" stroke="#8fb8ff" strokeOpacity="0.22" />
            <g transform="rotate(-4 160 76)">
              <rect x="66" y="54" width="188" height="46" rx="5" fill={metal} />
              <rect x="66" y="54" width="188" height="7" rx="3" fill="#ffffff" opacity="0.4" />
              <path d="M82 68h156M82 82h132" stroke="#51627c" strokeOpacity="0.5" />
            </g>
            <g fill="#33425a">
              <circle cx="96" cy="108" r="7" />
              <circle cx="150" cy="108" r="7" />
              <circle cx="204" cy="108" r="7" />
            </g>
            <g className="art-spark" fill="#bfe3ff">
              <circle cx="250" cy="64" r="2.4" />
              <circle cx="262" cy="52" r="1.5" />
              <circle cx="238" cy="48" r="1.2" />
            </g>
            <path d="M30 156h260" stroke={accent} strokeOpacity="0.25" />
          </g>
        );

      case 'spring-steel':
        return (
          <g className="art-springs">
            {[
              { x: 66, w: 26, h: 58 },
              { x: 154, w: 30, h: 70 },
              { x: 244, w: 22, h: 50 },
            ].map((spring, i) => (
              <g key={i} transform={`translate(${spring.x} 136)`}>
                <rect x="-20" y="2" width="46" height="7" rx="3" fill="#33425a" />
                <path
                  className="art-spring"
                  d={`M0 0 C-${spring.w} 0 -${spring.w} -12 0 -12 C${spring.w} -12 ${spring.w} -24 0 -24 C-${spring.w} -24 -${spring.w} -36 0 -36 C${spring.w} -36 ${spring.w} -48 0 -48 C-${spring.w} -48 -${spring.w} -${spring.h - 12} 0 -${spring.h}`}
                  fill="none"
                  stroke={metal}
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <rect x="-20" y={`-${spring.h + 5}`} width="46" height="6" rx="3" fill="#33425a" />
              </g>
            ))}
            <path d="M30 154h260" stroke={accent} strokeOpacity="0.2" />
            <g className="art-spark" fill={accent}>
              <circle cx="112" cy="52" r="2" />
              <circle cx="208" cy="42" r="1.5" />
            </g>
          </g>
        );

      case 'ht-bolts':
        return (
          <g className="art-bolts">
            {[
              { x: 92, r: -12 },
              { x: 160, r: 0 },
              { x: 228, r: 12 },
            ].map((bolt, i) => (
              <g key={i} transform={`translate(${bolt.x} 40) rotate(${bolt.r})`} className="art-bolt">
                <path d="M-17 0h34l8 22H-25z" fill={metal} />
                <path d="M-10 8h20M-13 14h26" stroke="#3f4f68" strokeOpacity="0.55" />
                <rect x="-7" y="22" width="14" height="82" rx="3" fill={metal} />
                <path d="M-7 32h14M-7 42h14M-7 52h14M-7 62h14M-7 72h14M-7 82h14M-7 92h14" stroke="#465872" strokeOpacity="0.55" />
                <path d="M-16 58h32l5 16h-42z" fill="#33425a" stroke="#93a4c3" strokeOpacity="0.4" />
                <circle cx="0" cy="66" r="4" fill="none" stroke="#93a4c3" strokeOpacity="0.5" />
              </g>
            ))}
            <path d="M26 158h268" stroke={accent} strokeOpacity="0.22" />
            <g className="art-spark" fill={accent}>
              <circle cx="120" cy="24" r="2" />
              <circle cx="212" cy="20" r="1.4" />
            </g>
          </g>
        );

      case 'marine-propeller':
        return (
          <g className="art-propeller">
            <g className="art-prop">
              {[0, 90, 180, 270].map((angle) => (
                <path
                  key={angle}
                  d="M160 90 C178 56 208 52 212 74 C216 94 188 100 160 90 Z"
                  fill={tint}
                  stroke="#ffd8a6"
                  strokeOpacity="0.45"
                  transform={`rotate(${angle} 160 90)`}
                />
              ))}
              <circle cx="160" cy="90" r="17" fill={metal} />
              <circle cx="160" cy="90" r="8" fill="#1a263a" stroke="#93a4c3" strokeOpacity="0.6" />
            </g>
            <path d="M28 138c22-9 44-9 66 0s44 9 66 0 44-9 66 0 44 9 66 0" fill="none" stroke="#62c8ff" strokeOpacity="0.35" strokeWidth="2" className="art-wave" />
            <path d="M28 154c22-9 44-9 66 0s44 9 66 0 44-9 66 0 44 9 66 0" fill="none" stroke="#62c8ff" strokeOpacity="0.18" strokeWidth="1.5" />
            <path d="M28 56h60M232 52h58" stroke="#93a4c3" strokeOpacity="0.18" strokeDasharray="3 6" />
          </g>
        );

      case 'aerospace-alloy':
        return (
          <g className="art-aero">
            <ellipse
              cx="160"
              cy="92"
              rx="104"
              ry="30"
              fill="none"
              stroke={accent}
              strokeOpacity="0.32"
              strokeWidth="1.6"
              strokeDasharray="5 10"
              className="art-spin-slow"
            />
            <circle cx="160" cy="62" r="4" fill={accent} className="art-orbit" />
            <g>
              <rect x="90" y="76" width="140" height="44" rx="10" fill={metal} />
              <ellipse cx="90" cy="98" rx="11" ry="22" fill="#7b8ca7" />
              <ellipse cx="230" cy="98" rx="11" ry="22" fill="#4b5b73" />
              <ellipse cx="90" cy="98" rx="5" ry="12" fill="#26344a" />
              <path d="M120 84h92M120 98h112M120 112h92" stroke="#4f6079" strokeOpacity="0.55" />
            </g>
            <g className="art-spark" fill={accent}>
              <circle cx="246" cy="54" r="2.2" />
              <circle cx="262" cy="68" r="1.3" />
            </g>
          </g>
        );

      case 'steel-pipe':
        return (
          <g className="art-pipes">
            {[0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(0 ${46 + i * 24})`}>
                <rect x="40" y="0" width="240" height="21" rx="10.5" fill={metal} />
                <ellipse cx="52" cy="10.5" rx="11" ry="10.5" fill="#1a263a" stroke="#93a4c3" strokeOpacity="0.55" />
                <ellipse cx="52" cy="10.5" rx="5" ry="5" fill="#0b1424" />
                <path d="M72 5h194" stroke="#ffffff" strokeOpacity="0.22" />
              </g>
            ))}
            <path d="M30 152h264" stroke={accent} strokeOpacity="0.2" />
            <g className="art-spark" fill={accent}>
              <circle cx="286" cy="40" r="1.8" />
              <circle cx="274" cy="28" r="1.2" />
            </g>
          </g>
        );

      case 'tmt-steel':
      default:
        return (
          <g className="art-rods" transform="rotate(-14 160 90)">
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i} transform={`translate(38 ${46 + i * 20})`}>
                <rect width="246" height="13" rx="6.5" fill={metal} />
                <path d="M14 0l-8 13M34 0l-8 13M54 0l-8 13M74 0l-8 13M94 0l-8 13M114 0l-8 13M134 0l-8 13M154 0l-8 13M174 0l-8 13M194 0l-8 13M214 0l-8 13M234 0l-8 13" stroke="#5b6a83" strokeOpacity="0.6" strokeWidth="2" />
              </g>
            ))}
            <g className="art-spark" fill={accent}>
              <circle cx="252" cy="52" r="2.6" />
              <circle cx="268" cy="40" r="1.6" />
              <circle cx="280" cy="56" r="1.2" />
            </g>
            <path d="M28 156h264" stroke={accent} strokeOpacity="0.2" />
          </g>
        );
    }
  })();

  return (
    <svg
      className={`material-art ${className}`}
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${gid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0d192b" />
          <stop offset="1" stopColor="#060b15" />
        </linearGradient>
        <radialGradient id={`${gid}-glow`} cx="50%" cy="44%" r="56%">
          <stop stopColor={accent} stopOpacity="0.3" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${gid}-metal`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef3fc" />
          <stop offset="0.42" stopColor="#b3c0d4" />
          <stop offset="1" stopColor="#5b6a83" />
        </linearGradient>
        <linearGradient id={`${gid}-tint`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={accent} stopOpacity="0.98" />
          <stop offset="1" stopColor={accent} stopOpacity="0.35" />
        </linearGradient>
        <pattern id={`${gid}-grid`} width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="#93a4c3" strokeOpacity="0.07" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="320" height="180" fill={bg} />
      <rect width="320" height="180" fill={grid} />
      <circle cx="160" cy="92" r="116" fill={glow} />
      {art}
      <rect x="0.5" y="0.5" width="319" height="179" rx="14" fill="none" stroke="#94a3b8" strokeOpacity="0.14" />
    </svg>
  );
}
