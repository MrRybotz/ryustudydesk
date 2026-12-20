/* Site content. Text is Ryu's own, carried over from the Google Site.
   *word* renders in italics. Images live in img/ as <name>.jpg; a missing
   image shows a labelled frame until the photo is added. */
window.SITE = {
projects: [
 {
  id: 'project-4', n: 4, yr: '2025 – 2026', lab: 'A*STAR Skin Research Labs (A*SRL)', grp: 'Translational Biophotonics Lab',
  labUrl: 'https://www.a-star.edu.sg/asrl/research-overview/skin-medtech-and-biophotonics',
  title: 'Optical tissue-mimicking phantoms', thumb: 'projects-0',
  formal: 'Development of Tissue-Mimicking Optical Phantom for Investigating the Effect of Pigmentation in Asian Skin',
  blurb: 'Building skin-like phantoms that absorb and scatter light like real skin, across the range of skin tones in Singapore.',
  body: [
   {img: 'p4-0', cap: 'Schematic of light traversing through skin [1].'},
   {h: "Tissue optics: what's that?"},
   {p: "When light meets your skin, it doesn't simply bounce back. It plunges in, scatters off cells and fibres, gets absorbed by molecules like melanin and haemoglobin, and only then re-emerges. Tissue optics is the science of understanding exactly what happens in that journey. By studying how different wavelengths of light interact with biological tissue, we can extract meaningful information about what lies beneath the surface in a non-invasive manner and at the speed of light. This makes it a powerful foundation for medical diagnostics, from detecting early-stage tumours to monitoring blood oxygen levels. Think of it as giving clinicians a window into the body without ever making an incision. My research sits squarely in this space and posits: can light tell us something meaningful about the diversity of human skin?"},
   {h: 'The integrating sphere'},
   {p: "To measure how tissue interacts with light, you need instruments precise enough to capture every scattered and transmitted photon. The integrating sphere is a hollow, white-coated sphere that collects light from all directions simultaneously, regardless of the angle it exits a sample. By shining light through a thin slice of tissue and measuring both how much light is reflected and how much passes through, we can calculate two key optical properties: how strongly the tissue absorbs light and how strongly it scatters it. These two parameters are represented by the absorption coefficient and the scattering coefficient respectively, and are both the fingerprints of a tissue's optical character. Getting them right is essential, and the integrating sphere is the gold standard tool for doing so."},
   {link: ['Read Labsphere’s guide to integrating sphere theory', 'https://www.labsphere.com/wp-content/uploads/2021/09/Integrating-Sphere-Theory-and-Applications.pdf']},
   {pair: [{img: 'p4-1', cap: 'An integrating sphere and its components [2].'}, {img: 'p4-2', cap: 'Schematic of the phantom usage pipeline [3].'}]},
   {h: 'Tissue-mimicking phantoms'},
   {p: "Of course, you can't always experiment directly on human tissue as it's ethically complex, biologically variable, and simply hard to control!"},
   {p: "That's where tissue-mimicking phantoms come in. These are carefully engineered physical models that replicate the optical properties of real skin. The phantoms are often constructed using ingredients like various hydrogels (silicone, gelatin, etc.) as a structural base and a mixture of compounds to mimic pigmentation, blood, and microcellular structures. By tuning the concentrations of these ingredients, we can recreate the optical signatures of real skin that are both reproducible and stable."},
   {p: "My phantoms were designed with the aim to represent the skin pigmentation diversity found in Singapore's multiethnic population, providing a controlled testbed for optical characterisation across a wide range of skin types using various light-based sensing modalities."},
   {h: 'Highlights!'},
   {flip: ['p4-3', 'p4-4', 'p4-5', 'p4-6', 'p4-7']},
   {h: 'Thank you!'},
   {p: "I would like to thank my supervisors from the Agency for Science, Technology and Research (A*STAR), Dr. Dinish U. S and Dr. Iftak Hussain, for providing me with the opportunity to conduct this research project in the lab and for their patience in guiding me. I would also like to extend my gratitude to the fellow researchers and interns at the lab who have made coming into work for the past 1.5 years a joy and who have been such amazing role models: Chenlu, Willis, Yue Kang, Simar, Miao, Randall, Keertana, and Su-Ann."},
   {refs: [
    ['K. Setchfield et al. “Effect of skin color on optical properties and the implications for medical optical technologies: a review”. *J. Biomed. Opt.* 29 (2024).', 'https://doi.org/10.1117/1.JBO.29.1.010901'],
    ['Labsphere. “Laser power measurement spheres and sensors”. (n.d.).', 'https://www.labsphere.com/product/lpms/'],
    ['L. Hacker et al. “Criteria for the design of tissue-mimicking phantoms for the standardization of biophotonic instrumentation”. *Nat. Biomed. Eng.* 6 (2022).', 'https://doi.org/10.1038/s41551-022-00890-6']]}
  ]
 },
 {
  id: 'project-3', n: 3, yr: '2024 – 2025', lab: 'Han Lab @ NTU', grp: 'Experimental Soft Matter and Biophysics',
  labUrl: 'https://endaohan1988.wixsite.com/hanlab',
  title: 'Mechano-response of cells to compression', thumb: 'projects-2',
  formal: 'Assessing the Mechanism of Elastotaxis of *Myxococcus xanthus* in Response to Compressive Forces',
  blurb: 'Squeezing the surface that *Myxococcus xanthus* bacteria glide on, to see how they sense compression and steer in response.',
  body: [
   {img: 'p3-0', cap: 'An experiment by Fontes and Kaiser (1999) on the response of *Myxococcus xanthus* to substrate compression [1].'},
   {h: 'Mechano-sensing'},
   {p: "When you think of bacteria, you might imagine them reacting to food or chemicals around them. But some bacteria, like *Myxococcus xanthus* (*M. xanthus*), also sense forces. These tiny cells can feel how stiff or soft their surface is and adjust their movement in response. In fact, within just a few minutes they turn and glide in a new direction, a behaviour scientists call elastotaxis. What makes this fascinating is that the bacteria aren’t following a chemical signal, they’re literally responding to the “touch” of their environment!"},
   {h: 'Elastotaxis?'},
   {p: "When the substrate (the surface on which the bacteria colony is cultivated) is compressed, *M. xanthus* cells reorient themselves. Within minutes, each cell changes direction, turning so that its long axis becomes perpendicular to the force. The cells then glide in this new direction, and the entire swarm stretches into a distorted colony shape. This morphological behaviour is not caused by chemicals, but by the physical feel of the substrate itself."},
   {p: 'In this project, we focused solely on applying compression to the substrate.'},
   {img: 'p3-1', cap: 'An *M. xanthus* colony on nutrient-rich agar with no compression applied.'},
   {h: 'How was compression applied to the substrate?'},
   {p: 'Separate 3D-printed components were fabricated from our designs. The ideation process took more than a month! Eventually, we developed a compressor mechanism which could be placed into a petri dish to apply consistent and controlled compression!'},
   {pair: [{img: 'p3-2', cap: 'Crescent compressors: two crescent-shaped parts whose curvature fits snugly along the dish walls.'}, {img: 'p3-3', cap: 'Mushroom dowel: its length can be adjusted to apply different amounts of compression.'}]},
   {h: 'So what happened?'},
   {trio: [{img: 'p3-4', cap: '0.2 cm'}, {img: 'p3-5', cap: '0.4 cm'}, {img: 'p3-6', cap: '0.6 cm'}]},
   {p: "The numbers above correspond to different levels of substrate compression. Each colony began as a circular shape and was exposed to compression for one day. After this period, the colonies were observed, and it was clear that higher compression levels produced greater distortion in colony shape. Intriguingly, we are still not exactly sure why the colony splits into two as seen in the 0.2 cm and 0.4 cm figures."},
   {pair: [{img: 'p3-7', cap: ''}, {img: 'p3-8', cap: ''}]},
   {h: 'Discover URECA Poster Award 2025'},
   {p: "Out of 137 participants, I was awarded First Prize in the Natural and Physical Sciences category at the Undergraduate Research Experience on Campus (URECA) poster competition this year!"},
   {p: "I am grateful to my supervisor, Endao Han, and post-doctoral mentor, Haolin Li, for their invaluable guidance and thoughtful discussions throughout this project for the past year. I would also like to thank Ahmad Ibrahim, whose close collaboration and contributions to the design and execution of the experiment were critical to its success."},
   {p: "This project reflects the value of interdisciplinary research between the biological sciences and physics. By applying physical concepts such as force, deformation, and mechanical signalling to a microbiological system, we gain new perspectives on how living organisms interact with their physical environment."},
   {img: 'p3-9', cap: 'Receiving the Overall Winner trophy and certificate for my research poster.'},
   {h: 'Snippets!'},
   {flip: ['p3-10', 'p3-11', 'p3-12', 'p3-13', 'p3-14', 'p3-15']},
   {refs: [['M. Fontes & D. Kaiser (1999). Myxococcus cells respond to elastic forces in their substrate. *PNAS* 96(14), 8052–8057.', 'https://doi.org/10.1073/pnas.96.14.8052']]}
  ]
 },
 {
  id: 'project-2', n: 2, yr: '2024 – 2025', lab: 'Han Lab @ NTU', grp: 'Experimental Soft Matter and Biophysics',
  labUrl: 'https://endaohan1988.wixsite.com/hanlab',
  title: 'Analysing the reversal mechanism', thumb: 'projects-1',
  formal: 'Fluorescently-Labelled Proteins as Indicators of Cell Activity',
  blurb: 'Following glowing proteins inside rod-shaped bacteria as they flip direction, to learn how a cell decides which end leads.',
  body: [
   {img: 'p2-0', cap: "Fellow undergraduate researchers in Endao's lab group."},
   {h: 'Rod-shaped bacterium'},
   {p: "This research project, focused on understanding the relationship between the fluorescence intensity and reversal mechanism of the *Myxococcus xanthus* bacterium, has been one of the most intellectually demanding topics I have undertaken. Over the course of a year, I encountered numerous challenges related to both the computational analysis and the experimental setup. I am deeply grateful to my supervisor, Assistant Professor Han Endao, and my research colleague, Ahmad, whose guidance and support were instrumental in navigating the complexities of this work."},
   {h: 'A gist of this reversal mechanism'},
   {p: "While a comprehensive exploration of this topic is beyond the scope of this brief summary, readers may refer to the cited reference [1], which was instrumental in guiding my understanding."},
   {p: "At the core of this study are two key regulatory proteins: MglB and MglA. MglB consistently localises at the rear end of the *Myxococcus xanthus* cell, while MglA aggregates at the leading end. By fluorescently tagging the MglB protein, we are able to track its spatial dynamics and quantify fluorescence intensity during polarity reversals. This approach allows us to investigate the relationship between fluorescence signal changes and the timing of polarity switching events."},
   {p: "Although this overview provides only an elementary introduction to the topic, I would be happy to discuss my findings further with anyone interested in delving deeper into this fascinating area of bacterial cell motility."},
   {img: 'p2-1', cap: 'Schematic of the protein polarity reversal mechanism [1].'},
   {pair: [{img: 'p2-2', cap: 'Kymograph: a kymograph I generated for individual cells to visualise their movement relative to the fluorescing pole.'}, {img: 'p2-3', cap: 'Time-lapse: a frame from the video in which I analysed the fluorescence intensity, speed and location of each cell using MATLAB.'}]},
   {h: 'Odyssey Research Symposium 2024'},
   {p: "I had the privilege of presenting my research to a diverse and enthusiastic audience of students, and I thoroughly enjoyed the experience of discussing my work and fielding their thoughtful questions."},
   {p: "It was incredibly encouraging to see several of my professors and friends stop by to show their support and express genuine interest in the topic. One of the most memorable moments was during the judging segment, where the professor assigned to evaluate my poster asked me a series of insightful and challenging questions. These not only tested my understanding but also prompted me to think more critically about the broader implications of my research."},
   {img: 'p2-4', cap: "Receiving the Best Poster award for my research poster."},
   {h: 'The icing on the cake'},
   {p: "The icing on the cake was being awarded the Best Poster Award!!! After months of dedicated work, countless revisions, and overcoming both experimental and analytical challenges, receiving this recognition was incredibly rewarding. It served not only as a personal milestone but also as a reaffirmation of the effort and passion poured into the project. I am truly thankful to the judges, organisers, and everyone who supported me throughout this journey."},
   {img: 'p2-5', cap: 'Some cool awards.'},
   {h: 'Snippets!'},
   {flip: ['p2-6', 'p2-7', 'p2-8', 'p2-9', 'p2-10'], cap: 'My post-doc Ben and Ahmad popping by my booth, fellow participants of the poster competition, and receiving my award from Asst. Prof. Yang Bo, Director of the Odyssey Leaders in Science Programme.'},
   {refs: [['Y. Zhang et al. “A Dynamic Response Regulator Protein Modulates G-Protein–Dependent Polarity in the Bacterium *Myxococcus xanthus*”. *PLoS Genet.* 8 (2012).', 'https://doi.org/10.1371/journal.pgen.1002872']]}
  ]
 },
 {
  id: 'project-1', n: 1, yr: '2023 – 2024', lab: 'Yong Group @ NTU', grp: 'Physics and AI of Life',
  labUrl: 'https://personal.ntu.edu.sg/eehou/Home.html',
  title: 'Fractal patterns of trees', thumb: 'projects-3',
  formal: 'An Analysis of the Allometric Relations of the *Samanea saman*',
  blurb: 'Measuring the rain trees along Singapore’s roads, and testing whether a simple fractal rule can grow a tree just like them.',
  body: [
   {img: 'p1-0', cap: 'A *Samanea saman* tree in a park [1].'},
   {h: '“What in the fractal?”'},
   {p: "The *Samanea saman* is one of those trees you see everywhere along Singapore’s streets and roads, so common that I usually don’t even register their existence during my daily commute. But every now and then, they manage to sneak into my peripheral awareness. Then, on one particularly unremarkable day (under circumstances I can’t quite recall), I found myself properly staring at one in East Coast Park. And that’s when it hit me... Their branches follow an oddly intricate, almost mathematical pattern."},
   {h: 'Conformity in the chaos'},
   {p: 'Fractals are patterns that build complexity by repeating a simple rule over and over at different scales. When we use that idea to draw a tree in Python, here’s roughly what happens:'},
   {steps: [
    ['Starting point', 'We begin with the “trunk,” a straight line.'],
    ['Branching rule', 'At the end of each line (a branch in this case), the code creates one or more smaller lines. Each new branch is a fixed fraction of its parent’s length, and it points off at a set angle.'],
    ['Repeating the process', 'Those smaller branches then become “parents” themselves, spawning even tinier branches. We keep doing this until branches shrink below a minimum size or we hit a preset number of steps.'],
    ['Adding wind', 'To make the tree look like it’s bending in the breeze, the code gently nudges every new branch toward a chosen wind direction. The stronger you set that “wind factor,” the more the whole silhouette leans.'],
    ['Varying the split point', 'Instead of always splitting exactly at the tip of the parent branch, we can choose a pivot point partway along its length. Moving that pivot around gives you wildly different shapes.'],
    ['Putting it all together', 'By tweaking just a handful of numbers, such as how much shorter each generation of branches gets, how many branches per split, the angles, the wind strength and direction, and where along the branch the split happens, you can produce everything from a slender sapling to a broad, windswept canopy.']]},
   {tree: true},
   {img: 'p1-1', cap: 'Fractal trees generated in Python.'},
   {p: "In essence, a fractal tree is a simple branching recipe repeated many times, with subtle tweaks to mimic nature’s quirks. Observing how order emerges from what appears to be Mother Nature’s randomness is truly fascinating, and it has deepened my appreciation for the intricate beauty of fractal patterns in the wild."},
   {trio: [{img: 'p1-2', cap: ''}, {img: 'p1-3', cap: ''}, {img: 'p1-4', cap: ''}], cap: 'Some cool plots of the data.'},
   {p: "The graphs above illustrate the relationships among key morphological parameters of the *Samanea saman*: total tree height (H), diameter at breast height (DBH) and crown diameter (DC). This study was designed to determine whether strong correlations exist between these variables. All measurements were obtained from specimens grown in Indonesia [2], whose tropical climate closely parallels that of Singapore."},
   {img: 'p1-5', cap: 'My research poster.'},
   {h: 'Research presentation jitters!'},
   {p: "After three long months of headaches, caffeine-fuelled nights, and endless back-and-forths with my ever-patient supervisor, I finally managed to piece together a poster exploring the wonderfully bizarre fractal patterns of the *Samanea saman*."},
   {p: "As if that wasn’t enough chaos, I was also juggling my role as Chairman of the Odyssey Research Committee, which meant that I had to captain the entire symposium ship. Cue even more late-night strategy calls, frantic spreadsheet updates, and one or two existential crises."},
   {p: "But looking back, I’ve got to hand it to my team as they absolutely smashed it. Together, we pulled off a fun-filled, slightly chaotic, and definitely memorable event for the Odyssey students!"},
   {pair: [{img: 'p1-6', cap: 'Supervisor showcase: a huge amount of gratitude to my supervisor, Assistant Professor Yong Ee Hou, for the guidance!'}, {img: 'p1-7', cap: 'Odyssey Research Committee 23/24 & 22/23: a snippet of the calm before the chaos.'}]},
   {h: 'Additional symposium snippets!'},
   {flip: ['p1-8', 'p1-9', 'p1-10']},
   {refs: [
    ['NParks. “Flora and fauna web”. (n.d.).', 'https://www.nparks.gov.sg/florafaunaweb'],
    ['L. Karlinasari et al. “Structural analysis of self-weight loading standing trees to determine its critical buckling height”. *Sustainability* 15 (2023).', 'https://doi.org/10.3390/su15076075']]}
  ]
 }
],
notes: [
 {id: 'statistical-mechanics', title: 'Statistical Mechanics', course: 'PH3201 Statistical Mechanics I',
  blurb: 'Ensembles, partition functions and how order emerges from many random parts.',
  extra: 'If I happen to stumble upon an interesting question, I will cite it accordingly.',
  books: [['Concepts in Thermal Physics (Second Edition)', 'https://academic.oup.com/book/26407']],
  problems: [
   ['Problem 1', 'https://drive.google.com/file/d/1cmxDaCLW_3YRK_F9UTwj9rls-sxA7Jr6/view?usp=sharing', 'Solution 1', 'https://drive.google.com/file/d/13et9ki7WBvr3vqoDZDzGjZpt7x8Vg1Ae/view?usp=sharing'],
   ['Problem 2', 'https://drive.google.com/file/d/1J7LA9DtHWQurcWWsg3P6mAFWyVeWl6IX/view?usp=sharing', 'Solution 2', 'https://drive.google.com/file/d/1Q3CTWUDpg2CH_RzKToVGITE3KN_QLTAb/view?usp=sharing'],
   ['Problem 3', 'https://drive.google.com/file/d/1fakyxlbqzZpAVz0WymSByeIOke23ptdF/view?usp=sharing', 'Solution 3', 'https://drive.google.com/file/d/1My-ch3qUZZRZSgrS58ZByuWk6yCPMGfz/view?usp=sharing']]},
 {id: 'advanced-statistical-mechanics', title: 'Advanced Statistical Mechanics', course: 'PH7002 Concepts in Statistical Mechanics',
  blurb: 'Phase transitions, order parameters and complexity.',
  extra: "The concepts here can be a little advanced, so don't stress out if it is hard to understand at first. Keep trying!",
  books: [['Statistical Mechanics of Phase Transitions', 'https://www.amazon.sg/Statistical-Mechanics-Phase-Transitions-Yeomans/dp/0198517300'], ['Statistical Mechanics: Entropy, Order Parameters, and Complexity (Second Edition)', 'https://www.amazon.sg/Statistical-Mechanics-Entropy-Parameters-Complexity-dp-0198865244/dp/0198865244']],
  problems: [
   ['Problem 1', 'https://drive.google.com/file/d/1w8hnF0guwRjY8-8ybmkq03gb7yJRgWF0/view?usp=sharing', 'Solution 1', 'https://docs.google.com/document/d/18mJ26OeL8iAQ3QZUnoKRqahv84Ac5bqUM22ZdxQxV1w/edit?usp=sharing']]}
]
};
