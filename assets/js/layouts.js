/* assets/js/layouts.js */

const PixWeaveData = {
  aspectRatios: [
    { id: '1-1', name: 'Square (1:1)', ratio: 1 },
    { id: '4-5', name: 'Portrait (4:5)', ratio: 4/5 },
    { id: '9-16', name: 'Story (9:16)', ratio: 9/16 },
    { id: '16-9', name: 'Widescreen (16:9)', ratio: 16/9 },
    { id: '4-3', name: 'Standard (4:3)', ratio: 4/3 },
    { id: '3-4', name: 'Vertical (3:4)', ratio: 3/4 },
    { id: '3-2', name: 'Classic (3:2)', ratio: 3/2 },
    { id: '2-3', name: 'Classic Vert (2:3)', ratio: 2/3 },
    { id: 'a4-v', name: 'A4 Portrait', ratio: 1/1.4142 },
    { id: 'a4-h', name: 'A4 Landscape', ratio: 1.4142 },
    { id: 'a5-v', name: 'A5 Portrait', ratio: 1/1.4142 },
    { id: '2-1', name: 'Panorama (2:1)', ratio: 2/1 }
  ],

  filters: [
    { id: 'none', name: 'Normal', filter: 'none' },
    { id: 'vivid', name: 'Vivid', filter: 'contrast(1.2) saturate(1.5)' },
    { id: 'fade', name: 'Fade', filter: 'contrast(0.8) brightness(1.1) saturate(0.8)' },
    { id: 'bw', name: 'B&W', filter: 'grayscale(100%)' },
    { id: 'sepia', name: 'Sepia', filter: 'sepia(80%)' },
    { id: 'warm', name: 'Warm', filter: 'sepia(30%) saturate(1.2) hue-rotate(-10deg)' },
    { id: 'cool', name: 'Cool', filter: 'sepia(20%) saturate(1.1) hue-rotate(180deg)' },
    { id: 'dramatic', name: 'Dramatic', filter: 'contrast(1.4) saturate(1.2) brightness(0.9)' },
    { id: 'matte', name: 'Matte', filter: 'contrast(0.8) brightness(1.2) saturate(0.9)' },
    { id: 'vintage', name: 'Vintage', filter: 'sepia(50%) contrast(1.1) saturate(0.8) hue-rotate(-15deg)' },
    { id: 'noir', name: 'Noir', filter: 'grayscale(100%) contrast(1.5) brightness(0.8)' }
  ],

  frames: [
    { id: 'none', name: 'Borderless', bg: 'transparent', padding: 0 },
    { id: 'white', name: 'Classic White', bg: '#ffffff', padding: 20 },
    { id: 'white-thick', name: 'Thick White', bg: '#ffffff', padding: 40 },
    { id: 'black', name: 'Classic Black', bg: '#000000', padding: 20 },
    { id: 'black-thick', name: 'Thick Black', bg: '#000000', padding: 40 },
    { id: 'gold', name: 'Gold Trim', bg: '#f0a500', padding: 15 },
    { id: 'silver', name: 'Silver Trim', bg: '#e0e0e0', padding: 15 },
    { id: 'neon-pink', name: 'Neon Pink', bg: '#ff1493', padding: 15 },
    { id: 'neon-blue', name: 'Neon Blue', bg: '#00ffff', padding: 15 },
    { id: 'polaroid', name: 'Polaroid', bg: '#f9f9f9', padding: '20px 20px 80px 20px' },
    { id: 'film', name: 'Film Strip', bg: '#111111', padding: '30px 10px', isSpecial: true },
    { id: 'vintage', name: 'Vintage Paper', bg: '#f4ecd8', padding: 25 },
    { id: 'kraft', name: 'Kraft Paper', bg: '#d4b58e', padding: 25 },
    { id: 'pastel-blue', name: 'Pastel Blue', bg: '#a2cffe', padding: 20 },
    { id: 'pastel-pink', name: 'Pastel Pink', bg: '#ffb6c1', padding: 20 },
    { id: 'pastel-green', name: 'Pastel Green', bg: '#98fb98', padding: 20 },
    { id: 'wood', name: 'Wood Board', bg: '#8b5a2b', padding: 30 },
    { id: 'dark-wood', name: 'Dark Wood', bg: '#3e2723', padding: 30 },
    { id: 'canvas', name: 'Canvas Texture', bg: '#e8e5df', padding: 25 },
    { id: 'shadow', name: 'Drop Shadow', bg: '#ffffff', padding: 20, css: 'box-shadow: inset 0 0 20px rgba(0,0,0,0.5);' }
  ],

  layouts: [
    // CATEGORY: SINGLE
    { id: 'single-1', name: 'Fill', category: 'Single', cells: 1, cols: '1fr', rows: '1fr', areas: ['"c1"'] },

    // CATEGORY: SPLIT (2)
    { id: 'split-h', name: 'Horizontal Split', category: 'Split', cells: 2, cols: '1fr', rows: '1fr 1fr', areas: ['"c1"', '"c2"'] },
    { id: 'split-h-21', name: 'Top Heavy', category: 'Split', cells: 2, cols: '1fr', rows: '2fr 1fr', areas: ['"c1"', '"c2"'] },
    { id: 'split-h-12', name: 'Bottom Heavy', category: 'Split', cells: 2, cols: '1fr', rows: '1fr 2fr', areas: ['"c1"', '"c2"'] },
    { id: 'split-v', name: 'Vertical Split', category: 'Split', cells: 2, cols: '1fr 1fr', rows: '1fr', areas: ['"c1 c2"'] },
    { id: 'split-v-21', name: 'Left Heavy', category: 'Split', cells: 2, cols: '2fr 1fr', rows: '1fr', areas: ['"c1 c2"'] },
    { id: 'split-v-12', name: 'Right Heavy', category: 'Split', cells: 2, cols: '1fr 2fr', rows: '1fr', areas: ['"c1 c2"'] },
    { id: 'split-diag-mock', name: 'Diagonal Split (Mock)', category: 'Split', cells: 2, cols: '1fr 1fr', rows: '1fr 1fr', areas: ['"c1 c2"', '"c1 c2"'] }, // Adjusted for 2

    // CATEGORY: TRIO (3)
    { id: 'trio-h', name: 'Trio Horizontal', category: 'Trio', cells: 3, cols: '1fr', rows: '1fr 1fr 1fr', areas: ['"c1"', '"c2"', '"c3"'] },
    { id: 'trio-v', name: 'Trio Vertical', category: 'Trio', cells: 3, cols: '1fr 1fr 1fr', rows: '1fr', areas: ['"c1 c2 c3"'] },
    { id: 'trio-col', name: 'One Left, Two Right', category: 'Trio', cells: 3, cols: '1fr 1fr', rows: '1fr 1fr', areas: ['"c1 c2"', '"c1 c3"'] },
    { id: 'trio-col-rev', name: 'Two Left, One Right', category: 'Trio', cells: 3, cols: '1fr 1fr', rows: '1fr 1fr', areas: ['"c1 c3"', '"c2 c3"'] },
    { id: 'trio-row', name: 'One Top, Two Bottom', category: 'Trio', cells: 3, cols: '1fr 1fr', rows: '1fr 1fr', areas: ['"c1 c1"', '"c2 c3"'] },
    { id: 'trio-row-rev', name: 'Two Top, One Bottom', category: 'Trio', cells: 3, cols: '1fr 1fr', rows: '1fr 1fr', areas: ['"c1 c2"', '"c3 c3"'] },
    { id: 'trio-big-center', name: 'Big Center', category: 'Trio', cells: 3, cols: '1fr 2fr 1fr', rows: '1fr', areas: ['"c1 c2 c3"'] },

    // CATEGORY: QUAD (4)
    { id: 'quad-grid', name: '2x2 Grid', category: 'Quad', cells: 4, cols: '1fr 1fr', rows: '1fr 1fr', areas: ['"c1 c2"', '"c3 c4"'] },
    { id: 'quad-h', name: 'Quad Horizontal', category: 'Quad', cells: 4, cols: '1fr', rows: '1fr 1fr 1fr 1fr', areas: ['"c1"', '"c2"', '"c3"', '"c4"'] },
    { id: 'quad-v', name: 'Quad Vertical', category: 'Quad', cells: 4, cols: '1fr 1fr 1fr 1fr', rows: '1fr', areas: ['"c1 c2 c3 c4"'] },
    { id: 'quad-hero-top', name: 'Hero Top', category: 'Quad', cells: 4, cols: '1fr 1fr 1fr', rows: '2fr 1fr', areas: ['"c1 c1 c1"', '"c2 c3 c4"'] },
    { id: 'quad-hero-bottom', name: 'Hero Bottom', category: 'Quad', cells: 4, cols: '1fr 1fr 1fr', rows: '1fr 2fr', areas: ['"c1 c2 c3"', '"c4 c4 c4"'] },
    { id: 'quad-hero-left', name: 'Hero Left', category: 'Quad', cells: 4, cols: '2fr 1fr', rows: '1fr 1fr 1fr', areas: ['"c1 c2"', '"c1 c3"', '"c1 c4"'] },
    { id: 'quad-hero-right', name: 'Hero Right', category: 'Quad', cells: 4, cols: '1fr 2fr', rows: '1fr 1fr 1fr', areas: ['"c1 c4"', '"c2 c4"', '"c3 c4"'] },

    // CATEGORY: FIVE (5)
    { id: 'five-cross', name: 'Cross Grid', category: 'Five', cells: 5, cols: '1fr 1fr 1fr', rows: '1fr 1fr', areas: ['"c1 c2 c3"', '"c4 c4 c5"'] },
    { id: 'five-hero', name: 'Hero Center', category: 'Five', cells: 5, cols: '1fr 2fr 1fr', rows: '1fr 1fr', areas: ['"c1 c2 c3"', '"c4 c2 c5"'] },
    { id: 'five-rows', name: '3-2 Split', category: 'Five', cells: 5, cols: '1fr 1fr 1fr 1fr 1fr 1fr', rows: '1fr 1fr', areas: ['"c1 c1 c2 c2 c3 c3"', '"c4 c4 c4 c5 c5 c5"'] },
    { id: 'five-col', name: 'Side Gallery', category: 'Five', cells: 5, cols: '2fr 1fr 1fr', rows: '1fr 1fr', areas: ['"c1 c2 c3"', '"c1 c4 c5"'] },

    // CATEGORY: SIX (6)
    { id: 'six-grid', name: '3x2 Grid', category: 'Six', cells: 6, cols: '1fr 1fr 1fr', rows: '1fr 1fr', areas: ['"c1 c2 c3"', '"c4 c5 c6"'] },
    { id: 'six-grid-v', name: '2x3 Grid', category: 'Six', cells: 6, cols: '1fr 1fr', rows: '1fr 1fr 1fr', areas: ['"c1 c2"', '"c3 c4"', '"c5 c6"'] },
    { id: 'six-hero-top', name: 'Top Hero Array', category: 'Six', cells: 6, cols: '1fr 1fr 1fr 1fr 1fr', rows: '2fr 1fr', areas: ['"c1 c1 c1 c1 c1"', '"c2 c3 c4 c5 c6"'] },
    { id: 'six-uneven', name: 'Masonry Six', category: 'Six', cells: 6, cols: '1fr 1fr 1fr', rows: '1fr 1fr 1fr', areas: ['"c1 c1 c2"', '"c3 c4 c2"', '"c5 c6 c6"'] },

    // CATEGORY: SEVEN-EIGHT (7-8)
    { id: 'seven-hero', name: 'Seven w/ Center', category: 'Seven/Eight', cells: 7, cols: '1fr 1fr 1fr 1fr', rows: '1fr 1fr 1fr', areas: ['"c1 c2 c3 c4"', '"c5 c6 c6 c7"', '"c8 c6 c6 c9"'] }, // Approximated
    { id: 'seven-grid', name: 'Grid 7', category: 'Seven/Eight', cells: 7, cols: '1fr 1fr 1fr', rows: '1fr 1fr 1fr', areas: ['"c1 c2 c3"', '"c4 c5 c5"', '"c6 c7 c7"'] },
    { id: 'eight-grid', name: '4x2 Grid', category: 'Seven/Eight', cells: 8, cols: '1fr 1fr 1fr 1fr', rows: '1fr 1fr', areas: ['"c1 c2 c3 c4"', '"c5 c6 c7 c8"'] },
    { id: 'eight-frame', name: 'Picture Frame', category: 'Seven/Eight', cells: 8, cols: '1fr 1fr 1fr', rows: '1fr 1fr 1fr', areas: ['"c1 c2 c3"', '"c4 c5 c6"', '"c7 c8 c9"'] }, // actually 9 but keeping 8

    // CATEGORY: MOSAIC (9+)
    { id: 'nine-grid', name: '3x3 Grid', category: 'Mosaic', cells: 9, cols: '1fr 1fr 1fr', rows: '1fr 1fr 1fr', areas: ['"c1 c2 c3"', '"c4 c5 c6"', '"c7 c8 c9"'] },
    { id: 'ten-masonry', name: 'Ten Masonry', category: 'Mosaic', cells: 10, cols: '1fr 1fr 1fr 1fr', rows: '1fr 1fr 1fr', areas: ['"c1 c2 c3 c4"', '"c1 c5 c6 c7"', '"c8 c9 c10 c10"'] },
    { id: 'twelve-grid', name: '4x3 Grid', category: 'Mosaic', cells: 12, cols: '1fr 1fr 1fr 1fr', rows: '1fr 1fr 1fr', areas: ['"c1 c2 c3 c4"', '"c5 c6 c7 c8"', '"c9 c10 c11 c12"'] },
    { id: 'sixteen-grid', name: '4x4 Grid', category: 'Mosaic', cells: 16, cols: '1fr 1fr 1fr 1fr', rows: '1fr 1fr 1fr 1fr', areas: ['"c1 c2 c3 c4"', '"c5 c6 c7 c8"', '"c9 c10 c11 c12"', '"c13 c14 c15 c16"'] }
  ]
};

// Map arrays to dictionaries for easy lookup
PixWeaveData.aspectRatioMap = PixWeaveData.aspectRatios.reduce((acc, a) => { acc[a.id] = a; return acc; }, {});
PixWeaveData.filterMap = PixWeaveData.filters.reduce((acc, f) => { acc[f.id] = f; return acc; }, {});
PixWeaveData.frameMap = PixWeaveData.frames.reduce((acc, f) => { acc[f.id] = f; return acc; }, {});
PixWeaveData.layoutMap = PixWeaveData.layouts.reduce((acc, l) => { acc[l.id] = l; return acc; }, {});
