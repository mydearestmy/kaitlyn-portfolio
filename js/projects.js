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
const C = "assets/compactd/";
const ci = (f, alt, caption, wide) => ({
  src: C + f + ".jpg",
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
    hero: MB + "hero.jpg",
    year: "2024",
    role: "3D Designer",
    tools: "Blender, Adobe Photoshop, Adobe Illustrator",
    details: [
      "Memory Box is a fictional interactive art exhibition, and the festival-style website designed to promote it. The concept is based on modern media perceptions of memories and nostalgia, with concepts such as anemoia — nostalgia for a past you never experienced, a term coined in 2014 — and the re-imagined perceptions of liminal space into something almost horror-centric. With the concept of a “good old time” a constant throughout history, but now more prevalent than ever in a pessimistic modern world, it becomes a compelling theme to anchor a project on. We went in a psychological horror direction, and much like many absurd, abstract contemporary exhibitions, we wanted to present our concepts in a truly unexpected way.",
      "The project was a group brief to invent a fictional festival or event, create its name and visual identity, and design a single-page interactive homepage for it, in both a desktop and an iPhone version. Our event is set to open on 24 May 2024 in Ho Chi Minh City as four connected installations, and the website covers the programme, location, tickets and a small merchandise store.",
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
          "The exhibition is imagined as four displays that invite visitors to see, touch, hear and play with memory.",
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
          "The main deliverable was the website: a single-page interactive homepage promoting the fictional exhibition. It started with brainstorming and proposals, moved through low- and mid-fidelity wireframes with desktop and iPhone grids, then into high-fidelity layouts that bring in the art assets, a parallax landing page and a merch store.",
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
          "The website includes a merch store concept that lets visitors take a memory home: a signed art print, a miniature Build-A-Self kit, a “bad adviser” magic eye ball, a cat paw back scratcher, and Polaroid film for storing memories.",
          "In the concept, everything is made in house by order, and all profit goes toward future indie installations by TEAM21.",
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
      "Group project by TEAM21 for Digital Media Studio 2: Collaboration (GRAP2589), School of Communication & Design, RMIT University Vietnam, 2024. The exhibition, its brand and its merchandise are fictional and were created for the course.",
      "Team: Vo Mai Anh, Hoang Ha, Nguyen Trong Tin, Nguyen Hoai Nam and Nguyen Huong Tra My (Kaitlyn).",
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
    tools: "Sony A7III, CapCut",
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
    hero: "assets/compactd/compactd-banner.jpg",
    year: "2026",
    role: "Environment design: 2D illustration, 3D assets & textures",
    tools: "Procreate, Blender, Unity",
    details: [
      "Compact’d is an immersive survival game about the never-ending battle against waste and landfill buildup. Players take the driver’s seat of a landfill compactor and push back the trash slowly swarming their play area, compacting it into the heap before they’re overwhelmed.",
      "We wanted to show how much plastic waste ends up in landfill by making the game itself overwhelming, and the immersion is pushed further by a custom controller inspired by a compactor’s control panel. Underneath the message, the main goal was to be fun and replayable, with an intense atmosphere that makes you want another go.",
    ],
    video: "LzgLZlBa38s",
    sections: [
      {
        label: "overview",
        heading: "Survive the swarm",
        text: [
          "Trash crawls in from the edge of the play area and the heap closes in, with the compactor’s blade as the only thing holding it back. Seagulls, exploding hotspots and a day–night cycle keep interrupting the driving and pushing, so the pressure builds the longer you survive.",
          "My part was the environment: the 2D illustrations, 3D assets and textures that make up the landfill, designed to support the gameplay rather than compete with it.",
        ],
        images: [ci("poster", "Compact’d key art", "Compact’d key art")],
      },
      {
        label: "environment",
        heading: "A landfill with a clear identity",
        text: [
          "The environment needed to suit fast-paced gameplay and give the game a recognisable look: a stylised, cartoon-inspired landfill with exaggerated shapes and playful details, interesting to look at without tipping into realism.",
          "To build it I mixed two approaches. Scenery such as warning signs and barriers was drawn as 2D illustrations in Procreate and placed on flat planes in Unity, while key assets like the compactor were modelled in 3D in Blender. Combining the two gave the scene variety and depth without having to model every single element.",
        ],
        images: [
          ci(
            "illustrations-signs",
            "Warning signs and barrier illustrations",
            "2D illustrations made in Procreate",
            true,
          ),
          ci(
            "blender-compactor",
            "The compactor modelled in Blender",
            "Compactor model made in Blender",
            true,
          ),
          ci(
            "unity-scene",
            "The landfill scene in Unity",
            "The landfill scene in Unity",
            true,
          ),
        ],
      },
      {
        label: "textures",
        heading: "Dirty, but still fun",
        text: [
          "The biggest challenge was texture. A landfill should look dark, dirty and worn, but colours that were too dark or dull made the game feel depressing, which went against the goal of a playful, replayable experience. I tested lots of colour combinations, surface details and textures to land on something rough and worn that still felt fun.",
          "The other balance was detail versus readability. Because trash constantly moves toward the player, busy floor details could be mistaken for gameplay obstacles. I kept the central driving space relatively clear, kept the variation around the edges, and checked everything in Unity from the player’s point of view so the floor, compactor and trash worked together.",
        ],
        images: [
          ci(
            "texture-tests",
            "Floor texture tests in different colour palettes",
            "Floor texture tests",
            true,
          ),
        ],
      },
      {
        label: "gameplay",
        heading: "Push back or be buried",
        text: [
          "Compact’d is built in Unity around one simple loop: drive the compactor and push back the trash heading for you. Early playtests showed the goal was instantly clear, since people see something coming and instinctively push against it, but the steering felt clunky, so it was refined throughout development.",
          "That prototype grew into a polygon-shaped trash pile generated at runtime around the play area. Trash crawls in from the border, drops onto an edge and snaps to it, and when the truck pushes it, the wall moves back. Testing showed trash catching on the truck and edges overlapping until objects vanished, which was fixed with a minimum edge size and rectangular colliders on every trash piece.",
          "The gameplay systems were programmed by Alyssa. I designed the environment to sit around them.",
        ],
        images: [
          ci(
            "prototype-cubes",
            "First prototype with moving cubes",
            "First prototype: pushing moving cubes away",
            true,
          ),
          ci(
            "polygon-sketch",
            "Sketch of the polygon trash pile system",
            "Initial sketch of the polygon system",
          ),
          ci(
            "polygon-unity",
            "The polygon trash pile system in Unity",
            "The system running in Unity",
          ),
        ],
      },
      {
        label: "hazards",
        heading: "Hazards, difficulty and a fairer fail state",
        text: [
          "An EventsHandler scales the hazards alongside the closing polygon. Seagulls swoop in, circle the truck and stun the player, and flashing red circles on the floor explode after a few seconds and stun too. Both can be avoided, but it gets harder over time. A day–night cycle asks players to switch the headlights on and off at the right moments or take a movement penalty.",
          "The first fail state, three pieces of trash touching the truck, felt unfair: players lost instantly when they rushed into a pile even with plenty of space behind them. It became three pieces of trash inside an invisible border around the truck for two seconds, giving players time to push them away. Explosions also cost one of three health points, shown as the compactor’s blade, and after three hits the blade is gone for good and the run ends as the trash closes in.",
        ],
        images: [
          ci(
            "eventshandler",
            "EventsHandler object and settings in Unity",
            "EventsHandler: the GameObject that manages difficulty scaling",
            true,
          ),
          ci(
            "event-explosion",
            "Red explosion warning circle on the floor",
            "Explosion warning",
          ),
          ci("event-night", "Night-time scene in the game", "Day–night cycle"),
        ],
      },
      {
        label: "graphics",
        heading: "From paper sketches to a green compactor",
        text: [
          "The graphics started as paper sketches, then became digital designs in Clip Studio Paint, Photoshop and Illustrator after peer feedback. Sketching on paper let everyone pitch in and kept the style consistent, including the trash assets, which went from concept sketches to the 3D models you push around in the game.",
          "The look changed a lot between the ACMI Audience Lab prototype and the final game. The prototype used a blue and grey palette, and the final graphics moved to light greens to match the compactor.",
        ],
        images: [
          ci(
            "trash-sketches",
            "Concept sketches of the trash assets",
            "Trash asset concept sketches",
            true,
          ),
          ci("logo-prototype", "Prototype title logo", "Prototype title logo"),
          ci("logo-final", "Final title logo", "Final title logo"),
        ],
      },
      {
        label: "health",
        heading: "Health shown as the blade",
        layout: "three",
        text: [
          "The last graphics designed were the health icons, and the trickiest because of the bucket’s unusual shape and perspective. Traffic-light colours make it obvious at a glance how many lives are left.",
        ],
        images: [
          ci("life-green", "Green health icon", "3 health"),
          ci("life-orange", "Orange health icon", "2 health"),
          ci("life-red", "Red health icon", "1 health"),
        ],
      },
      {
        label: "controller",
        heading: "A controller built like a compactor console",
        layout: "three",
        text: [
          "To put players in the driver’s seat, the game is played on a custom controller inspired by a compactor’s console. It was designed in Illustrator and laser-cut from plywood so parts could be tweaked quickly, then wired by hand to an Arduino. The layout is based on one of the CODE lab’s own controllers, reinterpreted to look like a real compactor console.",
          "The prototype for the ACMI Audience Lab had just the core functions: a joystick, two buttons, a switch and a lever, each mapped to a game mechanic. It was taped together and labelled with sticky notes, which made it look like something that had been repaired over time.",
        ],
        images: [
          ci(
            "controller-wiring",
            "Controller wiring with Arduino",
            "Hand-soldered wiring",
          ),
          ci(
            "controller-prototype",
            "Prototype controller",
            "ACMI Audience Lab prototype",
          ),
          ci(
            "controller-prototype-lever",
            "Prototype controller and its loose lever",
            "The prototype’s loose side lever",
          ),
        ],
      },
      {
        label: "testing",
        heading: "Feedback from the ACMI Audience Lab",
        text: [
          "Testing at the ACMI Audience Lab showed the side lever was too loose: people flicked it rather than feeling a real mechanical action. It was redesigned to be stiffer and more central, clamped to the side, so you feel like you’re raising and lowering the compacting arm.",
          "The final controller adds a new faceplate with laser-burnt decals based on real icons from trucks and cars, so every function is clear. It’s held together with screws and glue, which keeps the inside accessible for fixes.",
        ],
        images: [
          ci(
            "controller-final-1",
            "Final controller with the lever lowered",
            "Final controller: lever down",
          ),
          ci(
            "controller-final-2",
            "Final controller with the lever raised and horn light on",
            "Lever raised, horn light on",
          ),
        ],
      },
      {
        label: "sound",
        heading: "Music to Compact to",
        text: [
          "The soundtrack is a fast, upbeat drum and bass track made in Ableton Live to keep players motivated as they compact trash and survive for as long as possible. It has three distinct sections with build-ups, heavy bass and drums and MIDI piano melodies, and it peaks with the heaviest drums and melody towards the end.",
          "Sound effects for the truck, seagulls and explosions came from royalty-free sites such as Pixabay, adding to the immersion.",
        ],
        images: [
          ci(
            "ableton",
            "The Ableton Live session for the soundtrack",
            "The soundtrack in Ableton Live",
            true,
          ),
        ],
      },
      {
        label: "exhibition",
        heading: "On show at ACMI",
        layout: "three",
        equal: true,
        ratio: "3/4",
        text: [
          "Compact’d was presented at ACMI, which gave us the chance to watch people play it on the custom controller and see how they responded to the game in front of a real audience.",
        ],
        images: [
          ci("acmi-1", "Compact’d on show at ACMI"),
          ci("acmi-2", "Compact’d on show at ACMI"),
          ci("acmi-3", "Compact’d on show at ACMI"),
        ],
      },
      {
        label: "grad show",
        heading: "Digital Media Grad Show",
        layout: "mosaic",
        equal: true,
        ratio: "4/3",
        text: [
          "Compact’d was also part of the Digital Media Grad Show, shown alongside the other major projects from our cohort.",
        ],
        images: [
          {
            ...ci("gradshow-1", "Compact’d at the Digital Media Grad Show"),
            tall: true,
          },
          ci("gradshow-2", "Compact’d at the Digital Media Grad Show"),
          ci("gradshow-3", "Compact’d at the Digital Media Grad Show"),
          ci("gradshow-4", "Compact’d at the Digital Media Grad Show"),
          ci("gradshow-5", "Compact’d at the Digital Media Grad Show"),
        ],
      },
    ],
    credits: [
      "Group project for the Digital Media Major Project, developed with the CODE lab as client and tested at the ACMI Audience Lab.",
      "Roles: Kaitlyn — environment design (2D illustrations, 3D assets, textures). Tate — custom controller (design, laser cutting, wiring), project management and client liaison. James — UI/UX graphics, controller decals, garbage pile textures, trash concept sketches, music and sound design. Alyssa — Unity development (truck controls, trash interactions, polygon trash pile, events, difficulty scaling), logo refinement and instructional UI.",
      "Sound effects sourced from Pixabay.",
      "Special thanks to Brandon Sun for the support throughout the project.",
    ],
  },
  {
    slug: "huttons-paradox",
    title: "Hutton’s Paradox",
    label: "University Project",
    cover: "assets/huttonparadox_cover.png",
    hero: H + "hero.jpg",
    year: "2026",
    role: "Conceptual research & generative visuals",
    tools: "TouchDesigner, Blender, After Effects, Premiere Pro",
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
      "Roles: Kaitlyn — conceptual research, generative visuals, compositing. Minh Huyen — conceptual research, generative visuals.",
      "Sources: Hutton’s Paradox (Paradox Parkway); The Butterfly Dream (The Philosophy Foundation); Homecoming (UABB 2025 Hong Kong); Walking Through Cherry Blossoms (Benjamin Bardou, ArtStation).",
    ],
  },
];
