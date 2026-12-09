// ===== YOUR PROJECTS =====
// Each project gets its own page, opened by clicking its card (the address becomes index.html#<slug>).
// The slug must be unique and must not be one of: top, projects, contact, about.
//
// Fields (empty ones are simply hidden):
//   title, label (the "type", e.g. University project), year, role, tools
//   hero     big image at the top of the page (falls back to "cover")
//   details  list of paragraphs for "About the project"
//   video    YouTube video id (the part after /embed/ or v=)
//   embed    any https embed link, e.g. Vimeo 'https://player.vimeo.com/video/123456789' or Google Drive 'https://drive.google.com/file/d/FILE_ID/preview'
//   videoFile  a video you host yourself, e.g. 'assets/videos/my-video.mp4' (H.264 mp4). Optional poster: 'assets/x.jpg'
//   images   gallery: [{ src: 'assets/x.jpg', alt: '...', caption: 'optional', wide: true }]
//   link     { text: 'View live', url: 'https://...' }
//   summary  optional short intro paragraph shown above "details"
//   sections (add equal: true to make every image in the section the same 16:9 size; add layout: 'three' to a section for a 3-column row of portrait 3:4 photos)
//   sections case-study blocks (like the reference site): [{ label: 'problem', heading: 'Big statement', text: 'Paragraph(s)',
//              images: [{ src: 'assets/a.jpg', alt: '...', wide: true }, { src: 'assets/b.jpg', alt: '...' }] }, ...]
//   groups   inside a section: [{ title, credit, text, images }] for sub-blocks, plus after: [paragraphs] shown below them
//   credits  optional list of small thank-you / credit paragraphs at the end
const H = "assets/hutton/";
const im = (f, alt, caption, wide) => ({
  src: H + f + ".jpg",
  alt,
  caption,
  wide,
});
const ASSETS =
  "https://raw.githubusercontent.com/mydearestmy/kaitlyn-s-digital-canvas/main/src/assets/";

