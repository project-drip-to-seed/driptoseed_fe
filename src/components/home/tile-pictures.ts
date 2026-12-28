// A picture in a tile, placed as in the design: a box of w × h px, centred in the tile and moved `dy` px down (or put
// `top` px from the tile's top), with the photo filling it. `zoom` is for a photo that is taller than its box.
export type TileImage = {
  src: string;
  w: number | string;
  h: number;
  dy?: number;
  top?: number;
  position?: string;
  fill?: boolean; // the whole photo, squeezed into the box (the design does this for one)
  zoom?: { h: number; top: number };
  border?: string;
  height?: number;
  // On phones the tiles have other shapes, so the photo simply fills its tile; this is the part kept in view (object-position).
  phone?: string;
};

// The pictures Figma uses, by name, so pages only choose which.
export const tilePictures = {
  cafe: {
    src: "/media/cta/cafe.webp",
    w: 252,
    h: 237,
    dy: 21.61,
    fill: true,
    border: "border-[#D59EFB]",
    phone: "50% 8%",
  },
  atHome: { src: "/media/cta/at-home.webp", w: 264, h: 300, dy: 53.11, phone: "50% 32%" },
  outdoors: { src: "/media/cta/outdoors.webp", w: 250, h: 400, dy: -0.39, phone: "50% 40%" },
  postProduction: {
    src: "/media/cta/post-production.webp",
    w: 300,
    h: 400,
    dy: -0.19,
    zoom: { h: 133.33, top: -4.01 },
    phone: "45% 50%",
  },
  earnings: {
    src: "/media/cta/editor-earnings.webp",
    w: 248,
    h: 441,
    top: -58.19,
    phone: "60% 0%",
  },
  editing: {
    src: "/media/cta/editing-process.webp",
    w: 257,
    h: 260,
    top: -0.19,
    zoom: { h: 175.73, top: -27.65 },
    height: 145,
    phone: "50% 22%",
  },
} satisfies Record<string, TileImage>;

// The About page's own pictures: the same photos in other boxes.
export const aboutPictures = {
  review: { src: "/media/cta/cafe-editor.webp", w: 448, h: 523, top: -4 },
  creator: {
    src: "/media/cta/outdoors.webp",
    w: 480,
    h: 400,
    dy: 91,
    zoom: { h: 213.33, top: -35.16 },
    phone: "50% 22%",
  },
  editor: {
    src: "/media/cta/post-production.webp",
    w: 480,
    h: 640,
    dy: -183.67,
    zoom: { h: 133.33, top: -4.01 },
    phone: "50% 25%",
  },
} satisfies Record<string, TileImage>;
