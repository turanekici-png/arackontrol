import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, Rect, Stop, Text as SvgText } from 'react-native-svg';

const paths = {
  car: 'M5 17H3V11L5 5H19L21 11V17H19M5 17H19M5 17V20M19 17V20M3 11H21M6 14H8M16 14H18',
  lock: 'M6 10H18V21H6ZM8 10V6A4 4 0 0 1 16 6V10M12 14V17',
  unlock: 'M6 10H18V21H6ZM8 10V6A4 4 0 0 1 15.5 4M12 14V17',
  power: 'M12 2V12M6 5A9 9 0 1 0 18 5',
  pin: 'M19 10C19 15 12 22 12 22S5 15 5 10A7 7 0 0 1 19 10ZM14.5 10A2.5 2.5 0 1 1 9.5 10A2.5 2.5 0 1 1 14.5 10',
  bluetooth: 'M7 7L17 17L12 22V2L17 7L7 17',
  clock: 'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M12 7V12L15 14',
  device: 'M5 3H19V21H5ZM9 7H15M10 17H14M2 8H5M19 8H22M2 15H5M19 15H22',
  signal: 'M4 20V16M9 20V12M14 20V8M19 20V3',
  battery: 'M3 6H19V18H3ZM19 10H22V14H19M7 9V15M11 9V15M15 9V15',
  fuel: 'M4 21V3H13V21M2 21H15M4 10H13M16 5L20 9V18A2 2 0 0 1 16 18V12H13M18 7V10H21',
  check: 'M5 12L10 17L20 6',
  shield: 'M12 2L21 6V12C21 18 12 22 12 22S3 18 3 12V6ZM8 12L11 15L16 9',
  chevron: 'M9 5L16 12L9 19',
  close: 'M6 6L18 18M18 6L6 18',
  refresh: 'M20 8A9 9 0 1 0 21 15M20 3V9H14',
  settings: 'M12 8A4 4 0 1 0 12 16A4 4 0 1 0 12 8M12 2V5M12 19V22M2 12H5M19 12H22M5 5L7 7M17 17L19 19M5 19L7 17M17 7L19 5',
  plus: 'M12 5V19M5 12H19',
  minus: 'M5 12H19',
  alert: 'M12 3L22 21H2ZM12 9V14M12 17V18',
  navigation: 'M21 3L14 21L11 13L3 10Z',
  radio: 'M8 8A6 6 0 0 0 8 16M16 8A6 6 0 0 1 16 16M5 5A10 10 0 0 0 5 19M19 5A10 10 0 0 1 19 19M13 12A1 1 0 1 1 11 12A1 1 0 1 1 13 12',
  book: 'M4 3H19V21H4ZM8 7H15M8 11H15M8 15H12',
  eye: 'M2 12S6 5 12 5S22 12 22 12S18 19 12 19S2 12 2 12M15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12',
  temperature: 'M9 14V5A3 3 0 0 1 15 5V14A5 5 0 1 1 9 14M12 8V17',
};
export type IconName = keyof typeof paths;
export function Icon({ name, size = 22, color = '#62708a' }: { name: IconName; size?: number; color?: string }) {
  return <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden><Path d={paths[name]} /></Svg>;
}

