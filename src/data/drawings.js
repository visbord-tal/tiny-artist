export const categories = [
  {
    id: 'animals',
    label: '🐾 Animals',
    items: [
      {
        id: 'cat',
        name: 'Cat',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <polygon points="28,42 18,18 40,34" fill="#f5a623" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="72,42 82,18 60,34" fill="#f5a623" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="50" cy="58" r="28" fill="#f5a623" stroke="#333" stroke-width="2"/>
          <ellipse cx="40" cy="54" rx="5" ry="6" fill="#333"/>
          <ellipse cx="60" cy="54" rx="5" ry="6" fill="#333"/>
          <ellipse cx="41" cy="53" rx="2" ry="3" fill="#fff"/>
          <ellipse cx="61" cy="53" rx="2" ry="3" fill="#fff"/>
          <ellipse cx="50" cy="63" rx="4" ry="3" fill="#ff9eb5"/>
          <path d="M46,66 Q50,71 54,66" fill="none" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>
          <line x1="18" y1="63" x2="44" y2="65" stroke="#333" stroke-width="1.2" stroke-linecap="round"/>
          <line x1="18" y1="68" x2="44" y2="67" stroke="#333" stroke-width="1.2" stroke-linecap="round"/>
          <line x1="56" y1="65" x2="82" y2="63" stroke="#333" stroke-width="1.2" stroke-linecap="round"/>
          <line x1="56" y1="67" x2="82" y2="68" stroke="#333" stroke-width="1.2" stroke-linecap="round"/>
        </svg>`,
      },
      {
        id: 'dog',
        name: 'Dog',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="28" cy="38" rx="10" ry="14" fill="#c68642" stroke="#333" stroke-width="2" transform="rotate(-15,28,38)"/>
          <ellipse cx="72" cy="38" rx="10" ry="14" fill="#c68642" stroke="#333" stroke-width="2" transform="rotate(15,72,38)"/>
          <circle cx="50" cy="55" r="28" fill="#c68642" stroke="#333" stroke-width="2"/>
          <ellipse cx="50" cy="68" rx="14" ry="10" fill="#e8a87c" stroke="#333" stroke-width="1.5"/>
          <ellipse cx="40" cy="52" rx="5" ry="5" fill="#333"/>
          <ellipse cx="60" cy="52" rx="5" ry="5" fill="#333"/>
          <ellipse cx="41" cy="51" rx="2" ry="2" fill="#fff"/>
          <ellipse cx="61" cy="51" rx="2" ry="2" fill="#fff"/>
          <ellipse cx="50" cy="63" rx="5" ry="4" fill="#333"/>
          <path d="M42,70 Q50,76 58,70" fill="none" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`,
      },
      {
        id: 'fish',
        name: 'Fish',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="48" cy="50" rx="28" ry="18" fill="#3498db" stroke="#333" stroke-width="2"/>
          <polygon points="76,50 92,36 92,64" fill="#3498db" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="32" cy="46" r="5" fill="#fff" stroke="#333" stroke-width="1.5"/>
          <circle cx="31" cy="45" r="2.5" fill="#333"/>
          <path d="M50,38 Q58,50 50,62" fill="none" stroke="#2980b9" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M58,40 Q66,50 58,60" fill="none" stroke="#2980b9" stroke-width="1.5" stroke-linecap="round"/>
          <line x1="28" y1="40" x2="35" y2="43" stroke="#333" stroke-width="1" stroke-linecap="round"/>
        </svg>`,
      },
      {
        id: 'bird',
        name: 'Bird',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="40" r="22" fill="#e74c3c" stroke="#333" stroke-width="2"/>
          <ellipse cx="50" cy="70" rx="18" ry="14" fill="#e74c3c" stroke="#333" stroke-width="2"/>
          <polygon points="62,42 78,36 72,50" fill="#f39c12" stroke="#333" stroke-width="1.5" stroke-linejoin="round"/>
          <circle cx="44" cy="35" r="5" fill="#fff" stroke="#333" stroke-width="1.5"/>
          <circle cx="43" cy="34" r="2.5" fill="#333"/>
          <path d="M32,66 Q22,58 20,70" fill="none" stroke="#333" stroke-width="2" stroke-linecap="round"/>
          <path d="M68,66 Q78,58 80,70" fill="none" stroke="#333" stroke-width="2" stroke-linecap="round"/>
          <line x1="44" y1="84" x2="42" y2="95" stroke="#f39c12" stroke-width="2" stroke-linecap="round"/>
          <line x1="56" y1="84" x2="58" y2="95" stroke="#f39c12" stroke-width="2" stroke-linecap="round"/>
        </svg>`,
      },
      {
        id: 'lion',
        name: 'Lion',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="56" r="36" fill="#d35400" stroke="#a04000" stroke-width="2"/>
          <circle cx="50" cy="56" r="30" fill="none" stroke="#e67e22" stroke-width="5" opacity="0.5"/>
          <circle cx="50" cy="56" r="23" fill="none" stroke="#e67e22" stroke-width="4" opacity="0.3"/>
          <circle cx="34" cy="34" r="8" fill="#f5a623" stroke="#d35400" stroke-width="1.5"/>
          <circle cx="66" cy="34" r="8" fill="#f5a623" stroke="#d35400" stroke-width="1.5"/>
          <circle cx="34" cy="34" r="4" fill="#ff9eb5"/>
          <circle cx="66" cy="34" r="4" fill="#ff9eb5"/>
          <circle cx="50" cy="54" r="22" fill="#f5a623" stroke="#d35400" stroke-width="1.5"/>
          <ellipse cx="40" cy="50" rx="6" ry="6" fill="#fff" stroke="#333" stroke-width="1.5"/>
          <ellipse cx="60" cy="50" rx="6" ry="6" fill="#fff" stroke="#333" stroke-width="1.5"/>
          <circle cx="40" cy="50" r="4" fill="#8b6914"/>
          <circle cx="60" cy="50" r="4" fill="#8b6914"/>
          <circle cx="40" cy="50" r="2" fill="#222"/>
          <circle cx="60" cy="50" r="2" fill="#222"/>
          <circle cx="38" cy="48" r="1" fill="#fff"/>
          <circle cx="58" cy="48" r="1" fill="#fff"/>
          <ellipse cx="50" cy="62" rx="12" ry="7" fill="#e8a87c" stroke="#d35400" stroke-width="1"/>
          <polygon points="50,58 46,64 54,64" fill="#e74c3c" stroke="#c0392b" stroke-width="1" stroke-linejoin="round"/>
          <path d="M46,65 Q50,70 54,65" fill="none" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>
          <line x1="18" y1="61" x2="42" y2="63" stroke="#333" stroke-width="1" stroke-linecap="round"/>
          <line x1="18" y1="65" x2="42" y2="65" stroke="#333" stroke-width="1" stroke-linecap="round"/>
          <line x1="58" y1="63" x2="82" y2="61" stroke="#333" stroke-width="1" stroke-linecap="round"/>
          <line x1="58" y1="65" x2="82" y2="65" stroke="#333" stroke-width="1" stroke-linecap="round"/>
        </svg>`,
      },
      {
        id: 'owl',
        name: 'Owl',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="50" cy="68" rx="24" ry="26" fill="#8b6914" stroke="#5d4037" stroke-width="2"/>
          <circle cx="50" cy="40" r="20" fill="#8b6914" stroke="#5d4037" stroke-width="2"/>
          <polygon points="36,24 30,10 44,22" fill="#8b6914" stroke="#5d4037" stroke-width="1.5" stroke-linejoin="round"/>
          <polygon points="64,24 70,10 56,22" fill="#8b6914" stroke="#5d4037" stroke-width="1.5" stroke-linejoin="round"/>
          <polygon points="36,22 32,14 42,22" fill="#c8a000"/>
          <polygon points="64,22 68,14 58,22" fill="#c8a000"/>
          <circle cx="40" cy="40" r="9" fill="#fff" stroke="#5d4037" stroke-width="2"/>
          <circle cx="60" cy="40" r="9" fill="#fff" stroke="#5d4037" stroke-width="2"/>
          <circle cx="40" cy="40" r="6" fill="#f39c12"/>
          <circle cx="60" cy="40" r="6" fill="#f39c12"/>
          <circle cx="40" cy="40" r="3" fill="#222"/>
          <circle cx="60" cy="40" r="3" fill="#222"/>
          <circle cx="38" cy="38" r="1" fill="#fff"/>
          <circle cx="58" cy="38" r="1" fill="#fff"/>
          <polygon points="50,46 45,52 55,52" fill="#e67e22" stroke="#c0392b" stroke-width="1.5" stroke-linejoin="round"/>
          <ellipse cx="50" cy="72" rx="14" ry="17" fill="#c8a000" stroke="#8b6914" stroke-width="1"/>
          <path d="M40,67 Q50,62 60,67" fill="none" stroke="#5d4037" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M38,73 Q50,68 62,73" fill="none" stroke="#5d4037" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M28,56 Q24,72 28,84" fill="none" stroke="#5d4037" stroke-width="2" stroke-linecap="round"/>
          <path d="M72,56 Q76,72 72,84" fill="none" stroke="#5d4037" stroke-width="2" stroke-linecap="round"/>
          <line x1="42" y1="94" x2="38" y2="99" stroke="#e67e22" stroke-width="2" stroke-linecap="round"/>
          <line x1="42" y1="94" x2="42" y2="100" stroke="#e67e22" stroke-width="2" stroke-linecap="round"/>
          <line x1="42" y1="94" x2="46" y2="99" stroke="#e67e22" stroke-width="2" stroke-linecap="round"/>
          <line x1="58" y1="94" x2="54" y2="99" stroke="#e67e22" stroke-width="2" stroke-linecap="round"/>
          <line x1="58" y1="94" x2="58" y2="100" stroke="#e67e22" stroke-width="2" stroke-linecap="round"/>
          <line x1="58" y1="94" x2="62" y2="99" stroke="#e67e22" stroke-width="2" stroke-linecap="round"/>
        </svg>`,
      },
      {
        id: 'butterfly',
        name: 'Butterfly',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="30" cy="38" rx="23" ry="18" fill="#9b59b6" stroke="#6c3483" stroke-width="2" transform="rotate(-15,30,38)"/>
          <ellipse cx="70" cy="38" rx="23" ry="18" fill="#9b59b6" stroke="#6c3483" stroke-width="2" transform="rotate(15,70,38)"/>
          <ellipse cx="28" cy="66" rx="17" ry="13" fill="#e74c3c" stroke="#c0392b" stroke-width="2" transform="rotate(15,28,66)"/>
          <ellipse cx="72" cy="66" rx="17" ry="13" fill="#e74c3c" stroke="#c0392b" stroke-width="2" transform="rotate(-15,72,66)"/>
          <circle cx="28" cy="35" r="6" fill="#f1c40f" stroke="#e67e22" stroke-width="1" opacity="0.85"/>
          <circle cx="72" cy="35" r="6" fill="#f1c40f" stroke="#e67e22" stroke-width="1" opacity="0.85"/>
          <circle cx="20" cy="44" r="4" fill="#f39c12" opacity="0.7"/>
          <circle cx="80" cy="44" r="4" fill="#f39c12" opacity="0.7"/>
          <circle cx="30" cy="64" r="4" fill="#f39c12" stroke="#e67e22" stroke-width="1" opacity="0.8"/>
          <circle cx="70" cy="64" r="4" fill="#f39c12" stroke="#e67e22" stroke-width="1" opacity="0.8"/>
          <ellipse cx="50" cy="52" rx="4" ry="22" fill="#333" stroke="#555" stroke-width="1"/>
          <circle cx="50" cy="28" r="5" fill="#333" stroke="#555" stroke-width="1"/>
          <circle cx="47" cy="26" r="1.5" fill="#fff"/>
          <circle cx="53" cy="26" r="1.5" fill="#fff"/>
          <path d="M48,24 Q40,14 36,8" fill="none" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M52,24 Q60,14 64,8" fill="none" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>
          <circle cx="36" cy="8" r="2.5" fill="#333"/>
          <circle cx="64" cy="8" r="2.5" fill="#333"/>
        </svg>`,
      },
      {
        id: 'turtle',
        name: 'Turtle',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="26" cy="52" rx="10" ry="7" fill="#2ecc71" stroke="#27ae60" stroke-width="1.5" transform="rotate(-25,26,52)"/>
          <ellipse cx="74" cy="52" rx="10" ry="7" fill="#2ecc71" stroke="#27ae60" stroke-width="1.5" transform="rotate(25,74,52)"/>
          <ellipse cx="28" cy="72" rx="10" ry="7" fill="#2ecc71" stroke="#27ae60" stroke-width="1.5" transform="rotate(25,28,72)"/>
          <ellipse cx="72" cy="72" rx="10" ry="7" fill="#2ecc71" stroke="#27ae60" stroke-width="1.5" transform="rotate(-25,72,72)"/>
          <ellipse cx="50" cy="62" rx="28" ry="22" fill="#27ae60" stroke="#1e8449" stroke-width="2"/>
          <ellipse cx="50" cy="58" rx="26" ry="20" fill="#1e8449" stroke="#145a32" stroke-width="2"/>
          <ellipse cx="50" cy="54" rx="10" ry="8" fill="#145a32" stroke="#0e3d21" stroke-width="1"/>
          <path d="M34,48 Q42,42 50,44" fill="none" stroke="#145a32" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M66,48 Q58,42 50,44" fill="none" stroke="#145a32" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M34,62 Q38,70 50,70" fill="none" stroke="#145a32" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M66,62 Q62,70 50,70" fill="none" stroke="#145a32" stroke-width="1.5" stroke-linecap="round"/>
          <ellipse cx="50" cy="37" rx="10" ry="9" fill="#2ecc71" stroke="#27ae60" stroke-width="2"/>
          <circle cx="45" cy="34" r="2.5" fill="#222"/>
          <circle cx="55" cy="34" r="2.5" fill="#222"/>
          <circle cx="45.5" cy="33.5" r="1" fill="#fff"/>
          <circle cx="55.5" cy="33.5" r="1" fill="#fff"/>
          <path d="M45,40 Q50,44 55,40" fill="none" stroke="#1e8449" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M50,80 Q55,90 52,95" fill="none" stroke="#27ae60" stroke-width="3" stroke-linecap="round"/>
        </svg>`,
      },
    ],
  },
  {
    id: 'space',
    label: '🚀 Space',
    items: [
      {
        id: 'rocket',
        name: 'Rocket',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="50" cy="30" rx="14" ry="20" fill="#e74c3c" stroke="#333" stroke-width="2"/>
          <rect x="36" y="46" width="28" height="30" fill="#e74c3c" stroke="#333" stroke-width="2"/>
          <polygon points="36,76 22,90 36,76" fill="#e67e22" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="64,76 78,90 64,76" fill="#e67e22" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="50" cy="55" r="8" fill="#3498db" stroke="#333" stroke-width="2"/>
          <ellipse cx="50" cy="80" rx="10" ry="5" fill="#f39c12" stroke="#e67e22" stroke-width="1.5"/>
        </svg>`,
      },
      {
        id: 'planet',
        name: 'Planet',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="50" cy="50" rx="58" ry="14" fill="none" stroke="#e67e22" stroke-width="3" transform="rotate(-20,50,50)"/>
          <circle cx="50" cy="50" r="26" fill="#9b59b6" stroke="#333" stroke-width="2"/>
          <ellipse cx="42" cy="42" rx="8" ry="5" fill="#8e44ad" opacity="0.6"/>
          <ellipse cx="56" cy="56" rx="6" ry="4" fill="#8e44ad" opacity="0.6"/>
          <circle cx="62" cy="30" r="5" fill="#f1c40f"/>
          <circle cx="72" cy="22" r="3" fill="#fff"/>
          <circle cx="25" cy="20" r="2" fill="#fff"/>
        </svg>`,
      },
      {
        id: 'star',
        name: 'Star',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <polygon points="50,10 61,37 90,37 67,56 76,84 50,65 24,84 33,56 10,37 39,37" fill="#f1c40f" stroke="#e67e22" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="30" cy="25" r="3" fill="#fff" opacity="0.8"/>
          <circle cx="75" cy="18" r="2" fill="#fff" opacity="0.8"/>
          <circle cx="82" cy="70" r="2.5" fill="#fff" opacity="0.8"/>
          <circle cx="15" cy="65" r="2" fill="#fff" opacity="0.8"/>
        </svg>`,
      },
      {
        id: 'ufo',
        name: 'UFO',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="50" cy="55" rx="38" ry="14" fill="#95a5a6" stroke="#333" stroke-width="2"/>
          <ellipse cx="50" cy="48" rx="22" ry="16" fill="#3498db" stroke="#333" stroke-width="2"/>
          <ellipse cx="50" cy="44" rx="12" ry="10" fill="#85c1e9" stroke="#333" stroke-width="1.5"/>
          <circle cx="30" cy="58" r="4" fill="#f1c40f" opacity="0.9"/>
          <circle cx="44" cy="62" r="4" fill="#2ecc71" opacity="0.9"/>
          <circle cx="58" cy="62" r="4" fill="#e74c3c" opacity="0.9"/>
          <circle cx="72" cy="58" r="4" fill="#f1c40f" opacity="0.9"/>
          <line x1="38" y1="69" x2="34" y2="80" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>
          <line x1="50" y1="69" x2="50" y2="82" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>
          <line x1="62" y1="69" x2="66" y2="80" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`,
      },
    ],
  },
  {
    id: 'nature',
    label: '🌿 Nature',
    items: [
      {
        id: 'sunflower',
        name: 'Sunflower',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <line x1="50" y1="70" x2="50" y2="97" stroke="#27ae60" stroke-width="3" stroke-linecap="round"/>
          <path d="M50,82 Q36,78 33,70 Q42,73 50,82" fill="#2ecc71" stroke="#27ae60" stroke-width="1"/>
          <path d="M50,88 Q64,85 66,78 Q57,80 50,88" fill="#2ecc71" stroke="#27ae60" stroke-width="1"/>
          <ellipse cx="50" cy="29" rx="5" ry="11" fill="#f1c40f" stroke="#e67e22" stroke-width="1.5"/>
          <ellipse cx="50" cy="29" rx="5" ry="11" fill="#f1c40f" stroke="#e67e22" stroke-width="1.5" transform="rotate(45,50,50)"/>
          <ellipse cx="50" cy="29" rx="5" ry="11" fill="#f1c40f" stroke="#e67e22" stroke-width="1.5" transform="rotate(90,50,50)"/>
          <ellipse cx="50" cy="29" rx="5" ry="11" fill="#f1c40f" stroke="#e67e22" stroke-width="1.5" transform="rotate(135,50,50)"/>
          <ellipse cx="50" cy="29" rx="5" ry="11" fill="#f1c40f" stroke="#e67e22" stroke-width="1.5" transform="rotate(180,50,50)"/>
          <ellipse cx="50" cy="29" rx="5" ry="11" fill="#f1c40f" stroke="#e67e22" stroke-width="1.5" transform="rotate(225,50,50)"/>
          <ellipse cx="50" cy="29" rx="5" ry="11" fill="#f1c40f" stroke="#e67e22" stroke-width="1.5" transform="rotate(270,50,50)"/>
          <ellipse cx="50" cy="29" rx="5" ry="11" fill="#f1c40f" stroke="#e67e22" stroke-width="1.5" transform="rotate(315,50,50)"/>
          <circle cx="50" cy="50" r="15" fill="#5d4037" stroke="#4e342e" stroke-width="2"/>
          <circle cx="50" cy="43" r="2.5" fill="#3e2723"/>
          <circle cx="56" cy="46" r="2.5" fill="#3e2723"/>
          <circle cx="57" cy="53" r="2.5" fill="#3e2723"/>
          <circle cx="50" cy="57" r="2.5" fill="#3e2723"/>
          <circle cx="43" cy="53" r="2.5" fill="#3e2723"/>
          <circle cx="43" cy="46" r="2.5" fill="#3e2723"/>
        </svg>`,
      },
      {
        id: 'tree',
        name: 'Pine Tree',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <rect x="43" y="74" width="14" height="24" fill="#795548" stroke="#5d4037" stroke-width="1.5" rx="2"/>
          <line x1="47" y1="78" x2="47" y2="94" stroke="#5d4037" stroke-width="1" stroke-linecap="round"/>
          <polygon points="50,60 16,84 84,84" fill="#2ecc71" stroke="#27ae60" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="50,40 20,66 80,66" fill="#27ae60" stroke="#1e8449" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="50,18 26,50 74,50" fill="#1e8449" stroke="#145a32" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="50,18 40,36 60,36" fill="#ecf0f1" stroke="#bdc3c7" stroke-width="1" stroke-linejoin="round"/>
          <circle cx="34" cy="78" r="3" fill="#e74c3c" opacity="0.9"/>
          <circle cx="54" cy="74" r="3" fill="#f1c40f" opacity="0.9"/>
          <circle cx="68" cy="78" r="3" fill="#e74c3c" opacity="0.9"/>
          <circle cx="42" cy="62" r="2.5" fill="#f1c40f" opacity="0.9"/>
          <circle cx="62" cy="60" r="2.5" fill="#e74c3c" opacity="0.9"/>
        </svg>`,
      },
      {
        id: 'rainbow',
        name: 'Rainbow',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <path d="M5,76 Q5,18 95,76" fill="none" stroke="#e74c3c" stroke-width="5" stroke-linecap="round"/>
          <path d="M11,76 Q11,24 89,76" fill="none" stroke="#e67e22" stroke-width="5" stroke-linecap="round"/>
          <path d="M17,76 Q17,30 83,76" fill="none" stroke="#f1c40f" stroke-width="5" stroke-linecap="round"/>
          <path d="M23,76 Q23,36 77,76" fill="none" stroke="#2ecc71" stroke-width="5" stroke-linecap="round"/>
          <path d="M29,76 Q29,42 71,76" fill="none" stroke="#3498db" stroke-width="5" stroke-linecap="round"/>
          <path d="M35,76 Q35,48 65,76" fill="none" stroke="#9b59b6" stroke-width="5" stroke-linecap="round"/>
          <circle cx="14" cy="74" r="10" fill="#fff"/>
          <circle cx="24" cy="69" r="11" fill="#fff"/>
          <circle cx="7" cy="70" r="8" fill="#fff"/>
          <circle cx="86" cy="74" r="10" fill="#fff"/>
          <circle cx="76" cy="69" r="11" fill="#fff"/>
          <circle cx="93" cy="70" r="8" fill="#fff"/>
          <circle cx="50" cy="20" r="4" fill="#fff" opacity="0.6"/>
          <circle cx="38" cy="16" r="3" fill="#fff" opacity="0.5"/>
          <circle cx="62" cy="15" r="3" fill="#fff" opacity="0.5"/>
        </svg>`,
      },
      {
        id: 'mushroom',
        name: 'Mushroom',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <path d="M34,68 Q30,88 36,95 Q50,100 64,95 Q70,88 66,68 Z" fill="#f5f5f5" stroke="#ccc" stroke-width="2"/>
          <path d="M38,70 Q50,66 62,70" fill="none" stroke="#ddd" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M36,78 Q50,74 64,78" fill="none" stroke="#ddd" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M14,70 Q14,28 50,20 Q86,28 86,70 Z" fill="#e74c3c" stroke="#c0392b" stroke-width="2"/>
          <circle cx="50" cy="36" r="8" fill="#fff" opacity="0.9"/>
          <circle cx="30" cy="52" r="6" fill="#fff" opacity="0.9"/>
          <circle cx="70" cy="52" r="6" fill="#fff" opacity="0.9"/>
          <circle cx="38" cy="64" r="5" fill="#fff" opacity="0.9"/>
          <circle cx="62" cy="64" r="5" fill="#fff" opacity="0.9"/>
          <circle cx="22" cy="64" r="3.5" fill="#fff" opacity="0.9"/>
          <circle cx="78" cy="64" r="3.5" fill="#fff" opacity="0.9"/>
          <circle cx="50" cy="65" r="3" fill="#fff" opacity="0.9"/>
          <ellipse cx="50" cy="96" rx="20" ry="4" fill="#2ecc71" opacity="0.4"/>
        </svg>`,
      },
    ],
  },
  {
    id: 'vehicles',
    label: '🚗 Vehicles',
    items: [
      {
        id: 'car',
        name: 'Car',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="58" width="84" height="22" fill="#e74c3c" stroke="#c0392b" stroke-width="2" rx="4"/>
          <path d="M22,58 Q26,38 38,36 L62,36 Q74,38 78,58 Z" fill="#e74c3c" stroke="#c0392b" stroke-width="2"/>
          <path d="M26,56 Q28,42 38,40 L49,40 L49,56 Z" fill="#85c1e9" stroke="#555" stroke-width="1.5"/>
          <path d="M51,40 L62,40 Q72,42 74,56 L51,56 Z" fill="#85c1e9" stroke="#555" stroke-width="1.5"/>
          <line x1="50" y1="40" x2="50" y2="56" stroke="#555" stroke-width="1.5"/>
          <circle cx="24" cy="82" r="11" fill="#2c3e50" stroke="#1a252f" stroke-width="2"/>
          <circle cx="24" cy="82" r="6" fill="#7f8c8d"/>
          <circle cx="24" cy="82" r="3" fill="#bdc3c7"/>
          <circle cx="76" cy="82" r="11" fill="#2c3e50" stroke="#1a252f" stroke-width="2"/>
          <circle cx="76" cy="82" r="6" fill="#7f8c8d"/>
          <circle cx="76" cy="82" r="3" fill="#bdc3c7"/>
          <line x1="50" y1="58" x2="50" y2="78" stroke="#c0392b" stroke-width="1.5"/>
          <ellipse cx="89" cy="67" rx="5" ry="4" fill="#f1c40f" stroke="#e67e22" stroke-width="1"/>
          <rect x="8" y="63" width="5" height="8" fill="#c0392b" rx="1"/>
          <rect x="14" y="68" width="72" height="4" fill="#922b21" rx="1"/>
        </svg>`,
      },
      {
        id: 'airplane',
        name: 'Airplane',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <polygon points="38,52 62,52 68,22 32,22" fill="#3498db" stroke="#2980b9" stroke-width="1.5" stroke-linejoin="round"/>
          <polygon points="38,52 62,52 68,82 32,82" fill="#3498db" stroke="#2980b9" stroke-width="1.5" stroke-linejoin="round"/>
          <polygon points="14,52 22,52 26,38 10,38" fill="#3498db" stroke="#2980b9" stroke-width="1.5" stroke-linejoin="round"/>
          <polygon points="14,52 22,52 26,66 10,66" fill="#3498db" stroke="#2980b9" stroke-width="1.5" stroke-linejoin="round"/>
          <path d="M10,48 Q12,44 18,44 L80,44 Q90,46 92,52 Q90,58 80,58 L18,58 Q12,58 10,56 Z" fill="#ecf0f1" stroke="#bdc3c7" stroke-width="2"/>
          <path d="M80,46 Q88,48 88,52 Q88,56 80,56 Q76,56 76,46 Z" fill="#85c1e9" stroke="#2980b9" stroke-width="1.5"/>
          <circle cx="55" cy="50" r="3" fill="#85c1e9" stroke="#7f8c8d" stroke-width="1"/>
          <circle cx="65" cy="50" r="3" fill="#85c1e9" stroke="#7f8c8d" stroke-width="1"/>
          <circle cx="45" cy="50" r="3" fill="#85c1e9" stroke="#7f8c8d" stroke-width="1"/>
          <ellipse cx="28" cy="56" rx="7" ry="4" fill="#7f8c8d" stroke="#636e72" stroke-width="1.5"/>
          <ellipse cx="28" cy="48" rx="7" ry="4" fill="#7f8c8d" stroke="#636e72" stroke-width="1.5"/>
        </svg>`,
      },
      {
        id: 'sailboat',
        name: 'Sailboat',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,80 Q12,74 24,80 Q36,86 48,80 Q60,74 72,80 Q84,86 100,80 L100,100 L0,100 Z" fill="#3498db"/>
          <path d="M0,86 Q12,80 24,86 Q36,92 48,86 Q60,80 72,86 Q84,92 100,86" fill="none" stroke="#2980b9" stroke-width="1.5"/>
          <path d="M0,92 Q16,88 32,92 Q48,96 64,92 Q80,88 100,92" fill="none" stroke="#2980b9" stroke-width="1.2"/>
          <path d="M14,80 Q20,90 50,92 Q80,90 86,80 Z" fill="#e74c3c" stroke="#c0392b" stroke-width="2"/>
          <line x1="14" y1="80" x2="86" y2="80" stroke="#c0392b" stroke-width="2"/>
          <line x1="50" y1="80" x2="50" y2="18" stroke="#5d4037" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M50,20 L50,78 L82,60 Z" fill="#ecf0f1" stroke="#bdc3c7" stroke-width="1.5"/>
          <path d="M50,28 L50,78 L20,64 Z" fill="#fff" stroke="#bdc3c7" stroke-width="1.5" opacity="0.9"/>
          <polygon points="50,18 64,23 50,28" fill="#f1c40f" stroke="#e67e22" stroke-width="1" stroke-linejoin="round"/>
          <circle cx="22" cy="12" r="2" fill="#fff" opacity="0.7"/>
          <circle cx="80" cy="18" r="1.5" fill="#fff" opacity="0.6"/>
          <circle cx="10" cy="30" r="1.5" fill="#fff" opacity="0.5"/>
        </svg>`,
      },
      {
        id: 'train',
        name: 'Train',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <line x1="0" y1="90" x2="100" y2="90" stroke="#7f8c8d" stroke-width="3" stroke-linecap="round"/>
          <line x1="10" y1="88" x2="10" y2="93" stroke="#795548" stroke-width="2"/>
          <line x1="24" y1="88" x2="24" y2="93" stroke="#795548" stroke-width="2"/>
          <line x1="38" y1="88" x2="38" y2="93" stroke="#795548" stroke-width="2"/>
          <line x1="52" y1="88" x2="52" y2="93" stroke="#795548" stroke-width="2"/>
          <line x1="66" y1="88" x2="66" y2="93" stroke="#795548" stroke-width="2"/>
          <line x1="80" y1="88" x2="80" y2="93" stroke="#795548" stroke-width="2"/>
          <line x1="94" y1="88" x2="94" y2="93" stroke="#795548" stroke-width="2"/>
          <rect x="14" y="60" width="72" height="22" fill="#e74c3c" stroke="#c0392b" stroke-width="2" rx="3"/>
          <circle cx="26" cy="68" r="14" fill="#c0392b" stroke="#922b21" stroke-width="2"/>
          <path d="M14,66 Q26,62 38,66" fill="none" stroke="#922b21" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M14,70 Q26,66 38,70" fill="none" stroke="#922b21" stroke-width="1.2" stroke-linecap="round"/>
          <rect x="64" y="46" width="22" height="16" fill="#e74c3c" stroke="#c0392b" stroke-width="2" rx="2"/>
          <rect x="67" y="49" width="15" height="9" fill="#85c1e9" stroke="#555" stroke-width="1.5" rx="1"/>
          <rect x="22" y="40" width="8" height="16" fill="#2c3e50" stroke="#1a252f" stroke-width="1.5" rx="3"/>
          <ellipse cx="26" cy="40" rx="6" ry="3" fill="#34495e" stroke="#1a252f" stroke-width="1.5"/>
          <circle cx="26" cy="34" r="5" fill="#95a5a6" opacity="0.7"/>
          <circle cx="22" cy="27" r="4" fill="#bdc3c7" opacity="0.5"/>
          <circle cx="30" cy="23" r="3" fill="#ecf0f1" opacity="0.4"/>
          <circle cx="28" cy="83" r="8" fill="#2c3e50" stroke="#1a252f" stroke-width="2"/>
          <circle cx="28" cy="83" r="4" fill="#7f8c8d"/>
          <circle cx="50" cy="83" r="8" fill="#2c3e50" stroke="#1a252f" stroke-width="2"/>
          <circle cx="50" cy="83" r="4" fill="#7f8c8d"/>
          <circle cx="72" cy="83" r="8" fill="#2c3e50" stroke="#1a252f" stroke-width="2"/>
          <circle cx="72" cy="83" r="4" fill="#7f8c8d"/>
          <circle cx="11" cy="67" r="4" fill="#f1c40f" stroke="#e67e22" stroke-width="1.5"/>
          <rect x="6" y="74" width="10" height="4" fill="#555" rx="1"/>
        </svg>`,
      },
    ],
  },
]
