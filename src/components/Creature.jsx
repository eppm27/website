// The specimen for each project: one blob body plus a prop that says what it is.
// Drawn in a 300 x 300 box; the body fills the middle 56%.

const INK = "#1E1240";
const line = { stroke: INK, strokeWidth: 5, fill: "none", strokeLinecap: "round" };
const dotEyes = (y = 128) => (
  <>
    <circle cx="122" cy={y} r="7" fill={INK} className="eye" />
    <circle cx="174" cy={y} r="7" fill={INK} className="eye" />
  </>
);
const smile = <path d="M138 152 q10 9 20 0" {...line} />;

const props = {
  adventure: (
    <>
      <path d="M118 78 L126 52 L139 68 L150 44 L161 68 L174 52 L182 78 Z" fill="#FF7BAC" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <g className="wig">
        <g transform="translate(222 112) rotate(18)">
          <rect width="12" height="74" fill="#E9F6FF" stroke={INK} strokeWidth="4" />
          <rect x="-14" y="70" width="40" height="11" fill="#9C86FF" stroke={INK} strokeWidth="4" />
          <rect x="2" y="81" width="8" height="22" fill="#8A5A2B" stroke={INK} strokeWidth="4" />
        </g>
      </g>
      <rect x="112" y="122" width="12" height="14" fill={INK} className="eye" />
      <rect x="172" y="122" width="12" height="14" fill={INK} className="eye" />
      <rect x="140" y="158" width="20" height="6" fill={INK} />
    </>
  ),
  cell: (
    <>
      <circle cx="180" cy="182" r="22" fill="#C2185B" opacity=".45" />
      <circle cx="186" cy="176" r="7" fill="#fff" opacity=".6" />
      <rect className="march" x="48" y="48" width="204" height="204" rx="8" fill="none" stroke={INK} strokeWidth="4" strokeDasharray="12 12" />
      <rect x="42" y="42" width="12" height="12" fill="#FFD23F" stroke={INK} strokeWidth="3" />
      <rect x="246" y="246" width="12" height="12" fill="#FFD23F" stroke={INK} strokeWidth="3" />
      <rect x="48" y="14" width="98" height="28" rx="6" fill="#FFD23F" stroke={INK} strokeWidth="3.5" />
      <text x="60" y="34" fontFamily="DM Sans, sans-serif" fontWeight="700" fontSize="16" fill={INK}>cell #12</text>
      {dotEyes()}
      {smile}
    </>
  ),
  spend: (
    <>
      <g className="wig">
        <path d="M150 70 v-22" {...line} />
        <path d="M150 52 q-22 -16 -30 4 q18 8 30 -4z" fill="#3FAE5A" stroke={INK} strokeWidth="4" />
        <path d="M150 46 q20 -18 32 0 q-16 10 -32 0z" fill="#3FAE5A" stroke={INK} strokeWidth="4" />
      </g>
      {dotEyes(130)}
      {smile}
      <g transform="translate(222 210)">
        <circle r="30" fill="#FFD23F" stroke={INK} strokeWidth="5" />
        <circle r="21" fill="none" stroke="#E0A800" strokeWidth="3" />
        <text x="-9" y="11" fontFamily="Bagel Fat One, sans-serif" fontSize="30" fill={INK}>$</text>
      </g>
    </>
  ),
  crypto: (
    <>
      <path d="M178 30 h88 a16 16 0 0 1 16 16 v28 a16 16 0 0 1 -16 16 h-58 l-18 18 v-18 h-12 a16 16 0 0 1 -16 -16 v-28 a16 16 0 0 1 16 -16z" fill="#FFF1E8" stroke={INK} strokeWidth="4.5" />
      <circle className="typing" cx="200" cy="60" r="7" fill={INK} />
      <circle className="typing" cx="222" cy="60" r="7" fill={INK} style={{ animationDelay: ".2s" }} />
      <circle className="typing" cx="244" cy="60" r="7" fill={INK} style={{ animationDelay: ".4s" }} />
      {dotEyes(132)}
      <ellipse cx="148" cy="158" rx="9" ry="7" fill={INK} />
      <g className="wig">
        <g transform="translate(46 200) rotate(-30)">
          <circle r="16" fill="#FFD23F" stroke={INK} strokeWidth="4.5" />
          <circle r="5" fill={INK} />
          <path d="M16 0 h40 v12 M44 0 v10" {...line} />
        </g>
      </g>
    </>
  ),
  analyzer: (
    <>
      <path d="M118 128 q6 -8 12 0 M168 128 q6 -8 12 0" {...line} />
      <ellipse cx="149" cy="156" rx="7" ry="9" fill={INK} />
      <rect x="44" y="60" width="66" height="26" rx="13" fill="#FF7BAC" stroke={INK} strokeWidth="3.5" />
      <text x="58" y="79" fontFamily="DM Sans, sans-serif" fontWeight="700" fontSize="15" fill={INK}>−1 :(</text>
      <g className="wig">
        <g transform="translate(214 200)">
          <circle r="28" fill="#E9F6FF" fillOpacity=".7" stroke={INK} strokeWidth="7" />
          <path d="M20 20 l26 26" stroke={INK} strokeWidth="11" strokeLinecap="round" />
        </g>
      </g>
    </>
  ),
  ats: (
    <>
      <circle cx="114" cy="128" r="7" fill={INK} className="eye" />
      <circle cx="164" cy="128" r="7" fill={INK} className="eye" />
      <path d="M128 150 q10 10 20 0" {...line} />
      <g className="wig">
        <g transform="translate(196 150) rotate(8)">
          <rect width="70" height="92" rx="6" fill="#fff" stroke={INK} strokeWidth="4.5" />
          <path d="M12 22 l6 6 l10 -12 M12 46 l6 6 l10 -12 M12 70 l6 6 l10 -12" stroke="#4B2BD8" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M36 24 h22 M36 48 h22 M36 72 h16" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        </g>
      </g>
      <g transform="translate(70 70)">
        <circle r="26" fill="#FFD23F" stroke={INK} strokeWidth="4.5" />
        <text x="-15" y="9" fontFamily="Bagel Fat One, sans-serif" fontSize="24" fill={INK}>92</text>
      </g>
    </>
  ),
  capybara: (
    <>
      <circle cx="106" cy="86" r="12" fill="#A8703F" stroke={INK} strokeWidth="5" />
      <circle cx="194" cy="86" r="12" fill="#A8703F" stroke={INK} strokeWidth="5" />
      <path d="M112 124 q10 -9 20 0 M168 124 q10 -9 20 0" {...line} />
      <circle cx="102" cy="144" r="9" fill="#FF7BAC" opacity=".55" />
      <circle cx="198" cy="144" r="9" fill="#FF7BAC" opacity=".55" />
      <ellipse cx="150" cy="162" rx="40" ry="26" fill="#E8B882" />
      <path d="M134 148 q16 -8 32 0 q2 14 -16 16 q-18 -2 -16 -16z" fill="#4A2C1A" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M150 164 v6 M150 170 q-8 7 -14 1 M150 170 q8 7 14 1" {...line} strokeWidth="4" />
      <g className="wig">
        <circle cx="150" cy="58" r="20" fill="#FF9F1C" stroke={INK} strokeWidth="5" />
        <path d="M150 38 q12 -14 24 -6 q-10 12 -24 6z" fill="#3FAE5A" stroke={INK} strokeWidth="4" />
      </g>
      <path
        className="typing"
        d="M236 92 c-14 -10 -26 -2 -22 10 c3 9 22 20 22 20 s19 -11 22 -20 c4 -12 -8 -20 -22 -10z"
        fill="#FF7BAC"
        stroke={INK}
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
    </>
  ),
};

const Creature = ({ project }) => (
  <div className="creature">
    <div className="blob creature-body" style={{ background: project.color, "--glow": project.color }} />
    <svg viewBox="0 0 300 300" aria-hidden="true">
      {props[project.id]}
    </svg>
  </div>
);

export default Creature;