/** Özgün, temsili sedan çizimi; fotoğraf veya Renault marka görseli değildir. */
export function CarArt({ running = false }: { running?: boolean }) {
  return <Svg width="100%" height={168} viewBox="0 0 520 260" aria-label="Temsili gümüş renkli sedan araç çizimi">
    <Defs>
      <LinearGradient id="body" x1="0" y1="0" x2="0.2" y2="1"><Stop offset="0" stopColor="#fff"/><Stop offset="0.38" stopColor="#cdd5df"/><Stop offset="0.7" stopColor="#8c99ab"/><Stop offset="1" stopColor="#c5cdd7"/></LinearGradient>
      <LinearGradient id="hood" x1="0" y1="0" x2="1" y2="1"><Stop stopColor="#e9edf3"/><Stop offset="1" stopColor="#9aa8b9"/></LinearGradient>
      <LinearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><Stop stopColor="#405471"/><Stop offset="0.5" stopColor="#14243b"/><Stop offset="1" stopColor="#071523"/></LinearGradient>
      <LinearGradient id="rim"><Stop stopColor="#6f7c8d"/><Stop offset="0.5" stopColor="#e7edf5"/><Stop offset="1" stopColor="#5d6b7c"/></LinearGradient>
    </Defs>
    <Ellipse cx="265" cy="217" rx="205" ry="18" fill="#020817" opacity=".4"/>
    <Ellipse cx="260" cy="222" rx="160" ry="6" fill={running ? '#bdef79' : '#658fff'} opacity=".18"/>
    <G transform="translate(8,-3)">
      <Path d="M57 157L70 121Q75 110 110 104L154 64Q164 56 193 54L294 60Q319 65 346 109L426 129Q465 138 479 159L480 185Q479 197 457 199L93 200Q53 198 50 182Z" fill="url(#body)" stroke="#aebbc9" strokeWidth="1"/>
      <Path d="M145 107L160 74Q167 66 195 64L263 69L294 110Z" fill="url(#glass)" stroke="#d8e1e9" strokeWidth="3"/>
      <Path d="M272 70L294 72Q315 78 334 111L303 112Z" fill="url(#glass)" stroke="#e4e9ee" strokeWidth="3"/>
      <Path d="M80 115L140 111L154 74L116 107Z" fill="url(#glass)"/>
      <Path d="M151 110L297 115L282 174L119 174Z" fill="#c9d1dc" opacity=".35"/>
      <Path d="M303 115L345 113L432 134L458 151L316 150Z" fill="url(#hood)"/>
      <Path d="M79 134L309 135M166 115L160 184M290 117L280 181" fill="none" stroke="#7f8e9f" strokeWidth="1.3" opacity=".7"/>
      <Path d="M177 135H193M274 138H286" stroke="#677789" strokeWidth="3" strokeLinecap="round"/>
      <Path d="M302 108L323 109Q335 111 332 120L309 120Z" fill="#6e7d8e" stroke="#d9e1eb" strokeWidth="2"/>
      <Path d="M54 156L84 149L84 162L53 171Z" fill="#e78475"/>
      <Path d="M340 157L399 159L390 174L339 170Z" fill="#effaff" stroke="#72869e" strokeWidth="2"/>
      <Path d="M345 161L390 162" stroke={running ? '#c8f69a' : '#b9ddff'} strokeWidth="3"/>
      <Path d="M408 160L474 163L477 178L402 175Z" fill="#142238" stroke="#8795a7" strokeWidth="2"/>
      <Path d="M414 165H468M412 170H471" stroke="#77899f" strokeWidth="1.3"/>
      <Path d="M424 181H460V192H422Z" fill="#dce4ed"/>
      <Path d="M330 188L472 188L463 199L328 202Z" fill="#202d40"/>
      <Path d="M61 185L99 190M146 193L283 193" stroke="#526377" strokeWidth="5"/>
      <G transform="translate(116 188)"><Ellipse rx="28" ry="37" fill="#0a1220"/><Ellipse rx="20" ry="28" fill="url(#rim)"/><Ellipse rx="14" ry="22" fill="#243247"/><Path d="M0-21V21M-13-7L13 7M-13 7L13-7" stroke="#c1cedd" strokeWidth="4"/><Ellipse rx="5" ry="7" fill="#8e9eb1"/></G>
      <G transform="translate(316 191)"><Ellipse rx="31" ry="39" fill="#091322"/><Ellipse rx="23" ry="30" fill="url(#rim)"/><Ellipse rx="17" ry="23" fill="#25344a"/><Path d="M0-23V23M-15-8L15 8M-15 8L15-8" stroke="#d6e0eb" strokeWidth="4"/><Ellipse rx="6" ry="7" fill="#8c9db2"/></G>
      <Path d="M72 121L143 111M158 60L287 65M317 126L421 145" stroke="#fff" strokeWidth="2" opacity=".7"/>
    </G>
  </Svg>;
}

export function MapArt({ zoom = 1, height = 260 }: { zoom?: number; height?: number }) {
  const width = 440 / zoom, h = 340 / zoom;
  return <Svg width="100%" height={height} viewBox={`${220 - width / 2} ${170 - h / 2} ${width} ${h}`} preserveAspectRatio="xMidYMid slice" aria-label="Sivas merkez için temsili demo harita çizimi">
    <Rect x="-200" y="-200" width="900" height="800" fill="#e9eef2"/>
    <G fill="#dbe3e9" stroke="#d3dde5" strokeWidth="1"><Rect x="14" y="18" width="86" height="52" rx="9"/><Rect x="121" y="14" width="76" height="60" rx="8"/><Rect x="290" y="15" width="130" height="48" rx="8"/><Rect x="9" y="111" width="95" height="67" rx="7"/><Rect x="316" y="104" width="100" height="67" rx="9"/><Rect x="25" y="218" width="91" height="93" rx="9"/><Rect x="142" y="237" width="59" height="73" rx="6"/><Rect x="289" y="223" width="130" height="88" rx="10"/></G>
    <Path d="M-30 80L125 95L262 85L477 96M-20 202L152 191L290 202L480 185M222-20L232 69L215 129L235 220L238 390M-20 340L151 232L304 78L470-15" stroke="#fff" strokeWidth="19" fill="none"/>
    <Path d="M-30 80L125 95L262 85L477 96M222-20L232 69L215 129L235 220L238 390" stroke="#cbd6df" strokeWidth="2" fill="none"/>
    <Rect x="141" y="120" width="56" height="46" rx="10" fill="#c9dbc8"/><Rect x="253" y="124" width="42" height="50" rx="8" fill="#c9dbc8"/>
    <SvgText x="52" y="90" fill="#8b99a6" fontSize="10" rotation="5">İstasyon Caddesi</SvgText>
    <SvgText x="269" y="262" fill="#8b99a6" fontSize="10">SİVAS MERKEZ</SvgText>
    <Circle cx="220" cy="171" r="57" fill="#507eff" opacity=".08"/><Circle cx="220" cy="171" r="34" fill="#507eff" opacity=".12"/>
    <Path d="M220 126C198 126 189 151 201 168L220 192L239 168C251 151 242 126 220 126Z" fill="#3d70f5" stroke="#fff" strokeWidth="4"/><Circle cx="220" cy="150" r="8" fill="#fff"/>
  </Svg>;
}
