import { useState, useEffect, useRef } from 'react'
import './App.css'

// ---- BLOG POSTS (newest first) ----
const POSTS = [
  {
    title: "i want to do everything, so i do nothing",
    date: 'June 7, 2026',
    excerpt:
      "Someone told me this quote a while back, and it really struck a nerve with me...",
    body: [
      "I want to do everything, so I do nothing. Someone told me this quote a while back, and it really struck a nerve with me. It resonated deeply because, throughout my life, I've wanted to pursue so many different paths. My parents weren't the type to tell me to go be a doctor or a lawyer, which was both a good and a bad thing. I had total freedom to pursue whatever I wanted, but with that freedom came an overwhelming number of possibilities.",
      "I remember in kindergarten wanting to be an extremely talented pianist. Then in 5th grade, I wanted to be a slime entrepreneur. Later, I wanted to own a clothing boutique. In high school, I wanted to go into tech. Now, it's content creation. Truly, the possibilities felt endless, and I had no idea what to choose.",
      "I would spend endless amounts of time researching ways to mentally carve out my own path and visualize it in the real world. I'd consume content from people who had already achieved the life I wanted, trying to map out exactly what they did to get there. But the truth is, no path is ever the same. You can hear the same advice over and over again, or you can actually start. Start forging your own path toward your dream life.",
      "This is something I had to realize: you're the only person in control of your life. Sure, people can give you advice and tips that make the path easier — or at least easier to visualize — but you're the only one who can actually make it happen.",
      'I remember explaining to my mentor all the things I wanted to achieve. I wanted to start a dropshipping store, launch a website agency, create content, and a dozen other things. I had so many dreams that I became overwhelmed by the sheer number of options. And then she told me six simple words: "Just pick one and do it."',
      "After that, a strange sense of clarity flooded my brain. It doesn't matter if it doesn't work out. The only things I would've lost are time and money. But in my book, the pros outweigh the cons. The biggest pro is that I actually started. I stopped sitting on the sidelines imagining different versions of my life and put all my effort into one thing.",
      "Because at the end of the day, the biggest risk isn't choosing the wrong path. It's never choosing one at all.",
    ],
  },
  {
    title: 'side quests',
    date: 'May 18, 2026',
    excerpt:
      "My friends and I went on a trip to San Francisco. By the end of the trip, they were totally sick of exploring...",
    body: [
      "Recently, my friends and I went on a trip to San Francisco, where one of my friends lives. By the end of the trip, they were totally sick of exploring — which is fair, considering we'd been there for a week at that point. But I didn't feel like I had explored enough. I hadn't side-quested enough. So I decided not to wait for them and just go alone. A girl exploring a brand-new city, completely unfamiliar and unknown to her. So that's exactly what I did.",
      "I went online and searched for events happening nearby, and what I found was crazy: a hackathon right in the city hosted by GitHub. I immediately signed up, got accepted, and spent the day hacking away with new people, eating ridiculously good food, and learning a whole bunch of new things.",
      "And after the hackathon, you didn't think I went straight back to the house, did you? Of course not. I went exploring some more. And you wouldn't guess what happened next. I somehow walked right into a public rave concert. With my heavy laptop still on my back and a bag full of hackathon merch, I raved away with a bunch of complete strangers.",
      "Those two days I spent exploring by myself completely changed the way I think. I realized I don't need to wait for other people to do the things I want to do. I don't need a group to try something new, go somewhere interesting, or chase a random opportunity. If I want to do something, I'll just do it alone. And honestly, some of the best memories I've made have come from those little solo side quests.",
    ],
  },
]

