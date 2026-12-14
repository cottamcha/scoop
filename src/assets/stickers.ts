// Biscuit & Mr Whippy. Original 120-unit print plates, also used in the award PNG.
const ink = '#171717',
  yellow = '#ffd83d',
  cream = '#fff3da',
  blue = '#2945ff',
  pink = '#ff8bcb',
  lime = '#c7f442',
  orange = '#ff7940',
  fur = '#ffb138';
const white = '#fff';
const path = (d: string, fill = 'none', width = 4) =>
  `<path d="${d}" fill="${fill}" stroke-width="${width}"/>`;
const disk = (x: number, y: number, r: number, fill = ink, w = 0) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke-width="${w}"/>`;
const place = (body: string, x: number, y: number, scale: number, angle = 0) =>
  `<g transform="translate(${x} ${y}) scale(${scale}) rotate(${angle} 60 60)">${body}</g>`;
const star = path('M60 5Q64 53 111 57Q67 65 61 114Q53 66 8 60Q54 54 60 5Z', yellow);
const wink = path('M35 54q6-11 13-1m23 0q7-12 14 0');
function eyes(side = 0) {
  return [43, 77]
    .map(
      (x) => `<g transform="translate(${x} 52)">
 <ellipse rx="9" ry="13" fill="white" stroke-width="3"/>
 <ellipse cx="${side}" cy="1" rx="6.3" ry="10" stroke="none"/>
 ${path('M' + (side + 7) + ' -6l-7 5 7 2Z', white, 0)}</g>`,
    )
    .join('');
}
const tongue =
  path('M46 81C49 86 48 104 61 105C75 106 77 90 74 78Z', pink, 3.5) + path('M61 85l1 8', 'none', 2.6);
export function dog(mood = 'happy') {
  const guilty = mood === 'guilty',
    puzzled = mood === 'confused',
    pleased = mood === 'satisfied';
  return (
    path('M31 83Q61 96 88 82L88 101Q66 115 30 102Z', blue) +
    disk(59, 105, 10, yellow, 3) +
    path(
      'M24 70C16 40 24 20 46 16L42 7Q52 6 60 14L72 6 70 15Q103 18 97 68L102 78 96 77C89 108 26 106 22 79L16 81Z',
      fur,
    ) +
    `<g class="ears">${path('M36 23C29 9 13 21 14 37C14 47 -1 55 6 68C17 84 31 65 28 49Q28 32 36 23ZM85 20Q99 6 111 27Q123 54 109 61Q93 65 95 46Q96 28 85 20Z', ink)}${path('M13 63q6-3 7-12M103 28l4 11', 'none', 3).replaceAll('<path', '<path stroke="#fff3da"')}</g>` +
    path('M64 56C58 27 83 24 89 39Q101 66 77 68Z', cream, 0) +
    (pleased ? wink : eyes(guilty ? -3 : puzzled ? 3 : 0)) +
    path(
      guilty
        ? 'M32 37l12-9M75 28l12 9'
        : puzzled
          ? 'M34 31l13 3M71 28q7-9 16-3'
          : 'M36 33q5-5 10-4M74 29q6-2 11 4',
      'none',
      3.6,
    ) +
    path('M32 73C33 61 48 61 58 65C73 58 89 64 89 76C87 91 74 96 59 95C46 95 28 90 32 73Z', cream, 0) +
    (!guilty && !puzzled ? tongue : '') +
    path('M47 66Q58 61 73 66Q76 72 60 78Q43 72 47 66Z', ink, 3) +
    path('M52 68h5', 'none', 2.5).replace('<path', '<path stroke="white"') +
    path('M60 77q-5 13-19 4m19-4q7 12 20 ' + (guilty ? '8' : '3'), 'none', 3.6) +
    disk(39, 73, 1.6) +
    disk(44, 76, 1.5) +
    disk(82, 73, 1.6) +
    disk(77, 76, 1.5)
  );
}
const poo =
  path(
    'M20 74C8 64 17 48 31 47Q22 32 46 27Q65 25 53 8Q78 8 83 38C104 39 107 57 100 68C122 80 113 107 91 106L29 108C5 109 1 83 20 74Z',
    '#c97a48',
    4.6,
  ) +
  path('M20 74q5-4 10-3m1-24 10-4m42-5-10 1m27 29-10-3') +
  place(eyes(3), 4, 12, 0.9) +
  path('M41 81Q59 91 81 76Q71 106 41 81Z', ink, 3) +
  path('M52 89q10-6 19-1-9 9-19 1', pink, 0) +
  path('M38 85l5-8M78 73l7 6', 'none', 3) +
  disk(30, 82, 4, pink) +
  disk(94, 77, 4, pink);
const ball =
  disk(60, 60, 50, lime, 4.5) +
  path('M24 29Q68 57 26 93M95 28Q52 63 96 92', 'none', 8).replace('<path', '<path stroke="white"') +
  path('M43 26q6-5 13-5M97 57v8', 'none', 3);
const calendar =
  path('M11 25Q15 17 23 18L98 15Q108 15 108 25L111 94Q111 106 99 106L21 110Q10 109 11 98Z', white) +
  path('M11 42L109 38 108 19 12 21Z', orange) +
  path('M33 10v18M83 8v18', 'none', 7) +
  path('M28 56h6m16 0h5m17-2h5m13 0h4M28 72h6m16 0h5m17-2h5m13 0h4M28 89h6m16 0h5', 'none', 5) +
  path('M66 82l11 10 20-25', 'none', 7).replace('<path', '<path stroke="' + blue + '"');
const gate =
  path('M12 99L11 32Q54 -2 106 29L109 100Z', '#ffad62') +
  path('M28 23l2 75M48 18l1 78M69 18l2 78M90 23l1 74', 'none', 3) +
  path('M13 83l85-55 8 12-84 57Z', cream) +
  disk(25, 50, 6) +
  path('M4 105l10-2-8-12 14 7 5-11 7 19M84 105l6-12 9 6 12-14-3 15 8 3Z', lime, 3);
const bin =
  path('M23 31l7 72 61-1 9-71Z', lime) +
  path('M12 34l2-14 21-1 4-10h34l4 9 27-1 4 14Z', lime) +
  disk(84, 100, 10, ink, 3) +
  disk(84, 100, 4, white) +
  path('M44 50l3 36M75 49l-3 31M59 49v37', 'none', 3);
const scoop =
  path('M77 22L89 7Q94 3 99 8L112 20Q117 26 109 32L94 39 83 35 51 78 41 70 76 29Z', orange) +
  path('M89 24l6-7 7 7-8 5Z', cream, 3) +
  path('M15 75Q25 53 45 60L68 77Q77 86 62 104L52 114 7 84Z', blue) +
  path('M13 80l45 29M30 69l7 4M43 77l14 11', 'none', 4).replace('<path', '<path stroke="white"');
const bag =
  path('M49 36Q7 9 53 8L60 25Q82 -4 91 17L70 37Q129 111 74 108H38Q-12 106 49 36Z', lime) +
  path('M45 34h27M50 40l-8 13m23-13 4 9M29 75q-9 14 0 20');
const paw =
  path('M30 79Q61 28 89 80Q100 108 68 99Q60 96 50 99Q18 109 30 79', ink) +
  [
    [27, 50, -22],
    [48, 31, -9],
    [72, 30, 10],
    [94, 49, 25],
  ]
    .map(
      ([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="14" transform="rotate(${r} ${x} ${y})"/>`,
    )
    .join('');
