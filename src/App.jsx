import { useState, useEffect } from 'react'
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
    hoverBase: 'piano-hover',
  },
  {
    key: 'violin',
    label: 'Resume & Contact',
    nav: 'RESUME',
    box: { left: 26, top: 31, width: 23, height: 32 },
    hoverBase: 'couch-hover',
  },
  {
    key: 'avocado',
    label: 'Projects',
    nav: 'PROJECTS',
    box: { left: 57, top: 35, width: 13, height: 27 },
    hoverBase: 'avocado-hover',
  },
  {
    key: 'desk',
    label: 'Blog',
    nav: 'BLOG',
    box: { left: 67, top: 44, width: 21, height: 32 },
    hoverBase: 'desk-hover',
  },
]

const roomSrc = (base, theme) =>
  theme === 'day' ? `/${base}.png` : `/${base}-${theme}.png`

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
    title: 'Projects',
    wide: true,
    body: (
      <div className="proj-grid">
        {/* Busy Bee */}
        <div className="proj-card">
          <div className="proj-card-img proj-card-img--mascot">
            <img src="/proj-busybee.png" alt="Busy Bee pixel mascot" />
            <span className="proj-badge">2ND</span>
          </div>
          <div className="proj-card-body">
            <span className="proj-label">Merrimack FIDHacks 2026</span>
            <h3 className="proj-title">Busy Bee</h3>
            <p className="proj-desc">
              A garden-themed personal growth tracker — log skills, build habits, and watch your
              garden grow with every micro-win, with AI-assisted reflection. Led UI/UX and pixel
              visual design on a 5-person team.
            </p>
            <div className="proj-tags">
              {['React', 'Gemini API', 'Supabase', 'UI/UX'].map(t => (
                <span key={t} className="proj-tag">{t}</span>
              ))}
            </div>
            <div className="proj-footer">
              <div className="proj-links">
                <a href="https://devpost.com/software/busy-bee-gfqopm" className="proj-link" target="_blank" rel="noopener noreferrer">DEVPOST ↗</a>
                <a href="https://github.com/zianam/Busy-Bee" className="proj-link" target="_blank" rel="noopener noreferrer">GITHUB ↗</a>
              </div>
              <span className="proj-year">2026</span>
            </div>
          </div>
        </div>

        {/* Unboxd */}
        <div className="proj-card">
          <div className="proj-card-img proj-card-img--cover">
            <img src="/proj-unboxd.png" alt="Unboxd app screenshot" />
          </div>
          <div className="proj-card-body">
            <span className="proj-label">BostonHacks 2025</span>
            <h3 className="proj-title">Unboxd</h3>
            <p className="proj-desc">
              An AI-powered barter platform for figurine collectors — type an item and Gemini
              auto-fills its value and type, then a matcher ranks fair trades by value and
              preferences. Full-stack build (React, Node/Express, Postgres); I worked on
              full-stack + UI.
            </p>
            <div className="proj-tags">
              {['React', 'Vite', 'Node/Express', 'PostgreSQL', 'Gemini API'].map(t => (
                <span key={t} className="proj-tag">{t}</span>
              ))}
            </div>
            <div className="proj-footer">
              <div className="proj-links">
                <a href="https://devpost.com/software/figurinetrader" className="proj-link" target="_blank" rel="noopener noreferrer">DEVPOST ↗</a>
                <a href="https://github.com/MeMyselfAndrew/UnboxdHack" className="proj-link" target="_blank" rel="noopener noreferrer">GITHUB ↗</a>
              </div>
              <span className="proj-year">2025</span>
            </div>
          </div>
        </div>

        {/* Mushroom Classification Model */}
        <div className="proj-card">
          <div className="proj-card-img proj-card-img--cover">
            <img src="/proj-mushroom.png" alt="Mushroom classification model" />
          </div>
          <div className="proj-card-body">
            <span className="proj-label">Machine Learning</span>
            <h3 className="proj-title">Mushroom Classification Model</h3>
            <p className="proj-desc">
              A Decision Tree/SVM pipeline that classifies mushrooms as edible or poisonous with
              99.9% accuracy, built from ~21,000 cleaned records with one-hot encoded features.
            </p>
            <div className="proj-tags">
              {['Python', 'Scikit-learn', 'pandas'].map(t => (
                <span key={t} className="proj-tag">{t}</span>
              ))}
            </div>
            <div className="proj-footer">
              <div className="proj-links">
                <a href="https://colab.research.google.com/drive/1fxglAXuNpTQAs32F4dDJJcEdMYq5ZPjR?usp=sharing" className="proj-link" target="_blank" rel="noopener noreferrer">COLAB ↗</a>
              </div>
              <span className="proj-year">2026</span>
            </div>
          </div>
        </div>
      </div>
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

// Pixel clouds — positioned in the upper "sky" area, tinted by --cloud-color per theme.
// 3 always-visible (edges), 3 desktop-only (.cloud-desktop, hidden ≤700px).
const CLOUDS = [
  { mask: '/cloud1.png', width: 170, height: 70, top: '3%',  left: '-2%', opacity: 0.55 },
  { mask: '/cloud2.png', width: 185, height: 75, top: '0%',  left: '28%', opacity: 0.48, desktopOnly: true },
  { mask: '/cloud3.png', width: 155, height: 65, top: '2%',  left: '72%', opacity: 0.52, desktopOnly: true },
  { mask: '/cloud2.png', width: 148, height: 60, top: '18%', left: '4%',  opacity: 0.44 },
  { mask: '/cloud1.png', width: 138, height: 55, top: '7%',  left: '56%', opacity: 0.45, desktopOnly: true },
  { mask: '/cloud3.png', width: 132, height: 53, top: '1%',  left: '89%', opacity: 0.50 },
]

// Scattered pixel sparkles for the navy background — generated once, varying
// position / size / opacity so they read as subtle stars (like the room's "+").
const STAR_GLYPHS = ['+', '+', '+', '✦', '·']
const STARS = Array.from({ length: 230 }, () => ({
  top: +(Math.random() * 100).toFixed(2),
  left: +(Math.random() * 100).toFixed(2),
  size: +(6 + Math.random() * 13).toFixed(1),
  opacity: +(0.22 + Math.random() * 0.13).toFixed(2),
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

function LoadingScreen({ fading }) {
  const [dots, setDots] = useState('')

  useEffect(() => {
    const id = setInterval(() => {
      setDots(d => (d.length >= 3 ? '' : d + '.'))
    }, 400)
    return () => clearInterval(id)
  }, [])

  return (
    <div className={`loading-overlay${fading ? ' loading-fading' : ''}`}>
      <img
        className="loading-cat"
        src="/catlogo.png"
        alt=""
        aria-hidden="true"
      />
      <p className="loading-text">loading{dots}</p>
    </div>
  )
}

function App() {
  const [active, setActive] = useState(null) // hovered object (glow)
  const [openKey, setOpenKey] = useState(null) // open panel section
  // blog overlay: null | { mode: 'index' } | { mode: 'post', index, fromIndex }
  const [blogView, setBlogView] = useState(null)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [fading, setFading] = useState(false)
  const [theme, setTheme] = useState('day')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const t1 = setTimeout(() => setFading(true), 2000)
    const t2 = setTimeout(() => {
      setLoading(false)
      document.body.style.overflow = ''
    }, 2500)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      document.body.style.overflow = ''
    }
  }, [])

  const openPanel = (key) => setOpenKey(key)
  const closePanel = () => setOpenKey(null)
  const openBlogIndex = () => setBlogView({ mode: 'index' })
  const openBlogPost = (index, fromIndex = false) =>
    setBlogView({ mode: 'post', index, fromIndex })
  const closeBlog = () => setBlogView(null)

  return (
    <>
      {loading && <LoadingScreen fading={fading} />}
      <main className="page">

      <nav className="top-nav">
        <button type="button" className="top-nav-btn" onClick={() => openPanel('piano')}>About</button>
        <button type="button" className="top-nav-btn" onClick={() => openPanel('avocado')}>Projects</button>
        <button type="button" className="top-nav-btn" onClick={openBlogIndex}>Blog</button>
        <button type="button" className="top-nav-btn" onClick={() => openPanel('violin')}>Contact</button>
      </nav>

      <div className="corner-logo">
        <span className="corner-name">子恩</span>
        <img src="/catlogo.png" alt="" className="corner-cat" />
      </div>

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

      <div className="landing">
      <div className="clouds" aria-hidden="true">
        {CLOUDS.map((c, i) => (
          <div
            key={i}
            className={`cloud${c.desktopOnly ? ' cloud-desktop' : ''}`}
            style={{
              '--cloud-mask': `url(${c.mask})`,
              width: `${c.width}px`,
              height: `${c.height}px`,
              top: c.top,
              left: c.left,
              opacity: c.opacity,
            }}
          />
        ))}
      </div>
      <div className="hero-layout">
        <div className="hero-left">
          <p className="site-name">Stephy Dai</p>
          <p className="site-bio">CIS @ Bentley. I design intuitive interfaces, build AI-powered projects, and prototype creative ideas that blend technical problem-solving with thoughtful design.</p>
          <div className="socials-box">
            <p className="socials-heading">Socials</p>
            <a
              href="https://github.com/waphi"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <img src="/socials/github.png" alt="" className="social-icon" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/stephydai286/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <img src="/socials/linkedin.png" alt="" className="social-icon" />
              <span>LinkedIn</span>
            </a>
            <a href="mailto:sdai@falcon.bentley.edu" className="social-link">
              <img src="/socials/mail.png" alt="" className="social-icon" />
              <span>Mail</span>
            </a>
          </div>

          <div className="theme-switcher">
            {['day', 'sunset', 'night'].map((t) => (
              <button
                key={t}
                type="button"
                className={`theme-btn${theme === t ? ' theme-btn--active' : ''}`}
                onClick={() => setTheme(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="hero-right">
          <h1 className="room-label">inside my room!</h1>
          <div className="room-stage">
            <img
              className="room"
              src={roomSrc('room-cleanhd', theme)}
              alt="A cozy 8-bit isometric bedroom with a piano, violin on a green sofa, an avocado bean bag, and a desk."
            />
            {HOTSPOTS.map((h) => (
              <img
                key={`hover-${h.key}`}
                className={`room-hover ${active === h.key ? 'is-on' : ''}`}
                src={roomSrc(h.hoverBase, theme)}
                alt=""
                aria-hidden="true"
              />
            ))}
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
                  h.key === 'desk' ? openBlogIndex() : openPanel(h.key)
                }
                aria-label={h.label}
              >
                <span
                  className={`tooltip ${h.key === 'desk' ? 'tooltip-wide' : ''}`}
                >
                  {h.key === 'desk' ? (
                    <>
                      Blog
                      <span className="tooltip-sub">all posts</span>
                    </>
                  ) : (
                    h.label
                  )}
                </span>
              </button>
            ))}
          </div>
          <p className="room-hint">
            click around my room to learn more about me!<br />
            hint: piano, avocado, couch, desk
          </p>
        </div>
      </div>

      <p className="scroll-cue">▼ SCROLL ▼</p>
      </div>{/* /landing */}

      <section className="scroll-section">
        <div className="info-card intro-card">
          <img
            src="/profilepic.jpg"
            alt="Stephy Dai"
            className="intro-photo"
          />
          <div className="intro-text">
            <h2 className="card-title">hi, i'm stephy!</h2>
            <p className="intro-bio">
              hi! i'm stephy dai, a 19-year-old CIS (computer information systems)
              student at bentley university. i enjoy building datasets for machine
              learning and experience design (ui/ux). outside of that, i love
              picking up all kinds of hobbies — clay sculpture, 3d design,
              filmmaking, robotics, and music. all in all, i'm just a simple girl
              who loves combining tech and art to make something unique and fun :)
            </p>
          </div>
        </div>
      </section>


      <section className="scroll-section">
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
        <Panel title={SECTIONS[openKey].title} onClose={closePanel} wide={!!SECTIONS[openKey].wide}>
          {openKey === 'violin' && (
            <button type="button" className="resume-download-btn" onClick={() => setResumeOpen(true)}>
              View Resume
            </button>
          )}
          {SECTIONS[openKey].body}
        </Panel>
      )}

      {resumeOpen && (
        <Panel title="Resume" onClose={() => setResumeOpen(false)} wide>
          <iframe
            src="/StephyDaiResume.pdf"
            title="Stephy Dai Resume"
            width="100%"
            style={{ height: '65vh', border: 'none', borderRadius: '8px', display: 'block' }}
          />
          <div style={{ marginTop: '0.85rem', textAlign: 'right' }}>
            <a
              href="/StephyDaiResume.pdf"
              download
              target="_blank"
              rel="noopener"
              className="resume-download-btn"
            >
              ↓ Download
            </a>
          </div>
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
    </>
  )
}

export default App
