import { useState } from 'react'
import Panel from './Panel.jsx'
import './App.css'

// ---- BLOG POSTS (editable, newest first) ----
// Each: { title, date, tags: [..], excerpt, body: [para, para, ...], cover }
// `cover` is a placeholder block color for now — swap for an image URL later.
const POSTS = [
  {
    title: 'i want to do everything, so i do nothing',
    date: 'June 7, 2026',
    tags: ['reflection', 'mindset'],
    cover: '#e88fb8',
    excerpt:
      "I want to do everything, so I do nothing. Someone told me this quote a while back, and it really struck a nerve with me.",
    body: [
      "I want to do everything, so I do nothing. Someone told me this quote a while back, and it really struck a nerve with me. It resonated deeply because, throughout my life, I've wanted to pursue so many different paths. My parents weren't the type to tell me to go be a doctor or a lawyer, which was both a good and a bad thing. I had total freedom to pursue whatever I wanted, but with that freedom came an overwhelming number of possibilities.",
      "I remember in kindergarten wanting to be an extremely talented pianist. Then in 5th grade, I wanted to be a slime entrepreneur. Later, I wanted to own a clothing boutique. In high school, I wanted to go into tech. Now, it's content creation. Truly, the possibilities felt endless, and I had no idea what to choose.",
      "I would spend endless amounts of time researching ways to mentally carve out my own path and visualize it in the real world. I'd consume content from people who had already achieved the life I wanted, trying to map out exactly what they did to get there. But the truth is, no path is ever the same. You can hear the same advice over and over again, or you can actually start. Start forging your own path toward your dream life.",
      "This is something I had to realize: you're the only person in control of your life. Sure, people can give you advice and tips that make the path easier—or at least easier to visualize—but you're the only one who can actually make it happen.",
      'I remember explaining to my mentor all the things I wanted to achieve. I wanted to start a dropshipping store, launch a website agency, create content, and a dozen other things. I had so many dreams that I became overwhelmed by the sheer number of options. And then she told me six simple words: "Just pick one and do it."',
      "After that, a strange sense of clarity flooded my brain. It doesn't matter if it doesn't work out. The only things I would've lost are time and money. But in my book, the pros outweigh the cons. The biggest pro is that I actually started. I stopped sitting on the sidelines imagining different versions of my life and put all my effort into one thing.",
      "Because at the end of the day, the biggest risk isn't choosing the wrong path. It's never choosing one at all.",
    ],
  },
  {
    title: 'side quests',
    date: 'May 18, 2026',
    tags: ['travel', 'solo'],
    cover: '#b6a1e0',
    excerpt:
      "Recently, my friends and I went on a trip to San Francisco, where one of my friends lives. By the end of the trip, they were totally sick of exploring.",
    body: [
      "Recently, my friends and I went on a trip to San Francisco, where one of my friends lives. By the end of the trip, they were totally sick of exploring—which is fair, considering we'd been there for a week at that point. But I didn't feel like I had explored enough. I hadn't side-quested enough. So I decided not to wait for them and just go alone. A 19-year-old girl exploring a brand-new city, completely unfamiliar and unknown to her. So that's exactly what I did.",
      "I went online and searched for events happening nearby, and what I found was crazy: a hackathon right in the city hosted by GitHub. I immediately signed up, got accepted, and spent the day hacking away with new people, eating ridiculously good food, and learning a whole bunch of new things.",
      "And after the hackathon, you didn't think I went straight back to the house, did you? Of course not. I went exploring some more. And you wouldn't guess what happened next. I somehow walked right into a public rave concert. With my heavy laptop still on my back and a bag full of hackathon merch, I raved away with a bunch of complete strangers.",
      "Those two days I spent exploring by myself completely changed the way I think. I realized I don't need to wait for other people to do the things I want to do. I don't need a group to try something new, go somewhere interesting, or chase a random opportunity. If I want to do something, I'll just do it alone. And honestly, some of the best memories I've made have come from those little solo side quests.",
    ],
  },
]