const smile = wink + path('M39 67q20 28 43-2M37 71l4-8m39-2 5 7');
const flower =
  path(
    'M49 27C41 3 73 -2 75 25C98 6 117 34 93 48C124 45 121 82 94 76C115 100 87 116 73 93C77 122 39 120 47 92C23 115 6 86 28 73C-2 77 0 40 28 47C8 26 32 7 49 27Z',
    pink,
  ) +
  disk(60, 60, 29, yellow, 4) +
  place(smile, 19, 18, 0.68);
const sun =
  path(
    'M60 3l12 19 21-11-1 24 24 3-14 21 14 20-25 4 3 25-22-11-12 20-13-20-20 11 1-25-24-4 14-20L4 38l24-3-2-24 21 11Z',
    yellow,
  ) + smile;
const bone = path(
  'M35 47H85C89 20 124 37 105 60C124 83 89 100 85 73H35C31 100 -4 83 15 60C-4 37 31 20 35 47Z',
  white,
);
// Full-body variations share Biscuit's collar, spot and muzzle.
const proud =
  path('M22 83Q1 62 6 84Q7 96 26 98M29 62Q9 84 17 102Q5 113 31 112H64Q72 104 60 99L69 65Z', fur, 3) +
  path('M36 79l-3 23q-8 5-3 10h18l1-28m8 14 8-14', 'none', 3) +
  place(dog('happy'), 0, 0, 0.68, -9) +
  path('M59 73Q66 91 92 88C115 83 115 97 99 99Q59 106 49 85', fur, 3) +
  place(poo, 65, 42, 0.444, 8) +
  place(star, 83, 18, 0.18) +
  place(star, 98, 31, 0.1);
