// Nazwy części, krótkie opisy i ich miejsca w widoku rozłożonym
const N = {
  front_cover: ['Przednia obudowa', 'Trzyma bagnet i uchwyt w jednej linii.'], back_cover: ['Tylna obudowa'], top_cover: ['Górna obudowa'], bottom_cover: ['Spód obudowy'], battery_door: ['Klapka akumulatora'], card_door: ['Klapka karty'], port_cover: ['Osłona złączy'],
  flash_hood: ['Osłona lampy błyskowej'], grip_rubber: ['Guma uchwytu', 'Faktura trzyma dłoń nawet w deszczu.'], side_rubber: ['Guma boczna'], thumb_rubber: ['Podparcie kciuka'], logo_plate: ['Płytka z logo'],
  shutter_ring: ['Pierścień spustu'], shutter_button: ['Spust migawki', 'Do połowy: ostrość. Do końca: zdjęcie.'], shutter_spring: ['Sprężyna spustu', 'To jej opór czujesz pod palcem.'], main_dial: ['Pokrętło główne', 'Czas albo przysłona, bez odrywania oka od wizjera.'], mode_dial: ['Pokrętło trybów'], power_lever: ['Włącznik'],
  top_btn_1: ['Przycisk AF'], top_btn_2: ['Przycisk serii'], top_btn_3: ['Przycisk ISO'], top_btn_4: ['Przycisk pomiaru światła'], top_lcd: ['Górny wyświetlacz'], hot_shoe: ['Stopka lampy'], eyecup: ['Muszla oczna'], eyepiece_glass: ['Szybka wizjera'], eyepiece_lens: ['Soczewka wizjera'],
  lens_release: ['Przycisk zwalniania obiektywu'], af_lamp: ['Lampka pomocnicza'], strap_lug_r: ['Prawe uszko paska'], strap_lug_l: ['Lewe uszko paska'], quick_dial: ['Tarcza szybkiego wyboru'], set_button: ['Przycisk SET'], back_btn_1: ['Przycisk INFO'], back_btn_2: ['Przycisk MENU'], back_btn_3: ['Przycisk Q'], back_btn_4: ['Przycisk odtwarzania'], back_btn_5: ['Przycisk usuwania'],
  lcd_panel: ['Odchylany ekran', 'Obraca się w dwóch osiach.'], hinge: ['Zawias ekranu'], tripod_socket: ['Gwint statywu'], mount_ring: ['Bagnet korpusu'], contacts: ['Styki obiektywu', 'Tędy korpus rozmawia z obiektywem.'],
  mirror_box: ['Komora lustra'], main_mirror: ['Lustro główne', 'Kieruje światło do wizjera i podnosi się na czas zdjęcia.'], sub_mirror: ['Lustro pomocnicze', 'Oddaje część światła czujnikowi ostrości.'], focus_screen: ['Matówka'], pentaprism: ['Pryzmat pentagonalny', 'Odwraca obraz tak, żeby w wizjerze był prosto.'],
  shutter_unit: ['Zespół migawki', 'Odmierza czas, w którym światło pada na matrycę.'], curtain: ['Kurtyna migawki'], ir_filter: ['Filtr podczerwieni'], sensor: ['Matryca', 'Tu światło zamienia się w obraz.'], sensor_board: ['Płytka matrycy'], chassis: ['Szkielet', 'Sztywna rama, do której przykręcona jest reszta.'],
  main_board: ['Płyta główna'], processor: ['Procesor obrazu', 'Składa kolor z milionów pojedynczych punktów.'], power_board: ['Płytka zasilania'], top_board: ['Płytka górna'], flash_capacitor: ['Kondensator lampy'], flash_tube: ['Palnik lampy'], battery: ['Akumulator'], card_slot: ['Gniazdo karty'], sd_card: ['Karta pamięci', 'Tu zostają Twoje zdjęcia.'],
  af_sensor: ['Czujnik autofokusa'], mirror_motor: ['Silnik lustra'], speaker: ['Głośnik'], flex_sensor: ['Taśma matrycy'], flex_lcd: ['Taśma ekranu'], flex_top: ['Taśma górna'], release_pin: ['Trzpień blokady obiektywu'],
  lens_mount: ['Bagnet obiektywu'], rear_barrel: ['Tylny tubus'], zoom_ring: ['Pierścień zoomu', 'Od 18 do 135 mm w jednym ruchu nadgarstka.'], mid_barrel: ['Środkowy tubus'], focus_ring: ['Pierścień ostrości'], front_barrel: ['Przedni tubus'], accent_ring: ['Pomarańczowy pierścień'], inner_tube: ['Tubus wysuwany'], name_ring: ['Pierścień z opisem'],
  is_unit: ['Stabilizator obrazu', 'Przesuwa soczewkę przeciwnie do drżenia rąk.'], aperture: ['Przysłona', 'Reguluje, ile światła wpada do środka.'], cam_barrel: ['Tuleja prowadząca', 'Jej rowki zamieniają obrót w wysuw obiektywu.'], usm_motor: ['Silnik ostrości'], lens_pcb: ['Elektronika obiektywu'],
};
export function nazwa(n) {
  if (N[n]) return N[n]; let m;
  if ((m = n.match(/^screw_(\d+)/))) return ['Śruba ' + +m[1]]; if ((m = n.match(/^lens_g(\d)/))) return ['Soczewka ' + m[1], m[1] === '1' ? 'Pierwsza spotyka światło.' : undefined];
  if ((m = n.match(/^cell_(\d)/))) return ['Oprawa soczewek ' + m[1]]; if ((m = n.match(/^blade_(\d)/))) return ['Listek przysłony ' + m[1]]; return null;
}
const OBI = /^(lens_g|cell_|blade_|is_unit|aperture|cam_barrel|usm|lens_pcb|lens_mount|rear_barrel|zoom_ring|mid_barrel|focus_ring|front_barrel|accent_ring|inner_tube|name_ring)/;
const OBU = /_(cover|door|rubber|plate|hood)$|^(shutter_(ring|button)|main_dial|mode_dial|power_lever|top_btn|top_lcd|hot_shoe|eyecup|eyepiece|lens_release|af_lamp|strap|quick_dial|set_button|back_btn|lcd_panel|hinge|tripod)/;
export const grupa = n => OBI.test(n) ? 'Obiektyw' : OBU.test(n) ? 'Obudowa i sterowanie' : 'Wnętrze';
export const obiektyw = n => OBI.test(n);

