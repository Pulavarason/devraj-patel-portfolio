// EDIT ME: gallery categories and their photographs.
// Remove a category (or set visible: false) if it is not part of your work.
export type Shot = { file: string; caption: string };
export type Category = {
  slug: string;
  title: string;
  line: string;
  cover: string;
  visible: boolean;
  shots: Shot[];
};

// Captions describe the placeholder images only. Replace them with your own.
const s = (n: number, caption: string): Shot => ({ file: `p${n}.jpg`, caption });

const all: Category[] = [
  {
    slug: "portraits", title: "Portraits", line: "A face, held long enough to be seen.",
    cover: "p577.jpg", visible: true,
    shots: [s(577, "Half light"), s(181, "Morning window"), s(578, "Behind the blue door"), s(398, "Lines of a life"),
      s(352, "Holding the lamp"), s(589, "Stone and wool"), s(2, "Under the fluorescent cross"), s(525, "Grey sky, steady eyes")],
  },
  {
    slug: "fashion", title: "Fashion", line: "Cloth, posture and the space around them.",
    cover: "p136.jpg", visible: true,
    shots: [s(136, "Green and saffron"), s(98, "Modernist"), s(523, "Crossing"), s(334, "Glass curve"),
      s(152, "Denim against sky"), s(597, "Last sun in the grass"), s(456, "Linen curtain")],
  },
  {
    slug: "weddings", title: "Weddings", line: "The quiet moments between the loud ones.",
    cover: "p138.jpg", visible: true,
    shots: [s(138, "Under the string lights"), s(545, "Veil in the garden"), s(579, "Two hands, one heart"),
      s(303, "Gathered flowers"), s(624, "Wrapped tulips")],
  },
  {
    slug: "travel", title: "Travel", line: "Places as they are when nobody is posing them.",
    cover: "p446.jpg", visible: true,
    shots: [s(446, "The net, at first light"), s(489, "Moorings"), s(236, "Narrow water"), s(185, "Cliff town"),
      s(402, "Harvest on the slope"), s(539, "Tram in snowfall"), s(485, "Lantern street"), s(238, "Bow toward the peaks"),
      s(604, "Where dunes meet sea"), s(591, "Creek crossing"), s(341, "Old arches")],
  },
  {
    slug: "lifestyle", title: "Lifestyle", line: "Ordinary hours, noticed.",
    cover: "p517.jpg", visible: true,
    shots: [s(517, "Autumn, both hands"), s(101, "Warm room"), s(295, "A chapter by the water"), s(384, "At the doorway"),
      s(193, "Golden railing"), s(131, "Market colour"), s(518, "Riding into the light")],
  },
  {
    slug: "commercial", title: "Commercial", line: "Objects given the attention of a portrait.",
    cover: "p50.jpg", visible: true,
    shots: [s(50, "Leather on indigo"), s(371, "Black coffee"), s(178, "Twin lenses"), s(83, "Dashboard, warm"),
      s(234, "Table setting"), s(609, "Bowl of blue"), s(213, "Stacked cases"), s(205, "Interior lines")],
  },
  {
    slug: "creative", title: "Creative Photography", line: "Experiments with scale, shadow and point of view.",
    cover: "p449.jpg", visible: true,
    shots: [s(449, "Weightless"), s(632, "Backlit"), s(251, "Under the arch"), s(137, "Night ascent"), s(549, "Rhythm"),
      s(469, "Carved light"), s(612, "Blue arc"), s(176, "Vertical"), s(400, "Crossing the moon"), s(289, "Adrift"),
      s(105, "Slow fire"), s(540, "Two riders, one river"), s(488, "Spectrum")],
  },
];

export const categories = all.filter((c) => c.visible);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