window.PROJECTS = [
  {
    slug: "memory-box",
    title: "Memory Box",
    label: "University project",
    cover: "assets/memorybox_cover.png",
    hero: ASSETS + "memory-box.png",
    year: "2024",
    role: "3D Designer",
    tools: "Blender",
    details: [
      "Memory Box is an interactive art exhibition based on modern media perceptions of memories and nostalgia, with concepts such as anemoia — nostalgia for a past you never experienced, a term coined in 2014 — and the re-imagined perceptions of liminal space into something almost horror-centric. With the concept of a “good old time” a constant throughout history, but now more prevalent than ever in a pessimistic modern world, it becomes a compelling theme to anchor a project on. We went in a psychological horror direction, and much like many absurd, abstract contemporary exhibitions, we wanted to present our concepts in a truly unexpected way.",
    ],
    video: "cNgciOb9ISM",
    images: [],
  },
  {
    slug: "photography",
    title: "Photography",
    label: "Personal",
    cover: ASSETS + "photograph.jpg",
    hero: ASSETS + "photograph.jpg",
    year: "2025",
    role: "Photographer",
    tools: "Sony A7III",
    details: [
      "A personal photography series capturing candid moments, quiet emotions, and the beauty found in everyday life. Each frame is an attempt to slow down and find meaning in the fleeting — light, shadow, and the spaces in between.",
    ],
    images: [
      "DSC07435",
      "DSC07455",
      "DSC07564",
      "DSC07801",
      "DSC07843",
      "DSC07847",
      "DSC07849",
      "DSC07889",
      "DSC07890",
      "DSC07891",
      "DSC07894",
      "DSC07975",
      "DSC07999",
      "DSC08049",
      "DSC08085",
      "DSC08105",
      "DSC08112",
      "DSC08129",
      "DSC08133",
      "DSC08147",
    ].map((n, i) => ({
      src: ASSETS + n + ".JPG",
      alt: "Photography " + (i + 1),
    })),
  },
  {
    slug: "a-glimpse-of-sydney",
    title: "A Glimpse of Sydney",
    label: "Personal",
    cover: "assets/glimpseofsydney_cover.png",
    hero: ASSETS + "glimpse-of-sydney.png",
    year: "2025",
    role: "Videographer & Editor",
    tools: "",
    details: [
      "A cinematography of Sydney through a personal lens — its harbour light, hidden laneways, and the quiet hum of urban life. This project documents the city not as a postcard, but as a living, breathing place full of texture and feeling.",
    ],
    video: "ELr02mXtqs4",
    images: [],
  },
  {
    slug: "compactd",
    title: "Compact’d",
    label: "Digital Media Major Project",
    cover: "assets/compactd_cover.png",
    year: "",
    role: "",
    tools: "",
    details: ["Write about the idea, your process and the outcome here."],
    images: [],
  },
  {
    slug: "huttons-paradox",
    title: "Hutton’s Paradox",
    label: "University Project",
    cover: "assets/huttonparadox_cover.png",
    hero: H + "hero.jpg",
    year: "2026",
    role: "Conceptual research & generative visuals",
    tools: "TouchDesigner, Blender, After Effects, AI motion",
    details: [
      "Hutton’s Paradox is the problematic idea that we can prove when we are dreaming, but can never truly prove we are awake. Using the “Immersive” theme, this video places the viewer directly inside a fragile, shifting reality.",
      "Inspired by Zhuangzi’s butterfly dream, it follows two parallel perspectives, the Sleeper and the Butterfly. Instead of physical bodies they appear as fields of light and floating particles. Solid landscapes slowly dissolve into dust and digital noise, leaving the audience with one final question: Who is dreaming whom?",
      "Made for a digital facade at Fed Square and built inside the official MAP (Melbourne Arts Precinct) screen template, so the composition, resolution and safe zones match the big screen.",
    ],
    video: "ujCs5SukmMw",
    sections: [
      {
        label: "problem",
        heading: "A reality you can’t verify",
        text: [
          "Eric Bond Hutton noticed that asking “Am I dreaming?” seemed to prove he was dreaming, until he realised he had asked the same question while awake. The test fails, and with it any reliable way to prove we are not dreaming right now.",
          "The story of Zhuangzi, who dreamed he was a butterfly and woke unsure whether he was a man dreaming of a butterfly or a butterfly dreaming of a man, makes the same point from an Eastern tradition. The goal was never to explain the paradox, but to make an audience feel it.",
        ],
        images: [
          im(
            "zhuangzi",
            "Zhuangzi’s butterfly dream",
            "Zhuangzi’s butterfly dream",
          ),
        ],
      },
      {
        label: "research",
        heading: "Reality made of particles",
        layout: "three",
        equal: true,
        text: [
          "Two existing works shaped the visual language of this project. They are separate pieces, and each approaches the idea from a different angle.",
        ],
        groups: [
          {
            title: "Homecoming",
            credit: "Haotian Zhang, Seojin Moon, Zin Nyein Aye",
            text: [
              "A short film that rebuilds Hong Kong from point-cloud scans of the city, following the journeys of three protagonists: a boar, a bat and a whale. Solid architecture becomes data, suggesting that physical space is constructed rather than fixed, and the shifting, non-human viewpoints destabilise the sense of reality.",
            ],
            images: [
              im("homecoming-1", "Homecoming, point cloud scene"),
              im("homecoming-2", "Homecoming, bridge"),
              im("homecoming-3", "Homecoming, station"),
            ],
          },
          {
            title: "Walking Through Cherry Blossoms",
            credit: "Benjamin Bardou",
            text: [
              "An artwork that begins with a serene, recognisable scene, a walk through blooming cherry blossoms, and gradually breaks it into chaotic particles and digital noise. The slow move from order to chaos becomes a visual metaphor for the instability of perception.",
            ],
            images: [
              im("cherry-1", "Walking Through Cherry Blossoms"),
              im("cherry-2", "Walking Through Cherry Blossoms, dissolving"),
            ],
          },
        ],
        after: [
          "Together, the two references suggested the approach for this project: turn solid environments into particles, and shift the viewer’s perception slowly over time.",
        ],
      },
      {
        label: "concept",
        heading: "The sleeper and the butterfly",
        text: [
          "The video follows two entities that share one space as fields of light, waves and particles rather than bodies. It is told in first person, so the viewer can never step outside the dream to check it.",
          "A strict palette of neon red (#FD2625), cobalt blue (#0733FF) and deep blue (#0303A2) on black, run through the same tritone treatment in After Effects, gives every scene a single visual language.",
        ],
        images: [
          im("moodboard", "Moodboard", "Moodboard", true),
          im("palette", "Colour palette", "Colour palette", true),
        ],
      },
      {
        label: "process",
        heading: "Building it in layers",
        text: [
          "Environments and motion start in TouchDesigner (particle systems, point clouds and L-system plants) and Blender (butterfly particle systems, a 3D city and a tunnel). Everything is then composited in After Effects, stacking glow, grain and RGB splitting before a final colour grade. AI-generated motion, based on real movement, gave the characters smoother, more fluid animation.",
        ],
        images: [
          im(
            "td-plants",
            "TouchDesigner generative plants",
            "TouchDesigner: generative plants",
          ),
          im(
            "td-butterfly",
            "TouchDesigner butterfly network",
            "TouchDesigner: butterfly",
          ),
          im(
            "td-tree",
            "TouchDesigner L-system tree",
            "TouchDesigner: L-system tree",
          ),
          im(
            "blender-particles",
            "Blender butterfly particle system",
            "Blender: butterfly particle system",
          ),
          im("blender-city", "Blender 3D city", "Blender: 3D city"),
          im(
            "ae-city",
            "After Effects city composite",
            "After Effects: compositing the city",
          ),
          im(
            "blender-tunnel",
            "Blender tunnel animation",
            "Blender: tunnel animation",
          ),
          im(
            "blender-figure",
            "Blender figure animation",
            "Blender: figure animation",
          ),
        ],
      },
      {
        label: "iteration",
        heading: "Three rounds, one visual language",
        text: [
          "The first prototype had strong individual scenes, but each looked like it belonged to a different project, and the black gaps between scenes broke the immersion.",
          "The second round committed to the strict palette, layered every scene and added new scenes to finish the story. The city scene still felt out of place and some transitions were abrupt.",
          "For the final video, more scenes and layers were added, transitions were smoothed, and the city returned as a rotating, upside-down environment that stays part of the dream.",
        ],
        images: [
          im("proto1-a", "First prototype scene", "First prototype"),
          im("proto1-b", "First prototype scene", "First prototype"),
          im("proto1-c", "First prototype scene", "First prototype"),
          im("proto1-d", "First prototype scene", "First prototype"),
          im(
            "proto2-butterfly",
            "Second prototype butterfly",
            "Second prototype",
          ),
          im(
            "proto2-city",
            "Second prototype city",
            "Second prototype: the city that didn’t fit",
          ),
          im("final-city", "Final city scene", "Final: the city, reworked"),
          im("final-tunnel", "Final tunnel scene", "Final: tunnel"),
        ],
      },
      {
        label: "final scenes",
        heading: "Final scenes",
        equal: true,
        images: [
          im("final-12", "Blue butterfly"),
          im("final-01", "Final scene"),
          im("final-02", "Final scene"),
          im("final-03", "Eye"),
          im("final-04", "Final scene"),
          im("final-05", "Final scene"),
          im("final-06", "Final scene"),
          im("final-07", "Final scene"),
          im("final-08", "Final scene"),
          im("final-09", "Final scene"),
          im("final-10", "Final scene"),
          im("final-11", "Final scene"),
        ],
      },
      {
        label: "screening",
        heading: "Screening at Federation Square, Melbourne",
        images: [
          im(
            "screening-1",
            "Hutton’s Paradox screening at Federation Square, Melbourne",
          ),
          im(
            "screening-2",
            "Hutton’s Paradox screening at Federation Square, Melbourne",
          ),
          im(
            "screening-3",
            "Hutton’s Paradox screening at Federation Square, Melbourne",
          ),
        ],
      },
    ],
    credits: [
      "Group project with Thai Thuc Minh Huyen, for Digital Facades at the School of Communication & Design, RMIT University.",
      "Roles: Kaitlyn — conceptual research, generative visuals (TouchDesigner, AI motion). Minh Huyen — conceptual research, compositing.",
      "Sources: Hutton’s Paradox (Paradox Parkway); The Butterfly Dream (The Philosophy Foundation); Homecoming (UABB 2025 Hong Kong); Walking Through Cherry Blossoms (Benjamin Bardou, ArtStation).",
    ],
  },
];
