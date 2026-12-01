import React, { useEffect, useMemo, useState, useRef } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Instagram,
  Mail,
  Play,
  X,
  Sparkles,
  Flower2,
  // Menu,
  Volume2,
  VolumeX, Menu, MessageCircle
} from 'lucide-react'
import { projects } from './data/projects'
import { site } from './data/site'
import MitaliPhoto from './data/assets/images/mitaliphoto.jpg'

const filters = ['All work', 'Video Editing', 'Graphic Design', 'Ad Creative', 'Brand Design']

function Flower({ className = '' }) {
  return <span className={`flower ${className}`} aria-hidden="true"><i /><i /><i /><i /><i /><b /></span>
}

function ProjectArt({ project }) {
  if (project.thumbnail) {
    return <img className="project-image" src={project.thumbnail} alt={project.title} loading="lazy" />
  }
  return (
    <div className={`art-placeholder art-${project.tone || 'lilac'}`}>
      <span className="art-sun" />
      <span className="art-orbit" />
      <span className="art-leaf leaf-one" />
      <span className="art-leaf leaf-two" />
      <span className="art-copy">{project.sticker || 'A CREATIVE THING'}</span>
      <span className="art-mini">{project.category}</span>
      {project.type === 'video' && <span className="art-play"><Play size={20} fill="currentColor" /></span>}
      <span className="art-sparkle">✳</span>
    </div>
  )
}

// new code for ProjectCard component

function ProjectCard({
  project,
  index,
  onSelect,
  hoveredVideoId,
  setHoveredVideoId,
  unmutedVideoId,
  setUnmutedVideoId
}) {
  const videoRef = useRef(null)

  const isVideo = project.type === 'video' && project.media
  const isMuted = unmutedVideoId !== project.id

  const startPreview = () => {
    if (!isVideo) return

    setHoveredVideoId(project.id)
    setUnmutedVideoId(project.id)

    const video = videoRef.current

    if (video) {
      video.muted = false

      video.play().catch(() => {
        // If the browser blocks autoplay with sound,
        // continue playing the preview silently.
        video.muted = true
        setUnmutedVideoId(null)
        video.play().catch(() => { })
      })
    }
  }

  const stopPreview = () => {
    if (!isVideo) return

    const video = videoRef.current

    if (video) {
      video.pause()
      video.muted = true
    }

    setHoveredVideoId(current =>
      current === project.id ? null : current
    )

    setUnmutedVideoId(current =>
      current === project.id ? null : current
    )
  }

  const toggleMute = (event) => {
    event.stopPropagation()

    const video = videoRef.current
    if (!video) return

    if (isMuted) {
      setUnmutedVideoId(project.id)
      video.muted = false

      video.play().catch(() => {
        video.muted = true
        setUnmutedVideoId(null)
      })
    } else {
      setUnmutedVideoId(null)
      video.muted = true
    }
  }

  useEffect(() => {
    const video = videoRef.current
    if (!video || !isVideo) return

    if (hoveredVideoId === project.id) {
      video.play().catch(() => { })
    } else {
      video.pause()
      video.muted = true
    }
  }, [hoveredVideoId, project.id, isVideo])

  return (
    <div
      className={`project-card reveal card-${index % 3} ${project.category === 'Video Editing'
        ? 'project-card-video'
        : project.category === 'Graphic Design'
          ? 'project-card-graphic'
          : ''
        }`}
      role="button"
      tabIndex={0}
      onClick={() => onSelect(project)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onSelect(project)
        }
      }}
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
    >
      <div className="project-visual">

        {isVideo ? (
          <video
            ref={videoRef}
            className="project-video-preview"
            src={project.media}
            poster={project.thumbnail || undefined}
            muted={isMuted}
            playsInline
            loop
            preload="metadata"
          />
        ) : (
          <ProjectArt project={project} />
        )}

        {isVideo && (
          <button
            className="video-audio-toggle"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        )}

        <span className="format-tag">
          {project.category === 'Video Editing'
            ? '9:16 · REEL'
            : project.category === 'Graphic Design'
              ? '4:5 · INSTAGRAM POST'
              : ''}
        </span>

        <span className="project-open">
          <ArrowUpRight size={19} />
        </span>
      </div>

      <div className="project-meta">
        <div>
          <span className="project-category">{project.category}</span>
          <h3>{project.title}</h3>
        </div>
        <span className="project-number">
          0{project.id}
        </span>
      </div>
    </div>
  )
}