const run =
  path(
    'M32 74Q-2 69 5 50Q9 44 14 54L28 62Q50 47 80 60L84 76Q103 63 110 72C118 84 96 85 82 96Q75 106 61 85L40 85 20 105Q2 107 12 94L25 81Z',
    fur,
    3.5,
  ) +
  place(dog('satisfied'), 48, 3, 0.59, 14) +
  path('M10 77H2m29 27h12m25-2 7 4', 'none', 3) +
  place(ball, 92, 93, 0.21);
// A little paw wrapped around a prop, shared across the help desk illustrations.
const grip =
  path('M8 16C2 13 7 3 12 5Q18 -2 23 6C32 5 34 16 26 21C21 27 5 25 8 16Z', fur, 2.8) +
  path('M12 6l-1 5m11-5-1 5', 'none', 2);
const magnifier =
  path('M83 77l26 23q8 8-2 13-5 3-10-3L74 81Z', blue, 3.5) +
  disk(68, 63, 24, cream, 4) +
  disk(68, 63, 19, white, 2.5) +
  '<ellipse cx="65" cy="63" rx="12" ry="16" stroke="none"/>' +
  path('M77 53l-13 9 14 3Z', white, 0) +
  path('M52 59q2-9 12-11', 'none', 3).replace('<path', '<path stroke="' + blue + '"');
const detective =
  place(dog('confused'), -1, 14, 0.87, -7) +
  path('M15 38Q20 6 48 7Q70 7 79 25L99 30Q92 41 68 35Q51 29 15 38Z', lime, 3.4) +
  path('M42 9Q26 15 28 34M53 9Q66 16 62 33M18 24L71 17M39 9l8-6 6 4', 'none', 2.7) +
  magnifier +
  place(grip, 78, 88, 1, -8);
const listening =
  place(dog('happy'), -3, 12, 0.89, -9) +
  path('M83 101C120 115 63 124 71 109C78 99 98 118 116 109', 'none', 3) +
  path(
    'M77 17Q90 1 100 13C114 32 113 68 98 92Q88 109 70 95L62 87Q58 83 64 77L77 66Q81 64 86 73Q94 60 90 43Q84 46 80 40L72 27Q69 22 77 17Z',
    lime,
    3.5,
  ) +
  path('M73 20L87 42M63 79L83 98M98 26l2 7', 'none', 2.6) +
  place(grip, 80, 43, 1.12, -15) +
  path('M11 20L4 14M22 13L18 3M33 12l3-7', 'none', 3.5);
const mail =
  path('M15 62H105V110H15Z', cream, 3.5) +
  path('M15 62L60 93 105 62M15 110L51 87M105 110L69 87', 'none', 3) +
  disk(60, 92, 11, pink, 3) +
  place(paw, 51, 82, 0.155);
const post =
  place(dog('satisfied'), 20, -1, 0.66, 8) +
  mail +
  place(grip, 4, 60, 0.9, -24) +
  place(grip, 84, 58, 0.9, 14);
const puzzled =
  place(dog('confused'), -1, 17, 0.85, -10) +
  path('M76 48C47 28 71 -1 96 6C123 11 125 48 91 52L74 61Z', pink, 3.4) +
  path('M81 22C83 10 103 12 99 24Q98 27 90 31V33', 'none', 5) +
  disk(90, 42, 3.3);
const pieces: Record<string, string> = {
  detective,
  listening,
  post,
  puzzled,

  paw,
  poo,
  ball: place(ball, 0, 0, 1, 33),
  flower,
  sun,
  star,
  calendar,
  bin,
  gate,
  scoop,
  bag: bag + place(paw, 32, 39, 0.48),
  bone: place(bone, 0, 0, 1, -27),
  proud,
  run,
  champion:
    place(star, 0, 0, 1, 15) +
    place(poo, 9, 14, 0.85) +
    path('M38 30L29 7l20 9L61 3l9 14 21-9-7 23Z', yellow, 3),
  patrol: place(dog('happy'), 0, 3, 0.86, -8) + place(scoop, 52, 51, 0.58),
  duo: place(poo, 0, 36, 0.64, -8) + place(poo, 42, 4, 0.65, 9) + place(star, 80, 80, 0.25),
};
export const illustration = {path,disk,place,poo,ball,star,bone,bag,bin,scoop,paw,run,grip,fur,ink,cream,pink,lime,blue,orange,yellow,white};
export function sticker(name: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" aria-hidden="true" stroke="${ink}" fill="${ink}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${pieces[name] || dog(name)}</svg>`;
}
