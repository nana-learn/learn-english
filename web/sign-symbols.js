// Small original pictograms, drawn from the descriptions in the question bank.
// A slash crosses the object it applies to (e.g. a speaker, not the whole phone).
const signSymbols = {
  bike: ['bar', `<g fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round">
    <circle cx="30" cy="59" r="11"/><circle cx="71" cy="59" r="11"/>
    <path d="M30 59 40 40H62L48 59H30M48 59 36 33H30M34 33H44M71 59 59 30H69"/></g>`],
  camera: ['bar', `<path d="M21 36H36L40 29H60L64 36H79V68H21Z"/><circle fill="white" cx="50" cy="51" r="12"/>
    <circle cx="50" cy="51" r="8"/><path fill="white" d="M67 40H75V44H67Z"/>`],
  car: ['bar', `<rect x="19" y="46" width="62" height="18" rx="4"/><path d="M22 48 30 30H70L78 48Z"/>
    <path fill="white" d="M28 46 33 35H67L72 46Z"/><path d="M23 60H33V71H23ZM67 60H77V71H67Z"/>
    <g fill="white"><circle cx="29" cy="54" r="4"/><circle cx="71" cy="54" r="4"/></g>`],
  horn: ['bar', `<path d="M20 46H36L64 30V67L36 54H20Z"/><g fill="none" stroke="currentColor" stroke-width="4">
    <path d="M27 54C23 75 55 68 45 53M70 39Q79 49 70 59M76 33Q90 49 76 65"/></g>`],
  phone: ['bar', `<rect x="34" y="19" width="32" height="62" rx="6"/><rect x="38" y="27" width="24" height="43" fill="white"/>
    <circle cx="50" cy="75" r="3" fill="white"/>`],
  speaker: ['bar', `<path d="M21 41H35L54 26V74L35 59H21Z"/><path d="M61 39Q72 50 61 61M68 32Q85 50 68 68" fill="none" stroke="currentColor" stroke-width="5"/>`],
  mute: ['blue', `<rect x="12" y="15" width="36" height="70" rx="6" fill="none" stroke="white" stroke-width="5"/>
    <path d="M16 71H45V81H16ZM54 43H63L74 34V66L63 57H54Z"/><circle cx="30" cy="77" r="3" fill="#184b77"/>
    <path d="M79 43 91 57M91 43 79 57" stroke="white" stroke-width="4"/>`],
  turn: ['bar', `<path d="M74 71H63V42A12 12 0 0 0 39 42V53H49L34 71 18 53H28V42A23 23 0 0 1 74 42Z"/>`],
  swim: ['bar', `<circle cx="67" cy="43" r="7"/><path d="M28 55 49 42 39 35 27 42 23 36 39 26 63 44 48 56Z"/>
    <path d="M18 60q8 -6 16 0t16 0 16 0 16 0M24 70q7 -6 13 0t13 0 13 0 13 0" fill="none" stroke="currentColor" stroke-width="4"/>`],
  litter: ['bar', `<circle cx="55" cy="25" r="6"/><path d="M48 33H60L66 48 61 51 58 44V55L68 74H60L52 59 48 75H40L46 53V43L38 49H23V43H35Z"/>
    <path d="M23 53 29 55 27 60 21 59ZM32 63 38 62 39 68 34 69ZM26 69 30 71 28 76 23 73Z"/>`],
  speed: ['ring', '<text x="50" y="66" font-family="Arial,sans-serif" font-size="47" font-weight="bold" text-anchor="middle">90</text>'],
  rocks: ['warning', `<path d="M25 81 37 58 38 43 45 29 48 55 38 81ZM51 45 58 43 61 50 55 53 50 50ZM57 61 64 58 68 64 65 70 58 69ZM47 74 54 72 56 80 46 80ZM68 76 74 73 79 81H66Z"/>`],
  cattle: ['warning', `<path d="M29 56Q35 50 43 53L57 54 61 49 69 51 73 63 68 65 62 60 58 68 60 79H55L51 68H39L37 79H32L33 66 29 59Z"/>
    <path d="M32 57Q25 55 25 72M61 51 57 45M67 52 70 47M40 66 44 79M51 67 48 79" fill="none" stroke="currentColor" stroke-width="2.6"/>`],
  jellyfish: ['warning', `<path d="M32 57A18 18 0 0 1 68 57Q63 52 59 57T50 57 41 57 32 57Z"/>
    <path d="M37 56q-6 6 0 12t0 12M46 56q6 5 0 11t0 11M55 56q-6 6 0 12t0 12M63 56q6 5 0 11t0 11" stroke="currentColor" stroke-width="3.5" fill="none"/>`],
  crossing: ['blue', `<path d="M50 8 95 87H5Z"/><g fill="#17262d"><circle cx="52" cy="33" r="5"/>
    <path d="M48 39H55L61 48 69 52 67 56 57 52 54 48 52 57 65 73H57L47 61 39 73H31L44 54 46 45 35 53 32 49Z"/>
    <path d="M21 76H31L29 81H17ZM37 76H46V81H35ZM54 76H63L65 81H54ZM69 76H79L83 81H71Z"/></g>`],
  belt: ['blue', `<circle cx="50" cy="22" r="11"/><path d="M24 84 28 49Q30 37 44 37H56Q70 37 72 49L76 84Z"/>
    <path d="M21 76H79M27 76 76 29" stroke="#184b77" stroke-width="11"/><path d="M15 76H85M27 76 78 25" stroke="#f9cf5c" stroke-width="6"/>`],
  stairs: ['warning', `<circle cx="50" cy="39" r="5"/><path d="M46 46 53 45 59 53 67 53 67 57 56 57 53 54 51 61 60 65V75H55V69L47 65 39 71 33 69 43 59Z"/>
    <path d="M25 72H43V77H59V82H77M35 42 75 63" fill="none" stroke="currentColor" stroke-width="2.8"/>`],
  recycle: ['plain', `<g fill="#09604b">${[0,120,240].map(angle => `<path transform="rotate(${angle} 50 54)" d="M25 34 37 13Q40 8 46 8H55Q60 8 63 14L72 29 80 24 74 47 50 42 58 37 46 17 37 40Z"/>`).join('')}</g>`],
};

