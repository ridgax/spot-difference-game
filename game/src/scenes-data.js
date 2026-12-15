// The six paintings of the Twinlight Atelier. Each difference names the spot a player must
// click (panel-local coordinates in a 560x560 picture), its forgiving radius, and what changed.
// The painters in paint-scenes.js read the same ids to alter the right-hand picture.
export const LEVELS = [
  {
    id: 'conservatory', name: 'The Conservatory', place: 'Morning in the glasshouse garden',
    seconds: 150, seed: 1103, accent: '#57c785',
    diffs: [
      { id: 'rose-color', x: 118, y: 452, r: 40, label: 'The rose bed changed colour' },
      { id: 'butterfly', x: 430, y: 208, r: 34, label: 'A butterfly vanished' },
      { id: 'fountain-arc', x: 280, y: 386, r: 40, label: 'The fountain lost its arc' },
      { id: 'pane-lit', x: 238, y: 244, r: 34, label: 'A glasshouse pane lit up' },
      { id: 'cat-fur', x: 452, y: 488, r: 40, label: 'The garden cat changed its coat' },
      { id: 'extra-bird', x: 150, y: 92, r: 34, label: 'An extra bird arrived' },
      { id: 'can-color', x: 82, y: 502, r: 36, label: 'The watering can was repainted' },
    ],
  },
  {
    id: 'harbor', name: 'Harbor at Dusk', place: 'Last light over the fishing boats',
    seconds: 165, seed: 2207, accent: '#e8875a',
    diffs: [
      { id: 'sail-stripe', x: 192, y: 296, r: 42, label: 'The sail lost its stripe' },
      { id: 'lighthouse-beam', x: 445, y: 190, r: 48, label: 'The lighthouse beam switched on' },
      { id: 'buoy-color', x: 330, y: 452, r: 36, label: 'The buoy changed colour' },
      { id: 'gull-extra', x: 112, y: 108, r: 34, label: 'An extra gull joined the flock' },
      { id: 'crate-fish', x: 98, y: 468, r: 38, label: 'The fish left the crate' },
      { id: 'window-lit', x: 392, y: 418, r: 34, label: 'A harbor window went dark' },
      { id: 'flag-color', x: 240, y: 188, r: 34, label: 'The mast flag changed colour' },
      { id: 'bright-star', x: 84, y: 66, r: 32, label: 'The first star went out' },
    ],
  },
  {
    id: 'bakery', name: 'The Bakery Window', place: 'Warm bread, cool morning glass',
    seconds: 165, seed: 3313, accent: '#e8b64c',
    diffs: [
      { id: 'cake-cherries', x: 150, y: 326, r: 40, label: 'The cake cherries turned blue' },
      { id: 'croissant', x: 402, y: 362, r: 38, label: 'A croissant was taken' },
      { id: 'clock-time', x: 280, y: 108, r: 38, label: 'The bakery clock jumped an hour' },
      { id: 'awning-stripe', x: 248, y: 168, r: 42, label: 'An awning stripe changed colour' },
      { id: 'cat-window', x: 466, y: 258, r: 38, label: 'The window cat slipped away' },
      { id: 'jar-color', x: 92, y: 252, r: 36, label: 'The candy jar changed flavour' },
      { id: 'pretzel-sign', x: 466, y: 104, r: 36, label: 'The pretzel sign lost its salt' },
      { id: 'cup-steam', x: 330, y: 432, r: 36, label: 'The cocoa stopped steaming' },
    ],
  },
  {
    id: 'observatory', name: 'Mountain Observatory', place: 'Snow, pines and a patient telescope',
    seconds: 180, seed: 4421, accent: '#7aa7e8',
    diffs: [
      { id: 'comet', x: 176, y: 62, r: 40, label: 'The comet faded away' },
      { id: 'dome-slit', x: 302, y: 244, r: 40, label: 'The dome slit closed' },
      { id: 'planet-ring', x: 452, y: 98, r: 40, label: 'The ringed planet lost its ring' },
      { id: 'owl', x: 94, y: 322, r: 36, label: 'The owl left its pine' },
      { id: 'lantern-color', x: 165, y: 455, r: 36, label: 'The path lantern changed colour' },
      { id: 'constellation', x: 214, y: 142, r: 38, label: 'A constellation star went missing' },
      { id: 'door-wreath', x: 302, y: 428, r: 36, label: 'The door wreath disappeared' },
      { id: 'snowman-scarf', x: 454, y: 452, r: 40, label: 'The snowman swapped its scarf' },
      { id: 'telescope-star', x: 386, y: 268, r: 36, label: 'The telescope found a new star' },
    ],
  },
  {
    id: 'bookshop', name: 'Rainy Bookshop Lane', place: 'Umbrellas, puddles and paperbacks',
    seconds: 195, seed: 5531, accent: '#4fb3a9',
    diffs: [
      { id: 'umbrella-color', x: 150, y: 352, r: 44, label: 'The umbrella changed colour' },
      { id: 'book-spine', x: 332, y: 272, r: 38, label: 'A red book left the shelf' },
      { id: 'puddle-reflection', x: 432, y: 502, r: 42, label: 'The puddle lost its reflection' },
      { id: 'hanging-sign', x: 468, y: 182, r: 38, label: 'The hanging sign changed its moon' },
      { id: 'dog-collar', x: 252, y: 474, r: 38, label: 'The little dog got a new collar' },
      { id: 'window-plant', x: 112, y: 272, r: 36, label: 'The window plant was moved' },
      { id: 'rain-boot', x: 474, y: 472, r: 36, label: 'One rain boot went missing' },
      { id: 'poster-moon', x: 214, y: 304, r: 38, label: 'The poster sun became a moon' },
      { id: 'lamp-glow', x: 58, y: 238, r: 38, label: 'The lane lamp went out' },
    ],
  },
  {
    id: 'fair', name: 'The Clockwork Fair', place: 'One last ride before the fireworks',
    seconds: 210, seed: 6643, accent: '#e96a9a',
    diffs: [
      { id: 'ferris-cabin', x: 280, y: 140, r: 40, label: 'The top cabin changed colour' },
      { id: 'balloon-extra', x: 96, y: 192, r: 40, label: 'An extra balloon joined the bunch' },
      { id: 'clock-hands', x: 468, y: 168, r: 38, label: 'The tower clock struck a new hour' },
      { id: 'bunting-flag', x: 280, y: 252, r: 38, label: 'A bunting flag changed colour' },
      { id: 'carousel-saddle', x: 168, y: 432, r: 42, label: 'The carousel horse got a new saddle' },
      { id: 'ticket-star', x: 432, y: 378, r: 38, label: 'The ticket booth lost its star' },
      { id: 'firework', x: 110, y: 80, r: 42, label: 'A firework never burst' },
      { id: 'string-bulb', x: 430, y: 318, r: 36, label: 'A string light went out' },
      { id: 'hub-star', x: 280, y: 238, r: 36, label: 'The wheel hub lost its star' },
      { id: 'popcorn', x: 500, y: 445, r: 38, label: 'The popcorn turned pink' },
    ],
  },
];

export function levelById(id) {
  return LEVELS.find((level) => level.id === id) || LEVELS[0];
}