const PROJECTS = [
  {
    img: '/proj-tableau.png',
    label: 'DATA VISUALIZATION · TABLEAU PUBLIC',
    title: 'Where Chinese America Lives',
    desc: 'An interactive Tableau dashboard mapping the Chinese American diaspora across the U.S. using Census ACS estimates (2016–2024): where communities are concentrated, how fast they’re growing, and how language retention shifts by state.',
    tags: ['Tableau', 'Data Viz', 'U.S. Census ACS'],
    links: [
      { label: 'VIEW ON TABLEAU ↗', href: 'https://public.tableau.com/app/profile/stephy.dai/viz/WhereChineseAmericaLives/Dashboard1?publish=yes' },
    ],
  },
  {
    img: '/proj-busybee.png',
    label: 'MERRIMACK FIDHACKS 2026 · 2ND PLACE',
    title: 'Busy Bee',
    desc: 'A garden-themed personal growth tracker — log skills, build habits, and watch your garden grow with AI-assisted reflection. Led UI/UX and pixel visual design on a 5-person team.',
    tags: ['React', 'Gemini API', 'Supabase', 'UI/UX'],
    links: [
      { label: 'DEVPOST ↗', href: 'https://devpost.com/software/busy-bee-gfqopm' },
      { label: 'GITHUB ↗', href: 'https://github.com/zianam/Busy-Bee' },
    ],
  },
  {
    img: '/proj-unboxd.png',
    label: 'BOSTONHACKS 2025',
    title: 'Unboxd',
    desc: 'An AI-powered barter platform for figurine collectors — Gemini auto-fills item value, then a matcher ranks fair trades. Full-stack build; I worked on full-stack + UI.',
    tags: ['React', 'Node/Express', 'PostgreSQL', 'Gemini API'],
    links: [
      { label: 'DEVPOST ↗', href: 'https://devpost.com/software/figurinetrader' },
      { label: 'GITHUB ↗', href: 'https://github.com/MeMyselfAndrew/UnboxdHack' },
    ],
  },
  {
    img: '/proj-mushroom.png',
    label: 'MACHINE LEARNING',
    title: 'Mushroom Classification Model',
    desc: 'A Decision Tree/SVM pipeline that classifies mushrooms as edible or poisonous with 99.9% accuracy, from ~21,000 cleaned records.',
    tags: ['Python', 'Scikit-learn', 'pandas'],
    links: [
      { label: 'COLAB ↗', href: 'https://colab.research.google.com/drive/1fxglAXuNpTQAs32F4dDJJcEdMYq5ZPjR?usp=sharing' },
    ],
  },
  {
    img: '/games/useless-stack/assets/ui/background-main.png',
    label: 'GAME · REACT + MATTER.JS',
    title: 'Useless Stack',
    desc: "A physics-based stacking game full of intentionally useless objects — stack them as high as you can before it all comes crashing down.",
    tags: ['React', 'TypeScript', 'Matter.js'],
    links: [],
    play: '/games/useless-stack/index.html',
  },
  {
    img: '/proj-gitgarden.png',
    label: 'DASHBOARD',
    title: 'GitGarden',
    desc: 'A repo visualizer that turns your GitHub repo into a living terrarium — each file is a plant, growing with lines of code, glowing when recently changed, and wilting when forgotten.',
    tags: ['React', 'GitHub API'],
    links: [
      { label: 'GITHUB ↗', href: 'https://github.com/waphi/GitGarden' },
    ],
    play: '/projects/gitgarden/index.html',
    playLabel: 'OPEN DASHBOARD ▶',
    openInNewTab: true,
  },
]

const NEWS = [
  { role: 'XR Studio Assistant', org: 'BENTLEY ACADEMIC TECHNOLOGY CENTER', desc: 'Working in the XR studio helping students and faculty actually use the VR/XR gear.' },
  { role: 'BentleyPlus Educator', org: 'BENTLEY UNIVERSITY', desc: 'Bringing wellbeing practices to campus + managing the BentleyPlus social media.' },
  { role: 'Coding Coach', org: 'CODE WIZ (SUMMERS/BREAKS)', desc: 'Passing on game dev and coding knowledge to kids of all ages.' },
  { role: 'Co-Founder', org: 'ARTHRELIEF · MAR 2024–APR 2025', desc: 'Raised $600+ for arthritis relief, coordinated outreach with local orgs.' },
]

const CHIPS = [
  'president, bentley chamber orchestra 🎻',
  'piano since age 5',
  'violin since age 8',
  'rock climbing',
  'roblox & minecraft',
  'hackathons',
  'clay + 3d design',
  'HK food enthusiast',
]