// Each hotspot has:
//  - box:   clickable region (% of the room image: left/top/width/height).
//           Sized to the glowing object's bounds in each hover PNG = no dead zones.
//  - hover: a pre-composited full-room image with that object's glow baked in.
//  - nav:   the label for the matching nav button below the room.
//
//   piano   -> left 14, top 39, width 15, height 31   (plant + body + keyboard + bench)
//   violin  -> left 26, top 31, width 23, height 32   (sofa, armrest to armrest)
//   avocado -> left 57, top 35, width 13, height 27   (full bean bag)
//   desk    -> left 67, top 44, width 21, height 32   (desk + monitor + chair + plant)
const HOTSPOTS = [
  {
    key: 'piano',
    label: 'About Me',
    nav: 'ABOUT',
    box: { left: 14, top: 39, width: 15, height: 31 },
    hover: '/piano-hover.png',
  },
  {
    key: 'violin',
    label: 'Resume & Contact',
    nav: 'RESUME',
    box: { left: 26, top: 31, width: 23, height: 32 },
    hover: '/couch-hover.png',
  },
  {
    key: 'avocado',
    label: 'Creative Corner',
    nav: 'PROJECTS',
    box: { left: 57, top: 35, width: 13, height: 27 },
    hover: '/avocado-hover.png',
  },
  {
    key: 'desk',
    label: 'Blog',
    nav: 'BLOG',
    box: { left: 67, top: 44, width: 21, height: 32 },
    hover: '/desk-hover.png',
  },
]

// Panel content, pulled from portfolio-content.md.
// Fun facts — shared by the About Me panel and the scroll-down section.
const FUN_FACTS = [
  "president of bentley chamber orchestra 🎻 — i've been playing piano since i was 5 and violin since i was 8 (forced to learn but very very grateful for it). i picked up bass guitar in highschool and started playing in my jazz ensemble — a shift from classical music but i enjoyed it so so much",
  "my friends say i'm always on my computer but i really do love being outside — rock climbing, pickleball, tennis, working out",
  "i'm into web dev, game design (roblox), minecraft, stardew valley, going to hackathons, and really interested in UI/UX",
  'i also draw, do various crafts, photography, film, and fashion design',
  "i'm a huge foodie — my favorite cuisine has to be hong kong food",
  'my lifelong dream is to travel, share my experiences, and keep learning and growing every day',
]

const SECTIONS = {
  piano: {
    title: 'About Me',
    body: (
      <>
        <p>hey, i'm stephy :)</p>
        <p>
          i'm an undergraduate cis student at bentley university. i like building
          things that let me express my creativity and silliness. on top of that
          i'm a chronic hobby collector and music lover
        </p>
        <h3>fun facts</h3>
        <ul>
          {FUN_FACTS.map((fact, i) => (
            <li key={i}>{fact}</li>
          ))}
        </ul>
      </>
    ),
  },
  violin: {
    title: 'Resume & Contact',
    body: (
      <>
        <h3>education</h3>
        <p>
          Bentley University — B.S. Computer Information Systems
          <br />
          Expected May 2029 · GPA 3.80 · President's List (Fall 2025)
        </p>
        <h3>experience</h3>
        <p>
          <strong>XR Studio Assistant</strong> — Bentley Academic Technology
          Center (Jan 2026–present)
          <br />
          maintains vr/xr equipment, supports classes and projects in xr/vr
          applications
        </p>
        <p>
          <strong>BentleyPlus Educator</strong> — Bentley University (Jan
          2026–present)
          <br />
          mentors students in leadership, designs workshops and social media
          content
        </p>
        <p>
          <strong>Coding Coach</strong> — Code Wiz, Quincy (Jul 2024–Jan 2026)
          <br />
          taught 100+ kids (ages 6–17) python, java, c++, scratch, roblox studio,
          minecraft modding
        </p>
        <p>
          <strong>Film Production Intern</strong> — Institute of Contemporary
          Art, Boston (Oct 2022–Apr 2024)
          <br />
          filming, editing, production setup, scripting, research
        </p>
        <p>
          <strong>Co-Founder & Project Lead</strong> — ArthRelief (Mar 2024–Apr
          2025)
          <br />
          raised $600+ for arthritis relief, coordinated outreach with local orgs
        </p>
        <h3>skills</h3>
        <p>
          HTML, CSS, JavaScript, Python, Arduino
          <br />
          Canva, Adobe CC, Final Cut Pro, Microsoft Office
          <br />
          interests: data science, machine learning, web dev, xr/vr, film, tennis
        </p>
        <h3>contact</h3>
        <p>
          📧 sdai@falcon.bentley.edu
          <br />
          💼 LinkedIn:{' '}
          <a
            href="https://www.linkedin.com/in/stephydai286/"
            target="_blank"
            rel="noopener noreferrer"
          >
            linkedin.com/in/stephydai286
          </a>
          <br />
          📍 Milton, MA
        </p>
      </>
    ),
  },
  avocado: {
    title: 'Creative Corner / Projects',
    body: (
      <>
        <p>
          <strong>Mushroom Classification Model</strong> — Python, Scikit-learn
          <br />
          ml model that classifies mushrooms as edible or poisonous using
          physical features. tried decision tree vs SVM. spoiler: neither killed
          anyone.
        </p>
        <p>
          <strong>Noctura</strong> — Sleep Monitoring System
          <br />
          heart rate based sleep tracker using arduino sensors + embedded
          hardware. built the backend, connected everything together with the
          team.
        </p>
        <p>
          <strong>Bathroom Buddy</strong> — Public Bathroom Locator
          <br />
          web app to find and review public restrooms. yes, really. hackathon
          project. led backend dev, integrated apis, managed mongodb database.
        </p>
        <p className="muted">(more coming soon)</p>
      </>
    ),
  },
  // desk → Blog is handled separately (see POSTS + the blog overlay below)
}