// docelowe miejsce środka części po rozłożeniu: [przesunięcie x, przesunięcie y, z na osi]
const T = [
  ['name_ring', 0, 0, 468], ['lens_g1', 0, 0, 440], ['cell_1', 0, 0, 410], ['lens_g2', 0, 0, 384], ['inner_tube', 0, 0, 340], ['front_barrel', 0, 0, 286], ['accent_ring', 0, 0, 258], ['focus_ring', 0, 0, 238], ['lens_g3', 0, 0, 212], ['cell_2', 0, 0, 196], ['lens_g4', 0, 0, 178], ['mid_barrel', 0, 0, 160], ['zoom_ring', 0, 0, 134], ['is_unit', 0, 0, 98], ['lens_g5', 0, 0, 82],
  ['aperture', 0, 0, 64], ['blade_', 0, 0, 50], ['cam_barrel', 0, 0, 18], ['lens_g6', 0, 0, -16], ['cell_3', 0, 0, -28], ['lens_g7', 0, 0, -42], ['usm_motor', 0, 0, -56], ['lens_g8', 0, 0, -74], ['cell_4', 0, 0, -86], ['lens_g9', 0, 0, -100], ['rear_barrel', 0, 0, -118], ['lens_pcb', 0, 0, -134], ['lens_mount', 0, 0, -146],
  ['mount_ring', 0, 0, -166], ['contacts', 0, -14, -176], ['logo_plate', 0, 66, -150], ['flash_hood', 0, 62, -182], ['flash_tube', 0, 40, -206], ['grip_rubber', -34, -4, -178], ['side_rubber', 26, -6, -186], ['lens_release', 14, -6, -176], ['release_pin', 10, -8, -196], ['af_lamp', -8, 10, -172], ['front_cover', 0, 0, -206],
  ['pentaprism', 0, 46, -262], ['focus_screen', 0, 22, -262], ['main_mirror', 0, 0, -238], ['sub_mirror', 0, -10, -248], ['mirror_box', 0, 0, -268], ['af_sensor', 0, -34, -262], ['mirror_motor', -34, -8, -262], ['shutter_unit', 0, 0, -298], ['curtain', 0, 0, -314], ['ir_filter', 0, 0, -330], ['sensor_board', 0, 0, -362], ['sensor', 0, 0, -346],
  ['shutter_button', -4, 118, -238], ['shutter_ring', -4, 106, -238], ['shutter_spring', -4, 92, -238], ['main_dial', -8, 104, -262], ['top_btn_', -2, 104, -276], ['top_lcd', -4, 100, -296], ['mode_dial', 8, 112, -290], ['power_lever', 8, 98, -290], ['hot_shoe', 0, 96, -298], ['top_cover', 0, 74, -282], ['top_board', -10, 46, -300],
  ['battery_door', -30, -78, -262], ['battery', -58, -18, -262], ['bottom_cover', 0, -58, -290], ['tripod_socket', 0, -78, -290], ['power_board', 0, -34, -300], ['flash_capacitor', 40, -6, -296], ['strap_lug_r', -34, 6, -300], ['strap_lug_l', 30, 6, -300], ['chassis', 0, 0, -388],
  ['card_door', -66, -4, -372], ['sd_card', -56, -2, -386], ['card_slot', -30, -2, -396], ['processor', 0, 0, -428], ['main_board', 0, 0, -416], ['speaker', 26, 20, -412], ['port_cover', 44, -4, -400], ['flex_', 0, 0, -442], ['eyepiece_lens', 0, 26, -430], ['eyepiece_glass', 0, 34, -470], ['eyecup', 0, 38, -494],
  ['back_cover', 0, 0, -466], ['thumb_rubber', -8, 6, -488], ['set_button', -4, -4, -508], ['quick_dial', -4, -4, -496], ['back_btn_', 0, 0, -498], ['hinge', 14, 0, -496], ['lcd_panel', 0, 0, -530],
];
const SR = { 1: [-10, -84, -286], 2: [-10, -84, -300], 3: [10, -84, -286], 4: [14, -84, -300], 5: [0, -88, -308], 6: [14, 14, -188], 7: [-14, 14, -188], 8: [-14, -14, -188], 9: [14, -14, -188] };
export function rozklad(parts, K = .82) {
  let s = 1234567; const r = () => (s = (s * 48271) % 2147483647) / 2147483647; const wyn = [];
  for (const p of parts) {
    const c = p.loc.map((v, k) => v + p.c[k]); let t = T.find(q => p.name.startsWith(q[0])); let m = p.name.match(/^screw_(\d+)/);
    if (m) t = ['', ...(SR[+m[1]] || (+m[1] < 14 ? [Math.sign(c[0]) * 12, Math.sign(c[1]) * 10, -374] : [Math.sign(c[0]) * 12, Math.sign(c[1]) * 10, -404]))]; if (!t) t = ['', 0, 0, c[2]];
    const A = [t[1], t[2], t[3] * K - c[2]]; if (p.name.startsWith('blade_')) { const a = Math.atan2(c[1], c[0]); A[0] += Math.cos(a) * 9; A[1] += Math.sin(a) * 9; }
    // rozproszenie: od osi na zewnątrz, z lekkim obrotem
    const a = r() * 6.283, b = Math.hypot(c[0] + A[0], c[1] + A[1]) > 30 ? Math.atan2(c[1] + A[1], c[0] + A[0]) + (r() - .5) * 1.1 : a, d = 210 + r() * 330;
    wyn.push({ A, B: [Math.cos(b) * d, Math.sin(b) * d * .85, (r() - .5) * 260 + 60], os: [r() - .5, r() - .5, r() - .5], kat: .6 + r() * 1.9, op: Math.min(1, Math.max(0, (t[3] + 530) / 1000)) * .75 + r() * .25 });
  }
  return wyn;
}
