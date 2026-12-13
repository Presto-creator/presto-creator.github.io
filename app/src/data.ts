// All site content lives here, so every page design reads the same facts.
// Project text is kept word for word from the original portfolio.

export type CategoryKey = 'modern' | 'first' | 'other';
export interface ProjectLink {
  label: string;
  url: string;
}
export interface Project {
  id: string;
  title: string;
  note?: string;
  category: CategoryKey;
  featured?: boolean;
  tags: string[];
  image: string;
  text: string;
  links: ProjectLink[];
}
export interface Stat {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  plain?: boolean;
  fromProjects?: boolean;
}
export interface Milestone {
  kind: 'work' | 'school' | 'early';
  when: string;
  title: string;
  place: string;
  text: string;
  points?: string[];
}
export const profile = {
  name: 'Preston Leigh',
  handle: 'Presto-Creator',
  role: 'Software Engineer 2',
  company: 'Medtronic',
  location: 'Mounds View, MN',
  email: 'preston.leigh32@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/preston-leigh',
    github: 'https://github.com/Presto-creator',
    resume: 'https://drive.google.com/drive/folders/1SOspiML_EtJ0C1WPztsug8JnwOhoU2dn?usp=sharing'
  },
  portrait: 'images/preston-portrait.webp',
  portraitAlt: 'Portrait of Preston Leigh',
  candid: 'images/tallpres.jpg',
  candidAlt: 'Preston standing by a harbor',
  education: [
    {
      school: 'Georgia Institute of Technology',
      short: 'Georgia Tech',
      degree: 'M.S. Computer Science (OMSCS)',
      focus: 'Artificial Intelligence specialization',
      when: 'Starting January 2027'
    },
    {
      school: 'University of Wisconsin–Stout',
      short: 'UW–Stout',
      degree: 'B.S. Computer & Electrical Engineering, Honors College',
      focus: 'Minors in Computer Science and Mathematics · GPA 3.82 · Dean’s List 8x',
      when: 'Graduated May 2024'
    }
  ],
  hobbies: ['coding', 'research', 'mountain biking', 'volleyball', 'disc golf', 'exploring']
};

export const intro =
  'Software engineer with 4+ years at Medtronic building CI/CD, release automation and data tooling for regulated medical software. IEEE-published deep learning researcher starting a Georgia Tech M.S. in Computer Science (AI) in January 2027.';

export const story = [
  'Ever since I was young, I have been interested in tinkering with code and assembling and disassembling computers.',
  'I learned C++ from books, built games on Roblox with Lua, helped my middle school tech team fix hardware, and saved up to build my first gaming PC at 14.',
  'That curiosity became an honors degree in Computer and Electrical Engineering at UW–Stout, grant-funded deep learning research published at IEEE UEMCON 2022, and four years building software at Medtronic.',
  'I love to learn and build, as it has been a part of my life since the beginning.'
];