function App() {
  const [activeFilter, setActiveFilter] = useState('All work')
  const [selected, setSelected] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [hoveredVideoId, setHoveredVideoId] = useState(null)
  const [unmutedVideoId, setUnmutedVideoId] = useState(null)

  const visibleProjects = useMemo(() => activeFilter === 'All work'
    ? projects
    : projects.filter(project => project.category === activeFilter), [activeFilter])

  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    nodes.forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [activeFilter])

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [selected])

  const closeMenu = () => setMobileOpen(false)

  return (
    <div className="site-shell">
      <div className="top-note"><span>✿</span> A creative studio with a sunny side <span>✿</span></div>
      <header className="nav-wrap">
        <a className="brand" href="/">
          <span className="brand-mark">S<span>✳</span></span>
          <span>
            Sphere Squad
            <small>CREATIVE STUDIO</small>
          </span>
        </a>

        <button
          className="mobile-menu"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          <Menu />
        </button>

        <nav className={mobileOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#work" onClick={closeMenu}>Our work</a>
          <a href="#about" onClick={closeMenu}>About us</a>
          <a href="#services" onClick={closeMenu}>What we do</a>
          <a href="#testimonials" onClick={closeMenu}>Feedback</a>
          <a href="/career" onClick={closeMenu}>Careers</a>

          <a
            className="nav-contact"
            href="https://wa.me/918955168159?text=Hi%20Sphere%20Squad!%20I%20am%20interested%20in%20your%20services."
            target="_blank"
            rel="noreferrer"
          >
            Contact Us <MessageCircle size={15} />
          </a>
        </nav>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-doodle doodle-left"><Flower /></div>
          <div className="hero-doodle doodle-right"><span>✳</span></div>
          <div className="hero-kicker reveal"><span className="kicker-line" /> GOOD IDEAS LIVE HERE <span className="kicker-line" /></div>
          <h1 className="hero-title reveal">A little world<br />of <em>big ideas.</em></h1>
          <p className="hero-description reveal">{site.intro}</p>
          <div className="hero-actions reveal">
            <a className="button button-dark" href="#work">Explore our work <ArrowDown size={16} /></a>
            <span className="hero-note">Made with curiosity<br />and a little bit of magic <span>♡</span></span>
          </div>
          <div className="hero-bottom-art">
            <div className="sun-stamp"><span>GOOD<br />THINGS<br />AHEAD</span><i>✳</i></div>
            <div className="hero-landscape">
              <div className="cloud cloud-a" /><div className="cloud cloud-b" />
              <div className="hill hill-back" /><div className="hill hill-front" />
              <div className="flower-patch"><Flower /><Flower /><Flower /></div>
              <span className="landscape-caption">THE CREATIVE SIDE OF THE INTERNET</span>
            </div>
            <div className="floating-star star-one">✦</div><div className="floating-star star-two">✳</div>
          </div>
          <div className="scroll-cue"><span>SCROLL A LITTLE</span><ArrowDown size={14} /></div>
        </section>

        <section className="work-section section-pad" id="work">
          {/* <Flower/> */}
          <div className="section-heading reveal">

            <div><span className="eyebrow"> A FEW FAVOURITE THINGS</span><h2>Our work, <em>out in the wild.</em></h2></div>
            <p>Different ideas, different formats.<br />One happy little creative universe.</p>
          </div>
          <div className="filter-row reveal" role="group" aria-label="Filter projects">
            {filters.map(filter => <button key={filter} className={activeFilter === filter ? 'filter active' : 'filter'} onClick={() => setActiveFilter(filter)}>{filter}</button>)}
          </div>
          <div className="project-grid">
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={(project) => {
                  setHoveredVideoId(null)
                  setUnmutedVideoId(null)
                  setSelected(project)
                }}
                hoveredVideoId={hoveredVideoId}
                setHoveredVideoId={setHoveredVideoId}
                unmutedVideoId={unmutedVideoId}
                setUnmutedVideoId={setUnmutedVideoId}
              />
            ))}
          </div>
          <div className="work-footnote"><Flower /> <span>More lovely things are always in the making.</span> <Flower /></div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="about-sticker sticker-a">✿ GOOD<br />ENERGY ONLY</div>
          <div className="about-layout">
            <div className="about-visual reveal">
              <div className="about-paper">
                <div className="paper-scribble">ideas<br /><em>into</em><br />impact</div>
                <Flower className="paper-flower" />
                <span className="paper-tape" />
                <span className="paper-caption">A NOTE FROM OUR STUDIO</span>
              </div>
              <span className="about-orbit">✳</span>
            </div>
            <div className="about-copy reveal">
              <span className="eyebrow">HELLO, WE'RE SPHERE SQUAD</span>
              <h2>Small details.<br /><em>Big-picture</em> thinking.</h2>
              <p>We're a creative team for brands, creators and people with something to say. From the first frame to the final little detail, we bring ideas to life with care, clarity and character.</p>
              <p>Think thoughtful storytelling, scroll-stopping visuals and creative that feels like <em>you</em>.</p>
              <a className="text-link" href="#contact">Get to know us <ArrowUpRight size={17} /></a>
            </div>
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="section-heading reveal">
            <div><span className="eyebrow">A LITTLE BIT OF THIS, A LITTLE BIT OF THAT</span><h2>Things we <em>love to make.</em></h2></div>
            <span className="services-spark">✳</span>
          </div>
          <div className="service-grid">
            <article className="service-card service-lilac reveal"><span className="service-icon">✂</span><span className="service-index">01 / THE MOVING PICTURE</span><h3>Video editing</h3><p>Reels, ads, creator content, YouTube edits and stories that keep people watching.</p><span className="service-flower">✿</span></article>
            <article className="service-card service-yellow reveal"><span className="service-icon">✎</span><span className="service-index">02 / THE LOOK & FEEL</span><h3>Graphic design</h3><p>Social creatives, thumbnails, campaign assets and visuals with a point of view.</p><span className="service-flower">✳</span></article>
            <article className="service-card service-sage reveal"><span className="service-icon">⌘</span><span className="service-index">03 / THE DIGITAL HOME</span><h3>Web experiences</h3><p>Clean, thoughtful websites that make a lovely first impression and work hard behind the scenes.</p><span className="service-flower">❋</span></article>
          </div>
        </section>
        {/* FOUNDER INTRODUCTION */}

        <section className="founder-section" id="about-founder">

          <div className="founder-topline">
            <span>THE HUMAN BEHIND THE SQUAD</span>
            <span className="founder-topline-star">✳</span>
            <span>A LITTLE INTRODUCTION</span>
          </div>

          <div className="founder-card">

            {/* LEFT SIDE - TEXT */}

            <div className="founder-content">

              <div className="founder-label">
                <span>✳</span> A NOTE FROM THE FOUNDER
              </div>

              <h2 className="founder-heading">
                Not Your Typical
                <span>Founder.</span>
              </h2>

              <h3 className="founder-greeting">
                Hi, I'm Mitali!
                <span>♡</span>
              </h3>

              <div className="founder-description">

                <p>
                  If you're reading this, chances are you have a requirement,
                  a little curiosity, or maybe both that brought you here.
                  Either way, I'm glad you made it this far!
                </p>

                <p>
                  I'm the person behind <strong>Sphere Squad.</strong> I started
                  my journey as a software developer, but my curiosity
                  eventually led me towards something more creative.
                  Today, along with my team, I specialise in
                  <strong> video editing, website development, and graphic design.</strong>
                </p>

                <p>
                  I'm someone who enjoys experimenting, taking bold decisions,
                  learning new things, and occasionally choosing the road nobody
                  suggested. I believe in taking chances, figuring things out,
                  and proving to myself that I can make things happen.
                </p>

                <p>
                  Sphere Squad is a little reflection of that mindset.
                </p>

                <p>
                  And if you've made it this far, maybe there's a possibility
                  that we could create something great together.
                </p>

              </div>

              <div className="founder-note">
                <span className="founder-note-icon">✿</span>
                <p>
                  I'd love to hear about your ideas, understand your expectations,
                  and see if we're the right fit to work together.
                </p>
              </div>

              <div className="founder-signoff">
                <span>Until then, happy exploring!</span>
                <span className="founder-heart">♡</span>
              </div>

              <div className="founder-signature">
                Mitali Khandelwal <span>✳</span>
              </div>

            </div>

            {/* RIGHT SIDE - PICTURE */}

            <div className="founder-image-side">

              <div className="founder-image-frame">

                <div className="founder-image-sticker">
                  THAT'S ME!
                </div>

                <img
                  src={MitaliPhoto}
                  alt="Mitali Khandelwal, founder of Sphere Squad"
                  className="founder-image"
                />

                <div className="founder-image-caption">
                  <span>Founder</span>
                  <span>Dreamer</span>
                  <span>Doer.</span>
                </div>

              </div>

              <div className="founder-doodle founder-doodle-one">✳</div>
              <div className="founder-doodle founder-doodle-two">♡</div>

              <div className="founder-side-note">
                <span>Building something</span>
                <strong>with a little bit of everything.</strong>
              </div>

            </div>

          </div>

          <div className="founder-bottomline">
            <span>MADE WITH CURIOSITY & A LOT OF COFFEE</span>
            <span>SPHERE SQUAD ©</span>
          </div>

        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="contact-flower"><Flower /></div>
          <span className="eyebrow">HAVE A GOOD ONE IN MIND?</span>
          <h2>Let's make<br /><em>something lovely.</em></h2>
          <p>Have a project, a half-formed idea or just want to say hi? Our inbox is open.</p>
          <a
            className="button button-dark contact-button"
            href="https://wa.me/918955168159?text=Hi%20Sphere%20Squad!%20I'd%20love%20to%20discuss%20a%20project."
            target="_blank"
            rel="noreferrer"
          >
            Let's chat on WhatsApp <MessageCircle size={16} />
          </a>          <div className="contact-details">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.instagram} target="_blank" rel="noreferrer"><Instagram size={15} /> {site.instagramLabel}</a>
            <span>{site.location}</span>
          </div>
          <div className="contact-bottom-doodle">✿ &nbsp; ✳ &nbsp; ♡ &nbsp; ✿</div>
        </section>

        <section className="testimonials-section section-pad" id="testimonials">

          <div className="section-heading reveal">
            <div>
              <span className="eyebrow">A LITTLE LOVE FROM OUR CLIENTS</span>
              <h2>Kind words,<br /><em>real experiences.</em></h2>
            </div>

            <p>
              The best part of creating is knowing
              it made someone happy.
            </p>
          </div>

          <div className="testimonial-grid">

            <article className="testimonial-card testimonial-lilac reveal">
              <div className="testimonial-top">
                <span className="testimonial-stars">★★★★★</span>
                <span className="testimonial-symbol">“</span>
              </div>

              <p>
                You are very committed and your work quality
                is very good. We are very happy!! Design and
                aesthetic sense is amazing.
              </p>

              <div className="testimonial-author">
                <div className="testimonial-avatar">K</div>
                <div>
                  <h4>Kabir Chaawla</h4>
                  <span>Client Feedback</span>
                </div>
              </div>
            </article>

            <article className="testimonial-card testimonial-peach reveal">
              <div className="testimonial-top">
                <span className="testimonial-stars">★★★★★</span>
                <span className="testimonial-symbol">“</span>
              </div>

              <p>
                Had a really great experience working with
                Mitali on the video editing for Artisan Heritage
                Home. She understood what I was looking for
                and did a wonderful job bringing the vision to
                life. The entire experience was smooth, and I'm
                genuinely happy with the final results. Really
                appreciate her efforts and creativity. Would
                definitely recommend her and love to work
                with her again! 😊
              </p>

              <div className="testimonial-author">
                <div className="testimonial-avatar">K</div>
                <div>
                  <h4>Kapil Dave</h4>
                  <span>Artisan Heritage Home</span>
                </div>
              </div>
            </article>

            <article className="testimonial-card testimonial-yellow reveal">
              <div className="testimonial-top">
                <span className="testimonial-stars">★★★★★</span>
                <span className="testimonial-symbol">“</span>
              </div>

              <p>
                Honestly, I absolutely love working with you!
                The editing work has been amazing, and I'm
                genuinely happy with how everything is turning
                out for the cafe. The creativity, attention to
                detail, and overall quality of work are excellent.
                What I appreciate the most is your communication,
                understanding, and how smoothly everything is
                managed. It's been a wonderful experience working
                with you. Love your work and the overall process.
                Looking forward to working on more projects
                together! ❤️
              </p>

              <div className="testimonial-author">
                <div className="testimonial-avatar">C</div>
                <div>
                  <h4>CoCoya Cafe</h4>
                  <span>Client Feedback</span>
                </div>
              </div>
            </article>

            <article className="testimonial-card testimonial-peach reveal">
              <div className="testimonial-top">
                <span className="testimonial-stars">★★★★★</span>
                <span className="testimonial-symbol">“</span>
              </div>

              <p>
                Hey Mitali! just want to say that you do amazing work! very creative, and you have a great eye for details
                It's been a great experience working with you ☺️
              </p>

              <div className="testimonial-author">
                <div className="testimonial-avatar">C</div>
                <div>
                  <h4>Taranjeet</h4>
                  <span>Client Feedback</span>
                </div>
              </div>
            </article>

          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="footer-brand" href="#home">
          Sphere Squad <span>✳</span>
        </a>

        <div className="footer-links">
          <a href="/career">Careers</a>
          <a href="#testimonials">Client Feedback</a>
          <a
            href="https://www.instagram.com/spheresquadofficial/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram ↗
          </a>
        </div>

        <span>
          Made with a little sunshine. © {new Date().getFullYear()} Sphere Squad.
        </span>
      </footer>


      {selected && (
        <div
          className="modal-backdrop"
          onClick={() => setSelected(null)}
        >
          <div
            className={`project-modal ${selected.type === 'video' ? 'video-modal' : ''
              }`}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            onClick={event => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close preview"
            >
              <X />
            </button>

            <div className="modal-media">
              {selected.type === 'video' && selected.media ? (
                <video
                  src={selected.media}
                  poster={selected.thumbnail || undefined}
                  controls
                  autoPlay
                  playsInline
                />
              ) : selected.type === 'image' && selected.media ? (
                <img src={selected.media} alt={selected.title} />
              ) : (
                <ProjectArt project={selected} />
              )}
            </div>

            <div className="modal-info">
              <span className="eyebrow">
                {selected.category} · {selected.year}
              </span>

              <h2>{selected.title}</h2>
              <p>{selected.description}</p>
              <span className="modal-client">{selected.client}</span>
            </div>
          </div>
        </div>
      )}




    </div>


  )

}

export default App