// Exact matches only: never infer a visual from the correct choice. For a
// picture-only source, the description remains available as a text alternative.
const signPictures = new Map([
  ['A bicycle crossed out inside a red circle.', ['bike']],
  ['A camera crossed out inside a red circle.', ['camera']],
  ['A triangular warning sign showing rocks falling from a steep slope.', ['rocks']],
  ['A mobile phone with a crossed-out speaker beside it.', ['mute']],
  ['📱 🔇', ['mute','','A mobile phone with a crossed-out speaker beside it.']],
  ['SEAT BELT • (hình dây an toàn đã cài)', ['belt','SEAT BELT','A seated passenger with a fastened seat belt.']],
  ['Pedestrian crossing', ['crossing','Pedestrian crossing','A person walking on a striped crossing.']],
  ['🚯 A person dropping litter, crossed out in red.', ['litter','','A person dropping litter, crossed out in red.']],
  ['A horn crossed out by a red diagonal line.', ['horn']],
  ['A car inside a circle with a diagonal line across it.', ['car']],
  ['A circular road sign with the number 90 inside a red border.', ['speed']],
  ['A U-turn arrow crossed out inside a circle.', ['turn']],
  ['CAUTION · A person on steps holding a handrail.', ['stairs','CAUTION','A person on steps holding a handrail.']],
  ['♻ Three arrows forming a triangle.', ['recycle','','Three arrows forming a triangle.']],
  ['A loudspeaker crossed out inside a circle.', ['speaker']],
  ['A mobile phone crossed out inside a circle.', ['phone']],
  ['🚫 🏊 · A swimmer inside a crossed-out circle.', ['swim','','A swimmer inside a crossed-out circle.']],
  ['A triangular warning sign showing a cow.', ['cattle']],
  ['A triangular warning sign showing a jellyfish.', ['jellyfish']],
]);
function signGraphic(text) {
  const [id,caption,description = text] = signPictures.get(text);
  const [shape,picture] = signSymbols[id];
  const border = shape === 'blue' ? '<rect x="2" y="2" width="96" height="96" rx="8" fill="#184b77"/>' :
    shape === 'warning' ? '<path d="M50 6 96 92H4Z" stroke="#bc3024" stroke-width="7" stroke-linejoin="round" fill="#ffda61"/>' :
    shape === 'plain' ? '' : '<circle cx="50" cy="50" r="45" stroke="#c12a21" stroke-width="8" fill="white"/>';
  const bar = shape === 'bar' ? '<path d="M18 18 82 82" stroke="#c12a21" stroke-width="8"/>' : '';
  return `<div class="sign-graphic"><svg role="img" lang="en" viewBox="0 0 100 100" fill="currentColor" style="color:${shape === 'blue' ? 'white' : '#17262d'}">
    <title>${escapeText(description)}</title>${border}${picture}${bar}</svg>${caption ? `<b lang="en">${escapeText(caption)}</b>` : ''}
    <details><summary>Mô tả hình</summary><p lang="en">${escapeText(description)}</p></details></div>`;
}