// Each hotspot maps a room object -> the section it opens.
const HOTSPOTS = [
  { key: 'piano', tag: 'about me', target: 'about', dot: { left: '21.5%', top: '54.5%' } },
  { key: 'couch', tag: 'resume & contact', target: 'contact', dot: { left: '37.5%', top: '47%' } },
  { key: 'avocado', tag: 'projects', target: 'projects', dot: { left: '63.5%', top: '48.5%' } },
  { key: 'desk', tag: 'blog', target: 'blog', dot: { left: '77.5%', top: '60%' } },
]

function jumpTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

// Fade-up sections into view once, on mount.
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

// Types out `text` one character at a time, then leaves a blinking cursor.
function Typewriter({ text, speed = 38, startDelay = 300, className }) {
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    let i = 0
    let interval
    const startTimer = setTimeout(() => {
      interval = setInterval(() => {
        i += 1
        setCount(i)
        if (i >= text.length) {
          clearInterval(interval)
          setDone(true)
        }
      }, speed)
    }, startDelay)
    return () => {
      clearTimeout(startTimer)
      clearInterval(interval)
    }
  }, [text, speed, startDelay])

  return (
    <p className={className}>
      {text.slice(0, count)}
      <span className={`type-cursor${done ? ' blink' : ''}`}>|</span>
    </p>
  )
}

function LoadingScreen({ fading }) {
  const [dots, setDots] = useState('')

  useEffect(() => {
    const id = setInterval(() => {
      setDots((d) => (d.length >= 3 ? '' : d + '.'))
    }, 400)
    return () => clearInterval(id)
  }, [])

  return (
    <div className={`loading-overlay${fading ? ' loading-fading' : ''}`}>
      <img className="loading-cat" src="/catlogo.png" alt="" aria-hidden="true" />
      <p className="loading-text">loading{dots}</p>
    </div>
  )
}