const NEWS = [
  {
    role: 'XR Studio Assistant',
    org: 'Bentley Academic Technology Center',
    desc: 'working in the xr studio helping students and faculty actually use the vr/xr gear',
  },
  {
    role: 'BentleyPlus Educator',
    org: 'Bentley University',
    desc: 'bringing wellbeing practices to campus + managing the bentleyplus social media',
  },
  {
    role: 'Coding Coach',
    org: 'Code Wiz (summers/breaks)',
    desc: 'passing on game dev and coding knowledge to kids of all ages',
  },
  {
    role: 'Co-Founder',
    org: 'ArthRelief (Mar 2024–Apr 2025)',
    desc: 'raised $600+ for arthritis relief, coordinated outreach with local orgs',
  },
]

// Scattered pixel sparkles for the navy background — generated once, varying
// position / size / opacity so they read as subtle stars (like the room's "+").
const STAR_GLYPHS = ['+', '+', '+', '✦', '·']
const STARS = Array.from({ length: 70 }, () => ({
  top: +(Math.random() * 100).toFixed(2),
  left: +(Math.random() * 100).toFixed(2),
  size: +(6 + Math.random() * 13).toFixed(1),
  opacity: +(0.1 + Math.random() * 0.35).toFixed(2),
  glyph: STAR_GLYPHS[Math.floor(Math.random() * STAR_GLYPHS.length)],
}))

// Tag chips, reused by cards and the full post
function Tags({ tags }) {
  return (
    <div className="tag-row">
      {tags.map((t) => (
        <span className="tag" key={t}>
          {t}
        </span>
      ))}
    </div>
  )
}

// Blog index — responsive grid of post cards
function BlogIndex({ posts, onOpen }) {
  return (
    <div className="blog-grid">
      {posts.map((p, i) => (
        <button
          type="button"
          className="blog-card"
          key={p.title}
          onClick={() => onOpen(i)}
        >
          <div className="blog-cover" style={{ background: p.cover }} />
          <div className="blog-card-text">
            <h3 className="blog-card-title">{p.title}</h3>
            <p className="blog-date">{p.date}</p>
            <p className="blog-excerpt">{p.excerpt}</p>
            <Tags tags={p.tags} />
          </div>
        </button>
      ))}
    </div>
  )
}