export const timeline: Milestone[] = [
  {
    kind: 'early',
    when: 'Ages 12–16',
    title: 'The Roblox years',
    place: 'Self-taught',
    text: 'Built parkour and survival games in Lua on Roblox Studio, prototyped iOS apps in Unity, joined the school tech team and built a first gaming PC at 14.'
  },
  {
    kind: 'early',
    when: 'High school',
    title: 'Tech Team',
    place: 'Student tech specialist',
    text: 'Helped classmates and teachers with hardware, then co-built a Canvas guide for every student when COVID moved school online.'
  },
  {
    kind: 'work',
    when: 'Jun – Aug 2022',
    title: 'Medtronic',
    place: 'Data Engineer Intern',
    text: 'First role at Medtronic, building reporting and data tooling.',
    points: [
      'Built a one-click data export tool that cut status-report creation time by 97%.',
      'Merged 30 files and 200 tables of legacy data into one automated dataflow.',
      'Used DAX to improve search, filtering and sorting of training records.'
    ]
  },
  {
    kind: 'work',
    when: 'Mar – Oct 2022',
    title: 'UW–Stout · IEEE UEMCON 2022 paper',
    place: 'Undergraduate Researcher (grant funded)',
    text: 'Led a grant-funded project on deep learning for self-driving car perception and control, from concept through publication.',
    points: [
      'Evaluated CNN architectures and optimizer pairings for real-time robot navigation (PyTorch, JetBot).',
      'Wrote and presented the paper at IEEE UEMCON 2022.'
    ]
  },
  {
    kind: 'work',
    when: 'Sep 2022 – Jun 2023',
    title: 'Medtronic',
    place: 'Data Engineer (contingent, remote)',
    text: 'Kept working part time while finishing school.',
    points: [
      'Built Power BI and Excel training that replaced an estimated $100,000 in outside training.',
      'Maintained reporting pipelines across Snowflake, Project Online and SharePoint.'
    ]
  },
  {
    kind: 'work',
    when: 'Jun – Aug 2023',
    title: 'Medtronic',
    place: 'Software Engineer Intern',
    text: 'Moved from data to software and release engineering.',
    points: [
      'Automated release record generation in Azure DevOps Pipelines, cutting manual documentation time by 80%.',
      'Built release artifacts in JSON, PowerShell and Markdown for downstream automation.'
    ]
  },
  {
    kind: 'school',
    when: 'Sep 2023 – May 2024',
    title: 'Physical therapy machine repair',
    place: 'Senior team project · UW–Stout',
    text: 'Split the team into mechanical and software groups, and debugged the machine’s registers in its proprietary programming environment.'
  },
  {
    kind: 'school',
    when: 'May 2024',
    title: 'UW–Stout',
    place: 'B.S. Computer & Electrical Engineering, Honors College',
    text: 'Minors in Computer Science and Mathematics. GPA 3.82, Dean’s List eight times, and a Research Day presenter in 2021 and 2022.'
  },
  {
    kind: 'work',
    when: 'June 2024 – now',
    title: 'Medtronic',
    place: 'Software Engineer 2',
    text: 'CI/CD, release automation and build infrastructure for regulated medical software.',
    points: [
      'Built an automated build-audit generator that cut audit turnaround from about 5 days to under 1 day per build.',
      'Solely led the migration of six SmartSync projects to Windchill, unblocking several critical releases.',
      'Own Azure DevOps CI/CD pipelines for several product teams.',
      'Co-led adding SonarQube scanning and JFrog Artifactory to 80%+ of build pipelines.',
      'Scrum Master for a 10-engineer team; co-organize a twice-yearly, 100-person engineering hackathon.'
    ]
  },
  {
    kind: 'school',
    when: 'January 2027',
    title: 'Georgia Tech OMSCS',
    place: 'M.S. Computer Science · Artificial Intelligence',
    text: 'Starting an online master’s in computer science with an AI specialization, while working full time.'
  }
];

export const honors = [
  'Published and presented “Deep Learning for Implementing Self-Driving Cars” at IEEE UEMCON 2022.',
  'Student Research Grant recipient; presented at UW–Stout Research Day in 2021 and 2022.',
  'Honors College graduate with a 3.82 GPA, on the Dean’s List eight times.',
  'Senior project: repaired a physical therapy machine, splitting the team into mechanical and software groups and debugging the machine’s registers.'
];

export const stats: Stat[] = [
  { value: 97, suffix: '%', label: 'Less time to build status reports' },
  { value: 80, suffix: '%+', label: 'Build pipelines with security scanning' },
  { value: 6, label: 'Projects migrated to Windchill, solo' },
  { value: 100, label: 'Engineers at each hackathon I co-organize' }
];

export const skills: Record<string, string[]> = {
  languages: [
    'Python',
    'PowerShell',
    'C++',
    'C',
    'Java',
    'SQL',
    'DAX',
    'YAML',
    'JavaScript',
    'HTML & CSS',
    'PHP',
    'Lua'
  ],
  devops: [
    'Azure DevOps',
    'CI/CD pipelines',
    'GitHub Actions',
    'Docker',
    'SonarQube',
    'JFrog Artifactory',
    'Windchill',
    'Git & GitHub',
    'Automated testing'
  ],
  data: ['PyTorch', 'Deep learning', 'Jupyter', 'Snowflake', 'Power BI', 'ETL pipelines', 'MATLAB & Simulink'],
  engineering: ['Data structures', 'Embedded systems', 'Circuit design', 'Arduino', 'JavaFX', 'Unity', 'Roblox Studio'],
  people: ['Scrum Master', 'Agile', 'Hackathon organizing', 'Green Belt', 'Research', 'Teamwork']
};

