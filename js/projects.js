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
//   groups   inside a section: [{ tag, title, credit, text, images, layout, ratio }] for sub-blocks, plus after: [paragraphs] shown below them
//   ratio    on a section or group with equal: true, e.g. '4/3', '1/1' (default '16/9')
//   credits  optional list of small thank-you / credit paragraphs at the end
const H = "assets/hutton/";
const im = (f, alt, caption, wide) => ({
  src: H + f + ".jpg",
  alt,
  caption,
  wide,
});
const MB = "assets/memorybox/";
const mi = (f, alt, caption) => ({ src: MB + f + ".jpg", alt, caption });
const ASSETS =
  "https://raw.githubusercontent.com/mydearestmy/kaitlyn-s-digital-canvas/main/src/assets/";

window.PROJECTS = [
  {
    slug: "memory-box",
    title: "Memory Box",
    label: "University project",
    cover: "assets/memorybox_cover.png",
    hero: MB + "hero.jpg",
    year: "2024",
    role: "3D Designer",
    tools: "",
    details: [
      "Memory Box is an interactive art exhibition based on modern media perceptions of memories and nostalgia, with concepts such as anemoia — nostalgia for a past you never experienced, a term coined in 2014 — and the re-imagined perceptions of liminal space into something almost horror-centric. With the concept of a “good old time” a constant throughout history, but now more prevalent than ever in a pessimistic modern world, it becomes a compelling theme to anchor a project on. We went in a psychological horror direction, and much like many absurd, abstract contemporary exhibitions, we wanted to present our concepts in a truly unexpected way.",
      "Opening on 24 May 2024 in Ho Chi Minh City, Memory Box was imagined as four connected installations, promoted by a website covering the programme, location, tickets and a small merchandise store.",
    ],
    video: "cNgciOb9ISM",
    sections: [
      {
        label: "research",
        heading: "What makes a memory feel real",
        layout: "three",
        equal: true,
        ratio: "4/3",
        text: [
          "Before designing anything, the team researched the objects and spaces that trigger nostalgia: the toys we outgrow, the liminal places that feel familiar but unreal, and the small keepsakes people store in memory boxes.",
        ],
        groups: [
          {
            tag: "Research",
            title: "Build-A-Bear",
            text: [
              "Childhood toys hold emotional connections, offer comfort and reassurance, and keep a thread to our past selves. That became the starting point for building a version of yourself out of mismatched parts.",
            ],
            images: [
              mi("bab-1", "Plush toys"),
              mi("bab-2", "Collection of stuffed animals"),
              mi("bab-3", "Plush toys"),
            ],
          },
          {
            tag: "Research",
            title: "Liminal space",
            text: [
              "A liminal space is a transitional place that feels uncomfortable because it is both familiar and absent. Emptiness, repetition and odd placement make it feel frozen in a time you can’t return to, which is the mood the team wanted.",
            ],
            images: [
              mi("liminal-1", "Empty hotel corridor"),
              mi("liminal-2", "Empty room with chairs"),
              mi("liminal-3", "Empty corridor"),
            ],
          },
          {
            tag: "Research",
            title: "Buy back childhood",
            text: [
              "A typewriter, troll dolls and a Polaroid SX-70 stood in for objects many people grew up around. They suggested a marketplace where visitors can buy back what they thought they had lost.",
            ],
            images: [
              mi("buyback-1", "Red typewriter"),
              mi("buyback-2", "Troll dolls"),
              mi("buyback-3", "Polaroid SX-70 camera"),
            ],
          },
          {
            tag: "Research",
            title: "Memory boxes",
            text: [
              "Memory boxes gather objects around a theme without explaining them, prompting reminiscence and conversation, especially with older people. This inspired the exhibition’s final collective box.",
            ],
            images: [
              mi("memboxes-1", "Box of keepsakes"),
              mi("memboxes-2", "Commemorative mug"),
              mi("memboxes-3", "Clothespin dolls"),
            ],
          },
        ],
      },
      {
        label: "moodboard",
        heading: "Dark, nostalgic, a little uncanny",
        text: [
          "The look is dark and uncanny: a horror-leaning art style in black and white with a single pop of red, and a modern layout that nods to retro and vintage aesthetics.",
        ],
        images: [
          mi("moodboard-1", "Moodboard: website and art style references"),
          mi("moodboard-2", "Moodboard: atmospheric memory references"),
        ],
      },
      {
        label: "exhibition",
        heading: "Four installations",
        layout: "three",
        equal: true,
        ratio: "1/1",
        text: [
          "Visitors move through four displays that invite them to see, touch, hear and play with memory.",
        ],
        groups: [
          {
            tag: "Exhibition",
            title: "A Self Build",
            text: [
              "Inspired by Build-A-Bear, visitors build an image of themselves from spare parts that have to adapt to one another: mismatched, interchangeable, yet irreplaceable.",
            ],
            images: [
              mi("inst-self", "A Self Build"),
              mi("inst-build", "Build, facial parts collage"),
            ],
          },
          {
            tag: "Exhibition",
            title: "Recognition & Liminality",
            text: [
              "Visitors stab a pin into every odd image of liminality that feels nostalgic. Every red pin “bleeds” the image, as common memories of places that never existed flood the wall and the mind.",
            ],
            images: [
              mi("inst-recog", "Polaroid of a playground"),
              mi("inst-pin", "Red pins"),
            ],
          },
          {
            tag: "Exhibition",
            title: "Buy Back Childhood",
            text: [
              "A marketplace that sells childhood back to those who want to buy back what they thought was lost. The broken little mementos can’t be bought with money: it is a memory for a memory.",
            ],
            images: [mi("inst-buyback", "Polaroid camera")],
          },
          {
            tag: "Exhibition",
            title: "Memory Box",
            text: [
              "The final display. Visitors drop a memory they have held close or far into a collective box: short writings, Polaroid photos, little mismatched mementos. Once it is filled, the memories are buried at exactly 9PM for all to see.",
            ],
            images: [mi("inst-final", "The final display")],
          },
        ],
      },
      {
        label: "process",
        heading: "Designing the website",
        text: [
          "The exhibition also lives online, so the team designed a promotional website for it. It started with brainstorming and proposals, moved through low- and mid-fidelity wireframes with desktop and iPhone grids, then into high-fidelity layouts that bring in the art assets, a parallax landing page and a merch store.",
        ],
        images: [
          mi(
            "process-brainstorm",
            "Brainstorming and initial idea",
            "Brainstorming",
          ),
          mi("process-lowfi", "Low fidelity wireframes", "Low fidelity"),
          mi("process-midfi", "Mid fidelity layout", "Mid fidelity"),
          mi("process-assets", "Art assets", "Assets"),
          mi(
            "process-hifi-1",
            "High fidelity desktop layout",
            "High fidelity: desktop",
          ),
          mi(
            "process-hifi-2",
            "High fidelity desktop layout, merch and contributors",
            "High fidelity: merch and contributors",
          ),
        ],
      },
      {
        label: "final website",
        heading: "The final website",
        layout: "three",
        equal: true,
        text: [
          "The finished design runs from a parallax landing page through the programme, map, ticketing and merch store, in a desktop layout and a matching iPhone layout.",
        ],
        groups: [
          {
            tag: "Design",
            title: "Desktop",
            ratio: "16/9",
            images: [
              mi("site-landing", "Landing page"),
              mi("site-about", "About"),
              mi("site-program", "Program"),
              mi("site-buyback", "Buy back childhood"),
              mi("site-location", "Location"),
              mi("site-tickets", "Tickets"),
            ],
          },
          {
            tag: "Design",
            title: "iPhone",
            ratio: "1/2",
            images: [
              mi("iphone-1", "iPhone landing page"),
              mi("iphone-2", "iPhone menu"),
              mi("iphone-3", "iPhone about"),
              mi("iphone-4", "iPhone program"),
              mi("iphone-5", "iPhone location"),
            ],
          },
        ],
      },
      {
        label: "merch",
        heading: "A peculiar collection of mementos",
        layout: "three",
        equal: true,
        ratio: "1/1",
        text: [
          "A small merch store lets visitors take a memory home: a signed art print, a miniature Build-A-Self kit, a “bad adviser” magic eye ball, a cat paw back scratcher, and Polaroid film for storing memories.",
          "Everything is made in house by order, and all profit goes toward future indie installations by TEAM21.",
        ],
        images: [
          mi("merch-print", "Memory Box art print", "Memory Box art print"),
          mi(
            "merch-kit",
            "Personal Build-A-Self kit",
            "Personal Build-A-Self kit",
          ),
          mi("merch-eyeball", "Magic eye ball", "Magic eye ball"),
          mi(
            "merch-polaroid",
            "Polaroid film to a dream",
            "Polaroid film to a dream",
          ),
          mi(
            "merch-catpaw",
            "Cat paw back scratcher",
            "Cat paw back scratcher",
          ),
        ],
      },
    ],
    credits: [
      "Group project by TEAM21 for Digital Media Studio 2: Collaboration (GRAP2589), School of Communication & Design, RMIT University Vietnam, 2024.",
      "Team: Vo Mai Anh, Hoang Ha, Nguyen Trong Tin, Nguyen Hoai Nam and Kaitlyn.",
      "With thanks to everyone who supported the team through merchandise sales.",
    ],
  },
  {
    slug: "photography",
    title: "Photography",
    label: "Personal",
    cover: ASSETS + "photograph.jpg",
    hero: ASSETS + "photograph.jpg",
    year: "2025",
    role: "Photographer",
    tools: "",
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