// Full post view — optional "back to all posts" link when opened from the index
function BlogPost({ post, onBack }) {
  return (
    <article className="blog-post">
      {onBack && (
        <button type="button" className="blog-back" onClick={onBack}>
          ← back to all posts
        </button>
      )}
      <h2 className="blog-post-title">{post.title}</h2>
      <p className="blog-date">{post.date}</p>
      <Tags tags={post.tags} />
      <div className="blog-post-body">
        {post.body.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </article>
  )
}

function App() {
  const [active, setActive] = useState(null) // hovered object (glow)
  const [openKey, setOpenKey] = useState(null) // open panel section
  // blog overlay: null | { mode: 'index' } | { mode: 'post', index, fromIndex }
  const [blogView, setBlogView] = useState(null)

  const openPanel = (key) => setOpenKey(key)
  const closePanel = () => setOpenKey(null)
  const openBlogIndex = () => setBlogView({ mode: 'index' })
  const openBlogPost = (index, fromIndex = false) =>
    setBlogView({ mode: 'post', index, fromIndex })
  const closeBlog = () => setBlogView(null)

  return (
    <main className="page">
      <div className="stars" aria-hidden="true">
        {STARS.map((s, i) => (
          <span
            key={i}
            className="star"
            style={{
              top: `${s.top}%`,
              left: `${s.left}%`,
              fontSize: `${s.size}px`,
              opacity: s.opacity,
            }}
          >
            {s.glyph}
          </span>
        ))}
      </div>

      <header className="intro">
        <h1 className="title">STEPHY DAI</h1>
        <p className="tagline">
          computer information systems student • musician, maker, and programmer
        </p>
        <p className="subtagline">
          click the piano, violin, avocado, or desk to explore my room!
        </p>
      </header>

      <div className="room-stage">
        <img
          className="room"
          src="/room-cleanhd.png"
          alt="A cozy 8-bit isometric bedroom with a piano, violin on a green sofa, an avocado bean bag, and a desk."
        />

        {/* pre-composited hover images (glow already baked in & aligned).
            Stacked over the base; the matching one fades in on hover. */}
        {HOTSPOTS.map((h) => (
          <img
            key={`hover-${h.key}`}
            className={`room-hover ${active === h.key ? 'is-on' : ''}`}
            src={h.hover}
            alt=""
            aria-hidden="true"
          />
        ))}

        {/* clickable / hoverable hotspot regions */}
        {HOTSPOTS.map((h) => (
          <button
            key={h.key}
            type="button"
            className="hotspot"
            style={{
              left: `${h.box.left}%`,
              top: `${h.box.top}%`,
              width: `${h.box.width}%`,
              height: `${h.box.height}%`,
            }}
            onMouseEnter={() => setActive(h.key)}
            onMouseLeave={() => setActive((c) => (c === h.key ? null : c))}
            onFocus={() => setActive(h.key)}
            onBlur={() => setActive((c) => (c === h.key ? null : c))}
            onClick={() =>
              h.key === 'desk' ? openBlogPost(0) : openPanel(h.key)
            }
            aria-label={h.label}
          >
            <span
              className={`tooltip ${h.key === 'desk' ? 'tooltip-wide' : ''}`}
            >
              {h.key === 'desk' ? (
                <>
                  Blog
                  <span className="tooltip-sub">latest post</span>
                </>
              ) : (
                h.label
              )}
            </span>
          </button>
        ))}
      </div>

      <nav className="nav">
        {HOTSPOTS.map((h) => (
          <button
            key={`nav-${h.key}`}
            type="button"
            className="nav-btn"
            onMouseEnter={() => setActive(h.key)}
            onMouseLeave={() => setActive((c) => (c === h.key ? null : c))}
            onClick={() =>
              h.key === 'desk' ? openBlogIndex() : openPanel(h.key)
            }
          >
            {h.nav}
          </button>
        ))}
      </nav>

      <p className="scroll-cue">▼ SCROLL ▼</p>

      <section className="about-card">
        <div className="polaroid">
          <span className="tape" aria-hidden="true" />
          <img src="/avatar.png" alt="Pixel-art portrait of Stephy" />
        </div>
        <div className="about-text">
          <h2>ABOUT ME</h2>
          <p>hey, i'm stephy :)</p>
          <p>
            i'm an undergraduate cis student at bentley university. i like
            building things that let me express my creativity and silliness. on
            top of that i'm a chronic hobby collector and music lover
          </p>
        </div>
        <span className="about-arrow" aria-hidden="true">
          ▶
        </span>
      </section>

      <section className="scroll-section">
        <div className="info-card">
          <h2 className="card-title">✨ FUN FACTS</h2>
          <ul className="fun-list">
            {FUN_FACTS.map((fact, i) => (
              <li key={i}>{fact}</li>
            ))}
          </ul>
        </div>

        <div className="news">
          <h2 className="card-title">📰 NEWS</h2>
          <ul className="news-list">
            {NEWS.map((n) => (
              <li key={n.role} className="news-item">
                <h3>{n.role}</h3>
                <p>
                  <span className="news-org">{n.org}</span> — {n.desc}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {openKey && (
        <Panel title={SECTIONS[openKey].title} onClose={closePanel}>
          {SECTIONS[openKey].body}
        </Panel>
      )}

      {blogView && (
        <Panel title="Blog" onClose={closeBlog}>
          {blogView.mode === 'index' ? (
            <BlogIndex posts={POSTS} onOpen={(i) => openBlogPost(i, true)} />
          ) : (
            <BlogPost
              post={POSTS[blogView.index]}
              onBack={blogView.fromIndex ? openBlogIndex : null}
            />
          )}
        </Panel>
      )}
    </main>
  )
}

export default App