export const allSkills = [...skills.languages, ...skills.devops, ...skills.data, ...skills.engineering];

export const categories: Record<CategoryKey, { label: string; short: string; blurb: string }> = {
  modern: {
    label: 'Modern Projects',
    short: 'Modern',
    blurb: 'This section is just all of the projects I have worked on that are public on GitHub/school related'
  },
  first: {
    label: 'First Projects',
    short: 'First',
    blurb:
      'This section of my portfolio is meant to showcase many of the programming/game projects I did when I was new to programming overall. When I discovered I could build games on Roblox, I started experimenting with their game engine and building random games. During this time, I also started experimenting with Unity and iOS game development. Though I never created a full game for iOS, I have a few prototypes.'
  },
  other: {
    label: 'Non-Coding Projects',
    short: 'Non-Coding',
    blurb:
      'This section is dedicated to my other projects, with topics including Physics, Political Science, English, and more'
  }
};

export const projects: Project[] = [
  {
    id: 'self-driving',
    title: 'Deep Learning for Implementing Self-Driving Cars',
    note: 'Published at IEEE UEMCON 2022 · UW-Stout Research Day 2022',
    category: 'modern',
    featured: true,
    tags: ['Python', 'PyTorch', 'Deep learning', 'Robotics', 'Research'],
    image: 'https://miro.medium.com/max/958/1*vai9P6E5UHrhPmxzFkwWbQ.jpeg',
    text: "A Student Research Grant funded project. This project aims to prove the feasability of self-driving cars in the future by prototyping a self-driving robot, and analyzing and possibly improving upon existing algorithms and how major companies are implementing self-driving cars. I recorded a demo and created a poster for UW-Stout's 2022 Research Day, and published and presented the paper at IEEE UEMCON 2022.",
    links: [
      { label: 'IEEE paper', url: 'https://ieeexplore.ieee.org/document/9965727' },
      { label: 'Research Day Recording', url: 'https://www.youtube.com/watch?v=4K3ynugOjvE' },
      { label: 'The Poster', url: 'https://drive.google.com/drive/u/1/folders/1qmkBlXNFgo1yAEUsOiRiete5nNp4HNuM' }
    ]
  },
  {
    id: 'vibetech',
    title: 'Physical Therapy Machine Repair and Improvement',
    note: 'Senior team project · Sep 2023 – May 2024',
    category: 'modern',
    featured: true,
    tags: ['Registers', 'Hardware', 'Team lead'],
    image: 'images/vibetech.svg',
    text: 'Repaired and improved a VibeTech physical therapy machine. I split the team into mechanical and software sub-teams so both could move in parallel, and debugged the machine’s registers in its proprietary programming environment to fix system-level issues.',
    links: [{ label: 'About the VibeTech 2', url: 'https://www.vibetechglobal.com/the-vibetech-2' }]
  },
  {
    id: 'phoenix',
    title: 'Welcome to Phoenix, Arizona!',
    category: 'modern',
    featured: true,
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: 'images/allaboutphoe.jpg',
    text: 'The final project for my Web and Internet Programming class, I decided to make an interactive online brochure for Phoenix, AZ with descriptions on different tourist attractions and reasons to move there.',
    links: [{ label: 'Bring me to the site!', url: 'PhoenixAZBrochure/index.html' }]
  },
  {
    id: 'car-rental',
    title: 'Car Rental Store Simulator',
    category: 'modern',
    featured: true,
    tags: ['C++', 'Data structures'],
    image: 'images/carrentalsim.jpg',
    text: 'A C++ simple car rental store simulator, with three implementations: Doubly Linked List, NodeList, and Vector Based Binary Tree. Takes data from text file which allows for a dynamic program and allows user to reserve, return, and output cars to a new file. Assignment for Data Structures',
    links: [
      { label: 'Demo Video', url: 'https://www.youtube.com/watch?v=xrh6lKp02Wg' },
      {
        label: 'DLinkedList Edition',
        url: 'https://github.com/Presto-creator/Simple-Car-Store-Simulator-Doubly-Linked-List-'
      },
      { label: 'NodeList Edition', url: 'https://github.com/Presto-creator/Simple-Car-Store-Simulator-NodeList-' },
      {
        label: 'Binary Tree Edition',
        url: 'https://github.com/Presto-creator/Simple-Car-Store-Simulator-Vector-Based-Binary-Tree-'
      }
    ]
  },
  {
    id: 'asteroid',
    title: 'Asteroid Mayhem',
    category: 'modern',
    featured: true,
    tags: ['Java', 'JavaFX', 'Game'],
    image: 'images/asteroidmayhem.jpg',
    text: 'A Java based JavaFX arcade game where you control a spaceship to avoid as many asteroids as possible! Final project for Honors Computer Science 2',
    links: [
      { label: 'Bring me to the code!', url: 'https://github.com/Presto-creator/Asteroid-Mayhem' },
      { label: 'Playthrough video', url: 'https://www.youtube.com/watch?v=eFExBfNsWgk' }
    ]
  },
  {
    id: 'ssd',
    title: 'Social Distance Sensor',
    category: 'modern',
    featured: true,
    tags: ['Arduino', 'Hardware', 'Team lead'],
    image: 'images/ssd.jpg',
    text: 'Though not specifically a coding project, this is my Impacts of Engineering semester project, in which I led a team of 4 to research and brainstorm solutions addressing social distancing for the COVID-19 pandemic. Though the code and wiring is slightly messy for an Arduino, it was my first time tinkering with it.',
    links: [
      { label: 'Project Video', url: 'https://www.youtube.com/watch?v=2wizQNCmZ74' },
      { label: 'The Files', url: 'https://github.com/Presto-creator/Social-Distance-Sensor-Files' }
    ]
  },
  {
    id: 'canvas-guide',
    title: 'Canvas Guide for Students',
    category: 'modern',
    tags: ['Web', 'Teamwork'],
    image: 'images/pic03.jpg',
    text: 'My final Tech Team project for my High School, a teammate and I utilized BlackBoard to create a simple and easy-to-use guide for the Canvas platform because our High School was transitioning to it. Coincidentally, two weeks into the project, COVID shut down all schools. As a result, my teammate and I decided dedicate more time to the project in order to help as many students as possible.',
    links: [{ label: 'The Website', url: 'https://www.flaschools.org/domain/861' }]
  },
  {
    id: 'pong',
    title: 'Command Prompt PONG Game',
    category: 'modern',
    featured: true,
    tags: ['C++', 'Game'],
    image: 'images/pongcmd.jpg',
    text: 'A pong game created in C++. I had help from NVitanovic to create this game, and I mainly did this to experiment with interactive C++ games.',
    links: [{ label: 'Bring me to the code!', url: 'https://github.com/Presto-creator/Simple-Pong-Game-in-C-' }]
  },
  {
    id: 'retail',
    title: 'Online Retail Store Simulator',
    category: 'modern',
    featured: true,
    tags: ['C++', 'OOP'],
    image: 'images/retailstore.jpg',
    text: 'A C++ based simple online retail store simulator where the user can add and remove items from their cart, search the store by typing in what they want, and check out. Dynamically inputs objects from a text file for easy adding and removing items from store. Honors Computer Science 1 final project.',
    links: [{ label: 'Bring me to the code!', url: 'https://github.com/Presto-creator/Online-Retail-Store-Simulator' }]
  },
  {
    id: 'battleship',
    title: 'Simple Battleship Game',
    category: 'modern',
    tags: ['C++', 'Data structures'],
    image: 'images/battleship.jpg',
    text: 'An assignment from Data Structures, features a basic input version of the popular game Battleship, based in C++.',
    links: [{ label: 'Bring me to the code!', url: 'https://github.com/Presto-creator/Simple-Battleship-Game' }]
  },
  {
    id: 'lottery',
    title: 'Lottery Simulator',
    category: 'modern',
    tags: ['C++'],
    image: 'images/lotterysim.jpg',
    text: "Simple C++ Lottery Simulator is a Honors Computer Science 1 project 1 completed. The user inputs 5 numbers 1-99, the lottery numbers get generated, then the user's numbers and the lottery numbers are compared and the simulator ends. Features basic input checking and array swapping",
    links: [{ label: 'Bring me to the code!', url: 'https://github.com/Presto-creator/Simple-C-Lottery-Simulator' }]
  },

  {
    id: 'vent-escape',
    title: 'Vent Escape',
    category: 'first',
    tags: ['Lua', 'Roblox'],
    image: 'images/pic02.jpg',
    text: 'A strategy filled parkour jail escape game where the player has to use brains and trial and error to escape via vent system',
    links: [{ label: 'The Game', url: 'https://www.roblox.com/games/246115622/Vent-Escape-V0-1-8-ALPHA' }]
  },
  {
    id: 'lava-boat',
    title: 'Lava Boat Ride Survival',
    category: 'first',
    tags: ['Lua', 'Roblox'],
    image: 'images/pic03.jpg',
    text: 'This is a simple ride-a-boat game, where a player can choose a "boat" to ride a rollercoaster of "lava"',
    links: [{ label: 'The Game', url: 'https://www.roblox.com/games/296801756/Lava-Boat-Ride-Survival-V0-5' }]
  },
  {
    id: 'sprint-v2',
    title: 'Robloxian Sprint V2',
    category: 'first',
    tags: ['Lua', 'Roblox'],
    image: 'images/pic04.jpg',
    text: 'The third iteration of my Sprint game series, with larger maps. This is a parkour game where the player has to get past various obstacles to advance through the game.',
    links: [
      { label: 'The Game', url: 'https://www.roblox.com/games/387590282/Robloxian-Sprint-V0-60-PUBLIC-ALPHA-TESTING' }
    ]
  },
  {
    id: 'sprint',
    title: 'Robloxian Sprint',
    category: 'first',
    tags: ['Lua', 'Roblox'],
    image: 'images/pic05.jpg',
    text: 'The second iteration of my Sprint game series, where the player has to complete various obstacle courses to progress through the game.',
    links: [{ label: 'The Game', url: 'https://www.roblox.com/games/296504192/Robloxian-Sprint-V0-50' }]
  },
  {
    id: 'pixelated-sprint',
    title: 'Pixelated Sprint',
    category: 'first',
    tags: ['Lua', 'Roblox'],
    image: 'images/pic06.jpg',
    text: 'The original sprint parkour game I created when I started truly experimenting with the Roblox Studio engine. This is a parkour game with textures based off the popular game "Minecraft", and sets the standard for my Sprint game series. Players have to pass obstacle courses to progress through the game.',
    links: [{ label: 'The Game', url: 'https://www.roblox.com/games/226050958/Pixelated-Sprint-Remastered-V0-6' }]
  },
  {
    id: 'tech-team-app',
    title: 'Tech Team App',
    category: 'first',
    tags: ['iOS', 'Firebase'],
    image: 'images/pic06.jpg',
    text: 'The last of my iOS development attempts, was an app for my High School Tech Team. This app was planned to allow the team to message eachother privately and publically. It was also going to have a "Tips and Tricks" section, in which known and newly learned tips and tricks for problems faced could be published. Lastly, it was going to have an "Announcements" section, where the Lead Tech Specialist could send messages to the entire team. However, this app was unable to be completed due to hardware and internet issues, as I struggled to figure out how Google Firebase worked, and was eventually told to drop the project in early 2018. As a result of programming this on a school computer and losing access to the email used to store the backup, I no longer have the files.',
    links: []
  },
  {
    id: 'email-sim',
    title: 'Email Simulator',
    category: 'first',
    tags: ['iOS', 'Unity'],
    image: 'images/pic06.jpg',
    text: 'A cookie clicker based game where the player has to click an email symbol to "generate emails". Project was started then scrapped in 2016 when I became sidetracked with school and building computers',
    links: []
  },
  {
    id: 'mc-pong',
    title: 'Minecraft PONG',
    category: 'first',
    tags: ['iOS', 'Unity'],
    image: 'images/pic06.jpg',
    text: "As the title states, this project was a minecraft themed PONG game. Prototypes and scrapped in early 2017 in favor of an app for my high school's tech team",
    links: []
  },

  {
    id: 'rockets',
    title: 'Rockets and Fuel Exhaustion',
    note: 'Dynamics · UW-Stout Research Day 2021',
    category: 'other',
    tags: ['Physics', 'Research'],
    image: 'images/rocketsfuelexhaustppt.jpg',
    text: 'A physics project done by a friend and I where we thought it would be interesting to do a simple estimation of the SpaceX Falcon-9 rocket. We wanted to figure out how much time it takes the rocket to reach the end of the atmosphere, partially ignoring air resistance and curvature of the Earth.',
    links: [
      { label: 'Research Day Recording', url: 'https://www.youtube.com/watch?v=6Qb_cGHjvB0' },
      { label: 'Original Recording', url: 'https://www.youtube.com/watch?v=k-w5NYTZ-X0' }
    ]
  },
  {
    id: 'golf',
    title: 'Golf Ball Simulator',
    note: 'Dynamics',
    category: 'other',
    featured: true,
    tags: ['Physics', 'Dynamics'],
    image: 'images/golfbalsim.jpg',
    text: 'A golf swing simulator project done in powerpoint. We took three seperate clubs, and calculated how much force we would need to hit a golf ball to a desired distance. Assumptions: Air resistance is negligble, a golf club is a simple pendulum',
    links: [{ label: 'The Recording', url: 'https://www.youtube.com/watch?v=aFF44s5QR-s' }]
  },
  {
    id: 'extra-credit',
    title: 'This Class should have Extra Credit',
    note: 'Public Speaking',
    category: 'other',
    tags: ['Public speaking'],
    image: 'images/pic07.jpg',
    text: 'Persurasive speech for my Fundamentals of Public Speaking class, where I chose the unique approach to convince the professor to allow extra credit in his class. At the end of my speech when I gave it, he heavily implied that he was "upset" because he "now had to rethink his entire teaching style and curriculum".',
    links: []
  },
  {
    id: 'knuckle',
    title: 'The Knuckle Ball',
    note: 'Dynamics',
    category: 'other',
    tags: ['Physics', 'Dynamics'],
    image: 'images/knuckball.jpg',
    text: 'A physics project where we calculated how much force we would need to hit a knuckle ball into a specific area of a goalie net. We calculated it both with and without air resistance',
    links: [{ label: 'The Recording', url: 'https://www.youtube.com/watch?v=lDWc87S-9xI' }]
  },
  {
    id: 'bike-gears',
    title: 'Kinematics for Bike Gears',
    note: 'Dynamics',
    category: 'other',
    tags: ['Physics', 'Kinematics'],
    image: 'images/bikegears.jpg',
    text: 'A physics project where we calculate an efficient set of bike gears',
    links: [{ label: 'The Recording', url: 'https://www.youtube.com/watch?v=jpbrv8KuQBg' }]
  },
  {
    id: 'campaign-2020',
    title: 'Trump, Biden, and Campaigning in 2020',
    note: 'Media and Politics in the US',
    category: 'other',
    tags: ['Political science'],
    image: 'images/trumpbidenppt.jpg',
    text: "A political science project focusing on Trump and Biden's campaigns in 2020 and how effective they were",
    links: [{ label: 'The Recording', url: 'https://www.youtube.com/watch?v=Qw4mprR0q2Q' }]
  }
];

export const nonCodingArchive = 'https://github.com/Presto-creator/Non-Coding-Projects';

export const featured = [
  'self-driving',
  'vibetech',
  'phoenix',
  'car-rental',
  'asteroid',
  'ssd',
  'retail',
  'golf',
  'pong'
].map(id => projects.find(p => p.id === id) as Project);
export const byCategory = (key: CategoryKey) => projects.filter(p => p.category === key);

stats.forEach(s => {
  if (s.fromProjects) s.value = projects.length;
});

export const categoryKeys = Object.keys(categories) as CategoryKey[];
