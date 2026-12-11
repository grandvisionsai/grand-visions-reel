'use strict';

/**
 * Grand Visions — portfolio data.
 * All paths strictly relative (./assets/...) so the site works on any subpath.
 * Copy rule: plain, specific, first person. Only claims that are true.
 */
window.PORTFOLIO_DATA = {
  identity: {
    name: 'Grand Visions',
    email: 'grandvisionsai94@gmail.com',
    xUrl: 'https://x.com/GrandVisionsAI'
  },

  showreel: {
    title: 'Showreel 2026',
    meta: '1:15, 1080p, sound on',
    description: 'Seventy-five seconds of neon car work, anime fights, a dragon and a duel on a waterfall, cut to a trailer track with full sound design.',
    craft: 'Directed and edited by me. Made mostly with Seedance 2.5, with other models where they did a shot better.',
    audio: 'Vocal rock anthem, V8 engines, steel on steel, thunder risers and dragon fire.',
    video: './assets/videos/showreel.mp4',
    poster: './assets/posters/showreel.jpg',
    chapters: [
      { seconds: 27, time: '0:27', label: 'Night drive', poster: './assets/posters/showreel-cyberpunk.jpg' },
      { seconds: 39, time: '0:39', label: 'Anime fight', poster: './assets/posters/showreel-anime.jpg' },
      { seconds: 55, time: '0:55', label: 'Dragon', poster: './assets/posters/showreel-dragon.jpg' },
      { seconds: 65, time: '1:05', label: 'Samurai', poster: './assets/posters/showreel.jpg' }
    ]
  },

  // `field` is the section colour, picked from each film's own grade.
  // `light: true` means the field is pale and needs dark text.
  films: [
    {
      id: 'until-noon',
      title: 'Until Noon',
      genre: 'Historical drama',
      length: '0:30',
      model: 'Wan 3.0',
      field: '#37444b',
      video: './assets/videos/brothers.mp4',
      poster: './assets/posters/brothers-wide.jpg',
      logline: 'Two brothers in the mud before an execution. One is tied up. The other is offering him a way out.',
      quote: ['Give me one name and I can keep you alive until noon.', 'Do what they brought you here to do, brother.'],
      craft: 'One unbroken push-in, from a two-shot to a rain-streaked close-up. Low amber dawn light on wet chainmail and wool.',
      audio: 'Dialogue over wind, rain and ravens. No music.',
      aside: 'This one reached 15,900 views on X from a 155-follower account.',
      asideUrl: 'https://x.com/GrandVisionsAI/status/2087572254083203474'
    },
    {
      id: 'spite-warm-coat',
      title: 'Spite Is a Warm Coat',
      genre: 'Dark fantasy',
      length: '0:35',
      model: '',
      field: '#131d36',
      video: './assets/videos/silas.mp4',
      poster: './assets/posters/silas-wide.jpg',
      logline: 'A son everyone gave up for dead walks back into the hall his mother has been ruling.',
      quote: ['It tried. But spite is a very warm coat.'],
      craft: 'Opens wide on a vaulted stone hall with iron braziers and red banners, then cuts to shallow-focus, moonlit portraits.',
      audio: 'Dialogue with stone-hall reverb, boots and a cane on flagstones.'
    },
    {
      id: 'the-call',
      title: 'The Call',
      genre: 'Thriller',
      length: '0:30',
      model: 'Wan',
      field: '#12282a',
      video: './assets/videos/detective.mp4',
      poster: './assets/posters/detective.jpg',
      logline: 'A detective is sure he has his man. The man barely moves. Then a phone rings and the room changes hands.',
      quote: [],
      craft: 'A locked, symmetrical two-shot at table height with a very slow push-in under one hard overhead light.',
      audio: 'Close foley: paper, breath, a flip phone on the table and one sharp ring at the end.'
    },
    {
      id: 'last-booth',
      title: 'Last Booth on Route 9',
      genre: 'Drama',
      length: '0:30',
      model: 'Wan',
      field: '#6c1d16',
      video: './assets/videos/diner.mp4',
      poster: './assets/posters/diner-wide.jpg',
      logline: 'Two former lovers across a table in an all-night diner. He did not come back to be forgiven.',
      quote: ['Nothing. I came to give you someone to blame.'],
      craft: 'An unbroken push down the centre line. Red vinyl and warm lamps against a midnight parking lot.',
      audio: 'Quiet dialogue over late-night room tone. No music.'
    },
    {
      id: 'ashes-and-cinders',
      title: 'Ashes & Cinders',
      genre: 'Period drama',
      length: '0:30',
      model: '',
      field: '#cbbfa9',
      light: true,
      video: './assets/videos/ronin.mp4',
      poster: './assets/posters/ronin-wide.jpg',
      logline: 'In a silent dojo, a ronin tells how his village burned and what he lost. Performed in Japanese, with English subtitles.',
      quote: ['…even my own child… they took them from me!'],
      craft: 'Plain shot and reverse shot. Soft overcast light through paper screens.',
      audio: 'A monologue that starts as a ragged whisper and ends as a scream.'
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