function App() {
  useReveal()
  const [openPosts, setOpenPosts] = useState({})
  const roomCardRef = useRef(null)
  const [loading, setLoading] = useState(true)
  const [fading, setFading] = useState(false)
  const [playGame, setPlayGame] = useState(null) // { title, src } | null
  const [showResume, setShowResume] = useState(false)

  useEffect(() => {
    if (!playGame) return
    const onKey = (e) => { if (e.key === 'Escape') setPlayGame(null) }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [playGame])

  useEffect(() => {
    if (!showResume) return
    const onKey = (e) => { if (e.key === 'Escape') setShowResume(false) }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [showResume])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const t1 = setTimeout(() => setFading(true), 1400)
    const t2 = setTimeout(() => {
      setLoading(false)
      document.body.style.overflow = ''
    }, 1900)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      document.body.style.overflow = ''
    }
  }, [])

  const togglePost = (i) => setOpenPosts((p) => ({ ...p, [i]: !p[i] }))

  const onRoomMouseMove = (e) => {
    if (!roomCardRef.current) return
    const r = roomCardRef.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    roomCardRef.current.style.transform = `perspective(900px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`
  }
  const onRoomMouseLeave = () => {
    if (roomCardRef.current) roomCardRef.current.style.transform = ''
  }

  return (
    <>
      {loading && <LoadingScreen fading={fading} />}
      <main className="site">
      <nav className="nav">
        <div className="nav-logo">
          <img src="/catlogo.png" alt="" />
          <span>Stephy Dai</span>
        </div>
        <ul className="nav-links">
          <li><a onClick={() => jumpTo('about')}>About</a></li>
          <li><a onClick={() => jumpTo('process')}>Process</a></li>
          <li><a onClick={() => jumpTo('projects')}>Projects</a></li>
          <li><a onClick={() => jumpTo('blog')}>Blog</a></li>
          <li><a onClick={() => jumpTo('contact')}>Contact</a></li>
        </ul>
      </nav>

      <header className="hero wrap">
        <p className="eyebrow">CIS @ Bentley University · Boston, MA</p>
        <h1 className="headline">hi, i'm stephy dai</h1>
        <Typewriter
          className="hero-typed"
          text="cis at bentley, building fun apps, chronic hobbiest"
        />
        <p className="hero-story">
          my first "venture" started when i was 10, selling slime i'd post on instagram. then it was jewelry
          when i was 14. creativity and scrappiness have always been a big part of who i am, and i found so much
          joy in sharing my craft with anyone who was interested in it. my first spark with tech came in 6th
          grade, when i got introduced to a raspberry pi. the possibilities felt endless. i coded it to run mini
          games, show the weather, and pop up cute little messages for my friends. now instead of slime and
          jewelry, i'm building apps and trying to teach the world what i've picked up along the way. still
          selling something, i guess, just ideas now instead of diy crafts.
        </p>
        <div className="btn-row">
          <button className="btn" onClick={() => jumpTo('projects')}>see projects ↓</button>
          <button className="btn ghost" onClick={() => jumpTo('contact')}>say hi</button>
          <button className="btn ghost" onClick={() => setShowResume(true)}>resume</button>
        </div>

        <div className="hero-visual" onMouseMove={onRoomMouseMove} onMouseLeave={onRoomMouseLeave}>
          <div className="concept-room">
            <div className="room-card" ref={roomCardRef}>
              <img src="/room-cleanhd.png" alt="Stephy's cozy pixel-art room" />
              {HOTSPOTS.map((h) => (
                <button
                  key={h.key}
                  className="room-dot"
                  style={{ left: h.dot.left, top: h.dot.top }}
                  onClick={() => jumpTo(h.target)}
                  aria-label={h.tag}
                >
                  <span className="float-tag">{h.tag}</span>
                </button>
              ))}
            </div>
            <p className="room-caption">hint: click the piano, couch, avocado chair, or desk</p>
          </div>
        </div>
      </header>

      <section className="process reveal" id="process">
        <div className="wrap">
          <p className="sec-eyebrow">HOW I WORK</p>
          <h2 className="sec-title">Tinkering, building, and shipping as one loop</h2>
          <div className="process-grid">
            <div className="process-item">
              <span className="num">01</span>
              <h3>Tinker &amp; explore</h3>
              <p>Poking at new tools, languages, and ideas until something clicks.</p>
            </div>
            <div className="process-item">
              <span className="num">02</span>
              <h3>Design &amp; prototype</h3>
              <p>Sketching flows and picking pixels — building the interface in my head first.</p>
            </div>
            <div className="process-item">
              <span className="num">03</span>
              <h3>Build &amp; test</h3>
              <p>Turning it into real code. Breaking it, fixing it, breaking it again.</p>
            </div>
            <div className="process-item">
              <span className="num">04</span>
              <h3>Ship &amp; reflect</h3>
              <p>Shipping it, writing about it, and figuring out what's next.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about reveal" id="about">
        <div className="wrap">
          <p className="sec-eyebrow">ABOUT</p>
          <h2 className="sec-title">hi, i'm stephy!</h2>
          <div className="about-grid">
            <div className="about-photo">
              <img src="/profilepic.jpg" alt="Stephy Dai" />
            </div>
            <div>
              <p className="about-bio">
                hi! i'm stephy dai, a CIS (computer information systems) student at bentley university.
                i enjoy building datasets for machine learning and experience design (ui/ux). outside of that, i love
                picking up all kinds of hobbies — clay sculpture, 3d design, filmmaking, robotics, and music. all in
                all, i'm just a simple girl who loves combining tech and art to make something unique and fun :)
              </p>
              <div className="chip-row">
                {CHIPS.map((c) => (
                  <span key={c} className="chip">{c}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="projects reveal" id="projects">
        <div className="wrap">
          <p className="sec-eyebrow">PROJECTS</p>
          <h2 className="sec-title">Things I've built</h2>
          <div className="proj-grid">
            {PROJECTS.map((p) => (
              <div className="proj-card" key={p.title}>
                <div className="proj-img">
                  <img src={p.img} alt={p.title} />
                </div>
                <div className="proj-body">
                  <span className="proj-label">{p.label}</span>
                  <h3 className="proj-title">{p.title}</h3>
                  <p className="proj-desc">{p.desc}</p>
                  <div className="proj-tags">
                    {p.tags.map((t) => <span key={t}>{t}</span>)}
                  </div>
                  <div className="proj-links">
                    {p.play && (
                      <button
                        className="proj-play-btn"
                        onClick={() =>
                          p.openInNewTab
                            ? window.open(p.play, '_blank', 'noopener,noreferrer')
                            : setPlayGame({ title: p.title, src: p.play })
                        }
                      >
                        {p.playLabel || 'PLAY ▶'}
                      </button>
                    )}
                    {p.links.map((l) => (
                      <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="blog reveal" id="blog">
        <div className="wrap">
          <p className="sec-eyebrow">BLOG</p>
          <h2 className="sec-title">the thoughts in my brain</h2>
          <div className="blog-grid">
            {POSTS.map((post, i) => (
              <article
                key={post.title}
                className={`blog-card${openPosts[i] ? ' open' : ''}`}
                onClick={() => togglePost(i)}
              >
                <p className="blog-date">{post.date}</p>
                <h3 className="blog-title">{post.title}</h3>
                <p className="blog-excerpt">{post.excerpt}</p>
                <span className="blog-more">{openPosts[i] ? 'show less ↑' : 'read more ↓'}</span>
                {openPosts[i] && (
                  <div className="blog-body">
                    {post.body.map((para, j) => <p key={j}>{para}</p>)}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="news reveal" id="news">
        <div className="wrap">
          <p className="sec-eyebrow">NEWS</p>
          <h2 className="sec-title">What I'm up to</h2>
          <div className="news-list">
            {NEWS.map((n) => (
              <div className="news-item" key={n.role}>
                <div>
                  <span className="news-role">{n.role}</span>
                  <span className="news-org">{n.org}</span>
                </div>
                <p className="news-desc">{n.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact reveal" id="contact">
        <div className="wrap">
          <p className="sec-eyebrow">CONTACT</p>
          <h2 className="sec-title">let's make something together</h2>
          <p className="lead">Always down to talk about a project, a hackathon idea, or just to say hi.</p>
          <a className="contact-email" href="mailto:sdai@falcon.bentley.edu">sdai@falcon.bentley.edu</a>
          <div className="social-row">
            <a href="https://github.com/waphi" target="_blank" rel="noopener noreferrer">
              <img src="/socials/github.png" alt="" />GitHub
            </a>
            <a href="https://www.linkedin.com/in/stephydai286/" target="_blank" rel="noopener noreferrer">
              <img src="/socials/linkedin.png" alt="" />LinkedIn
            </a>
            <a href="mailto:sdai@falcon.bentley.edu">
              <img src="/socials/mail.png" alt="" />Mail
            </a>
            <a href="/StephyDaiResume.pdf" target="_blank" rel="noopener noreferrer">
              📄 Resume
            </a>
          </div>
          <p className="footer-bottom">© 2026 STEPHY DAI · BOSTON, MA</p>
        </div>
      </section>

      <img className="cat-corner" src="/catlogo.png" alt="" />
      </main>

      {playGame && (
        <div className="game-modal-overlay" onClick={() => setPlayGame(null)}>
          <div className="game-modal" onClick={(e) => e.stopPropagation()}>
            <div className="game-modal-bar">
              <span>{playGame.title}</span>
              <button className="game-modal-close" onClick={() => setPlayGame(null)} aria-label="Close">✕</button>
            </div>
            <iframe
              className="game-modal-frame"
              src={playGame.src}
              title={playGame.title}
              allow="fullscreen"
            />
          </div>
        </div>
      )}

      {showResume && (
        <div className="game-modal-overlay" onClick={() => setShowResume(false)}>
          <div className="game-modal" onClick={(e) => e.stopPropagation()}>
            <div className="game-modal-bar">
              <span>Stephy Dai — Resume</span>
              <button className="game-modal-close" onClick={() => setShowResume(false)} aria-label="Close">✕</button>
            </div>
            <iframe
              className="game-modal-frame"
              src="/StephyDaiResume.pdf"
              title="Stephy Dai Resume"
            />
          </div>
        </div>
      )}
    </>
  )
}

export default App
