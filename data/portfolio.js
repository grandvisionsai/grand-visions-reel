'use strict';

/**
 * Grand Visions — portfolio data.
 * All paths strictly relative (./assets/...) so the site works on any subpath.
 * Copy rule: plain, specific, first person. Only claims that are true.
 *
 * To add a piece: add an entry to `works`, put its web copy in assets/videos, a poster in assets/posters
 * and a short silent loop in assets/previews (tools/build-assets.ps1 makes all three).
 * `category` is one of the keys in `categories`. `highlights` lists the showreel in play order.
 * `field` is the section colour for highlights; `light: true` means it needs dark text.
 */
window.PORTFOLIO_DATA = {
  identity: {
    name: 'Grand Visions',
    email: 'grandvisionsai94@gmail.com',
    xUrl: 'https://x.com/GrandVisionsAI'
  },

  categories: [
    { key: 'cinema', label: 'Cinema' },
    { key: 'anime', label: 'Anime' },
    { key: '3d', label: '3D animation' },
    { key: 'reels', label: 'Reels & ads' }
  ],

  highlights: ['until-noon', 'beyond-the-path', 'the-archivist'],

  works: [
    /* ---------- Highlights ---------- */
    {
      id: 'until-noon',
      title: 'Until Noon',
      category: 'cinema',
      genre: 'Historical drama',
      length: '0:30',
      model: 'Wan 3.0',
      field: '#37444b',
      video: './assets/videos/brothers.mp4',
      poster: './assets/posters/brothers-wide.jpg',
      preview: './assets/previews/until-noon.mp4',
      logline: 'Two brothers in the mud before an execution. One is tied up. The other is offering him a way out.',
      quote: ['Give me one name and I can keep you alive until noon.', 'Do what they brought you here to do, brother.'],
      craft: 'One unbroken push-in, from a two-shot to a rain-streaked close-up. Low amber dawn light on wet chainmail and wool.',
      audio: 'Dialogue over wind, rain and ravens. No music.',
      aside: 'This one reached 15,900 views on X from an account with under 200 followers.',
      asideUrl: 'https://x.com/GrandVisionsAI/status/2087572254083203474'
    },
    {
      id: 'beyond-the-path',
      title: 'Beyond the Path',
      category: 'anime',
      genre: 'Episode 1',
      length: '1:34',
      model: '',
      field: '#c98a2b',
      light: true,
      video: './assets/videos/beyond-the-path.mp4',
      poster: './assets/posters/beyond-the-path.jpg',
      preview: './assets/previews/beyond-the-path.mp4',
      logline: 'A couple in a field of golden grass, a boy with a wooden sword, and a question about what lies beyond the path.',
      quote: ['What lies beyond that path…'],
      craft: 'Episode 1. Golden-hour light over a rice village and a field of tall grass, with English subtitles.',
      audio: ''
    },
    {
      id: 'the-archivist',
      title: 'The Archivist',
      category: 'cinema',
      genre: 'Science fiction',
      length: '2:30',
      model: '',
      field: '#0f1c33',
      video: './assets/videos/the-archivist.mp4',
      poster: './assets/posters/the-archivist.jpg',
      preview: './assets/previews/the-archivist.mp4',
      logline: 'A red thread on a child’s wrist, a farmhouse porch under the stars, and an astronaut holding what is left of Earth’s memory.',
      quote: [],
      craft: 'Moves from a dark cornfield and a lit porch to a spacecraft, a misty forest, the deep sea and a rainy train platform.',
      audio: ''
    },

    /* ---------- Cinema ---------- */
    {
      id: 'spite-warm-coat',
      title: 'Spite Is a Warm Coat',
      category: 'cinema',
      genre: 'Dark fantasy',
      length: '0:35',
      model: '',
      video: './assets/videos/silas.mp4',
      poster: './assets/posters/silas-wide.jpg',
      preview: './assets/previews/spite-warm-coat.mp4',
      logline: 'A son everyone gave up for dead walks back into the hall his mother has been ruling.',
      quote: ['It tried. But spite is a very warm coat.'],
      craft: 'Opens wide on a vaulted stone hall with iron braziers and red banners, then cuts to shallow-focus, moonlit portraits.',
      audio: 'Dialogue with stone-hall reverb, boots and a cane on flagstones.'
    },
    {
      id: 'the-call',
      title: 'The Call',
      category: 'cinema',
      genre: 'Thriller',
      length: '0:30',
      model: 'Wan',
      video: './assets/videos/detective.mp4',
      poster: './assets/posters/detective.jpg',
      preview: './assets/previews/the-call.mp4',
      logline: 'A detective is sure he has his man. The man barely moves. Then a phone rings and the room changes hands.',
      quote: [],
      craft: 'A locked, symmetrical two-shot at table height with a very slow push-in under one hard overhead light.',
      audio: 'Close foley: paper, breath, a flip phone on the table and one sharp ring at the end.'
    },
    {
      id: 'last-booth',
      title: 'Last Booth on Route 9',
      category: 'cinema',
      genre: 'Drama',
      length: '0:30',
      model: 'Wan',
      video: './assets/videos/diner.mp4',
      poster: './assets/posters/diner-wide.jpg',
      preview: './assets/previews/last-booth.mp4',
      logline: 'Two former lovers across a table in an all-night diner. He did not come back to be forgiven.',
      quote: ['Nothing. I came to give you someone to blame.'],
      craft: 'An unbroken push down the centre line. Red vinyl and warm lamps against a midnight parking lot.',
      audio: 'Quiet dialogue over late-night room tone. No music.'
    },
    {
      id: 'ashes-and-cinders',
      title: 'Ashes & Cinders',
      category: 'cinema',
      genre: 'Period drama',
      length: '0:30',
      model: '',
      video: './assets/videos/ronin.mp4',
      poster: './assets/posters/ronin-wide.jpg',
      preview: './assets/previews/ashes-and-cinders.mp4',
      logline: 'In a silent dojo, a ronin tells how his village burned and what he lost. Performed in Japanese, with English subtitles.',
      quote: ['…even my own child… they took them from me!'],
      craft: 'Plain shot and reverse shot. Soft overcast light through paper screens.',
      audio: 'A monologue that starts as a ragged whisper and ends as a scream.'
    },
    {
      id: 'noir-samurai',
      title: 'Noir Samurai',
      category: 'cinema',
      genre: 'Black and white',
      length: '0:34',
      video: './assets/videos/noir-samurai.mp4',
      poster: './assets/posters/noir-samurai.jpg',
      preview: './assets/previews/noir-samurai.mp4',
      logline: 'A black-and-white study in shoji-screen light, close faces and a drawn blade.'
    },
    {
      id: 'cat-and-master',
      title: 'The Cat and the Master',
      category: 'cinema',
      genre: 'Action comedy',
      length: '0:45',
      video: './assets/videos/cat-and-master.mp4',
      poster: './assets/posters/cat-and-master.jpg',
      preview: './assets/previews/cat-and-master.mp4',
      logline: 'A ginger cat squares up to an old kung fu master on a misty temple terrace.'
    },

    /* ---------- Anime ---------- */
    {
      id: 'the-envelope',
      title: 'The Envelope',
      category: 'anime',
      genre: 'Vertical drama',
      length: '2:36',
      vertical: true,
      video: './assets/videos/the-envelope.mp4',
      poster: './assets/posters/the-envelope.jpg',
      preview: './assets/previews/the-envelope.mp4',
      logline: 'A woman at her laptop, a phone call, a hospital bed, and an envelope with a photograph from the past.'
    },
    {
      id: 'rooftop-duel',
      title: 'Rooftop Duel',
      category: 'anime',
      genre: 'Action',
      length: '0:55',
      video: './assets/videos/rooftop-duel.mp4',
      poster: './assets/posters/rooftop-duel.jpg',
      preview: './assets/previews/rooftop-duel.mp4',
      logline: 'A braided fighter and an armoured opponent trade blows on a rain-wet rooftop above a neon city. English subtitles.'
    },
    {
      id: 'boardroom-gorilla',
      title: 'Boardroom Gorilla',
      category: 'anime',
      genre: 'Vertical comedy',
      length: '0:28',
      vertical: true,
      video: './assets/videos/boardroom-gorilla.mp4',
      poster: './assets/posters/boardroom-gorilla.jpg',
      preview: './assets/previews/boardroom-gorilla.mp4',
      logline: 'A gorilla in a suit walks into a meeting and takes the seat across from two very nervous office workers.'
    },
    {
      id: 'red-cloak',
      title: 'Red Cloak',
      category: 'anime',
      genre: 'Vertical romance',
      length: '0:15',
      vertical: true,
      video: './assets/videos/red-cloak.mp4',
      poster: './assets/posters/red-cloak.jpg',
      preview: './assets/previews/red-cloak.mp4',
      logline: 'A girl in a red cloak, a man with a letter and a sunset over the river.'
    },
    {
      id: 'village-market',
      title: 'Village Market',
      category: 'anime',
      genre: 'Period scene',
      length: '0:11',
      video: './assets/videos/village-market.mp4',
      poster: './assets/posters/village-market.jpg',
      preview: './assets/previews/village-market.mp4',
      logline: 'A busy market in an old Japanese village, from the rooftops down to a woman at a vegetable stall.'
    },

    /* ---------- 3D animation ---------- */
    {
      id: 'wedding-guest',
      title: 'The Wedding Guest',
      category: '3d',
      genre: 'Fantasy comedy',
      length: '0:21',
      video: './assets/videos/wedding-guest.mp4',
      poster: './assets/posters/wedding-guest.jpg',
      preview: './assets/previews/wedding-guest.mp4',
      logline: 'A tree giant turns up at a hillside wedding.'
    },
    {
      id: 'traffic-golem',
      title: 'Traffic Golem',
      category: '3d',
      genre: 'Monster',
      length: '0:20',
      video: './assets/videos/traffic-golem.mp4',
      poster: './assets/posters/traffic-golem.jpg',
      preview: './assets/previews/traffic-golem.mp4',
      logline: 'A stone giant stomps through gridlocked traffic towards a city at sunset.'
    },
    {
      id: 'dragon-hills',
      title: 'Dragon in the Hills',
      category: '3d',
      genre: 'Fantasy',
      length: '0:15',
      video: './assets/videos/dragon-hills.mp4',
      poster: './assets/posters/dragon-hills.jpg',
      preview: './assets/previews/dragon-hills.mp4',
      logline: 'A girl meets a grumpy dragon at the mouth of a cave in rolling green hills.'
    },
    {
      id: 'museum-tour',
      title: 'The Museum Tour',
      category: '3d',
      genre: 'Comedy',
      length: '0:15',
      video: './assets/videos/museum-tour.mp4',
      poster: './assets/posters/museum-tour.jpg',
      preview: './assets/previews/museum-tour.mp4',
      logline: 'A tour group in a candle-lit gallery, and a portrait that glares back.'
    },
    {
      id: 'the-spellbook',
      title: 'The Spellbook',
      category: '3d',
      genre: 'Fantasy comedy',
      length: '0:23',
      video: './assets/videos/the-spellbook.mp4',
      poster: './assets/posters/the-spellbook.jpg',
      preview: './assets/previews/the-spellbook.mp4',
      logline: 'An apprentice, a startled wizard, and a spellbook that lets something furry out.'
    },
    {
      id: 'graveyard-shift',
      title: 'Graveyard Shift',
      category: '3d',
      genre: 'Horror comedy',
      length: '0:15',
      video: './assets/videos/graveyard-shift.mp4',
      poster: './assets/posters/graveyard-shift.jpg',
      preview: './assets/previews/graveyard-shift.mp4',
      logline: 'A one-eyed gravedigger, a full moon, and a very large visitor.'
    },
    {
      id: 'sword-in-stone',
      title: 'Sword in the Stone',
      category: '3d',
      genre: 'Fantasy comedy',
      length: '0:15',
      video: './assets/videos/sword-in-stone.mp4',
      poster: './assets/posters/sword-in-stone.jpg',
      preview: './assets/previews/sword-in-stone.mp4',
      logline: 'A line of armoured knights, a glowing sword in a stone, and one very small challenger.'
    },
    {
      id: 'neon-hunter',
      title: 'Neon Hunter',
      category: '3d',
      genre: 'Sci-fi action',
      length: '0:15',
      video: './assets/videos/neon-hunter.mp4',
      poster: './assets/posters/neon-hunter.jpg',
      preview: './assets/previews/neon-hunter.mp4',
      logline: 'A silver-haired hunter faces a red-eyed creature in a rainy neon street.'
    },
    {
      id: 'night-market',
      title: 'Night Market',
      category: '3d',
      genre: 'Sci-fi action',
      length: '0:15',
      video: './assets/videos/night-market.mp4',
      poster: './assets/posters/night-market.jpg',
      preview: './assets/previews/night-market.mp4',
      logline: 'A silver-haired fighter stops for street food in a night market, until a mech shows up.'
    },

    /* ---------- Reels & ads ---------- */
    {
      id: 'worlds-collide',
      title: 'Worlds Collide',
      category: 'reels',
      genre: 'Showreel 2026',
      length: '1:15',
      video: './assets/videos/showreel.mp4',
      poster: './assets/posters/showreel.jpg',
      preview: './assets/previews/worlds-collide.mp4',
      logline: 'Seventy-five seconds of neon car work, anime fights, a dragon and a duel on a waterfall, cut to a trailer track with full sound design.',
      craft: 'Directed and edited by me. Made mostly with Seedance 2.5, with other models where they did a shot better.',
      audio: 'Vocal rock anthem, V8 engines, steel on steel, thunder risers and dragon fire.',
      chapters: [
        { seconds: 27, time: '0:27', label: 'Night drive' },
        { seconds: 39, time: '0:39', label: 'Anime fight' },
        { seconds: 55, time: '0:55', label: 'Dragon' },
        { seconds: 65, time: '1:05', label: 'Samurai' }
      ]
    },
    {
      id: 'commercial-reel',
      title: 'Commercial Reel',
      category: 'reels',
      genre: 'Brand and product',
      length: '1:15',
      video: './assets/videos/commercial-reel.mp4',
      poster: './assets/posters/commercial-reel.jpg',
      preview: './assets/previews/commercial-reel.mp4',
      logline: 'A run of product and brand spots: perfume, a watch, sneakers, a dance performance and an anime station scene.'
    }
  ],

  // Each video is stacked: finished shot on top, Blender blockout underneath.
  previs: {
    simple: {
      video: './assets/videos/previs-barebones-hd.mp4',
      poster: './assets/posters/previs-barebones-hd.jpg',
      caption: 'A flat disc for the dragon, a cylinder for the rider. The model keeps my camera and brings its own wings, weight and anatomy.'
    },
    detailed: {
      video: './assets/videos/previs-detailed-hd.mp4',
      poster: './assets/posters/previs-detailed-hd.jpg',
      caption: 'Same shot, modelled dragon. The model traced my geometry, the wings went stiff, and the extra Blender hours made it worse.'
    }
  }
};
