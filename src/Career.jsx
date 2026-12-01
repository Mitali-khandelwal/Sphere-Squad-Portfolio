import React, { useState } from 'react'
import {
    ArrowUpRight,
    ArrowLeft,
    X,
    Upload,
    BriefcaseBusiness,
    Sparkles,
    Flower2,
    Menu
} from 'lucide-react'

const WHATSAPP = 'https://wa.me/918955168159'

function Careers() {
    const [selectedRole, setSelectedRole] = useState('')
    const [menuOpen, setMenuOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const [status, setStatus] = useState('')

    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        currentCtc: '',
        workingAs: '',
        lookingFor: '',
        portfolio: '',
        expectedCtc: '',
        notice: ''
    })

    const [resume, setResume] = useState(null)

    const updateField = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const openApplication = (role) => {
        setSelectedRole(role)
        setStatus('')
        document.body.style.overflow = 'hidden'
    }

    const closeApplication = () => {
        setSelectedRole('')
        document.body.style.overflow = ''
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!resume) {
            setStatus('Please upload your resume.')
            return
        }

        if (resume.size > 5 * 1024 * 1024) {
            setStatus('Resume must be smaller than 5 MB.')
            return
        }

        setLoading(true)
        setStatus('Submitting your application...')

        try {
            const data = new FormData()

            Object.entries(form).forEach(([key, value]) => {
                data.append(key, value)
            })

            data.append('Role', selectedRole)
            data.append('Resume', resume)
            data.append('_subject', `New ${selectedRole} Application - Sphere Squad`)
            data.append('_captcha', 'false')

            // Replace this email with your verified FormSubmit recipient.
            const response = await fetch(
                'https://formsubmit.co/ajax/YOUR_EMAIL_ADDRESS',
                {
                    method: 'POST',
                    body: data,
                    headers: {
                        Accept: 'application/json'
                    }
                }
            )

            const result = await response.json()

            if (!response.ok || result.success === 'false') {
                throw new Error('Unable to submit. Please try again.')
            }

            setStatus('Thank you! Your application has been submitted successfully.')

            setForm({
                name: '',
                email: '',
                phone: '',
                currentCtc: '',
                workingAs: '',
                lookingFor: '',
                portfolio: '',
                expectedCtc: '',
                notice: ''
            })

            setResume(null)
            e.target.reset()

        } catch (error) {
            setStatus(
                'Something went wrong. Please try again or contact us on WhatsApp.'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="site-shell careers-page">

            <div className="top-note">
                <span>✿</span>
                GOOD PEOPLE MAKE GOOD WORK
                <span>✿</span>
            </div>

            <header className="nav-wrap">
                <a className="brand" href="/">
                    <span className="brand-mark">S<span>✳</span></span>
                    <span>
                        sphere squad
                        <small>CREATIVE STUDIO</small>
                    </span>
                </a>

                <button
                    className="mobile-menu"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                >
                    <Menu />
                </button>

                <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
                    <a href="/">Home</a>
                    <a href="/#work">Our work</a>
                    <a href="/#about">About us</a>
                    <a href="/#services">Services</a>
                    <a href="/#testimonials">Feedback</a>

                    <a
                        className="nav-contact"
                        href={`${WHATSAPP}?text=Hi%20Sphere%20Squad!`}
                        target="_blank"
                        rel="noreferrer"
                    >
                        Contact Us <ArrowUpRight size={15} />
                    </a>
                </nav>
            </header>

            <main>

                {/* CAREER HERO */}

                <section className="career-hero">

                    <div className="career-hero-inner">

                        <span className="eyebrow">
                            <Sparkles size={13} /> CAREERS AT SPHERE SQUAD
                        </span>

                        <h1>
                            A little talent.<br />
                            <em>A lot of possibilities.</em>
                        </h1>

                        <p>
                            We believe good work comes from good people.
                            We're looking for creative minds who love
                            experimenting, learning and making things
                            that stand out.
                        </p>

                        <a href="#openings" className="button button-dark">
                            Explore openings <ArrowUpRight size={16} />
                        </a>

                        <div className="career-decoration">
                            <Flower2 size={65} />
                            <span>CREATE<br />GROW<br />REPEAT ✳</span>
                        </div>

                    </div>

                </section>

                {/* WHY JOIN */}

                <section className="career-intro section-pad">

                    <span className="eyebrow">MORE THAN JUST A JOB</span>

                    <h2>
                        Bring your ideas.<br />
                        <em>We'll make room for them.</em>
                    </h2>

                    <p>
                        At Sphere Squad, we value creativity, attention
                        to detail, communication and the willingness
                        to try something new. If that sounds like you,
                        we'd love to meet you.
                    </p>

                </section>

                {/* OPENINGS */}

                <section className="openings-section section-pad" id="openings">

                    <div className="section-heading">
                        <div>
                            <span className="eyebrow">CURRENT OPPORTUNITIES</span>
                            <h2>Find your <em>kind of work.</em></h2>
                        </div>

                        <p>
                            Two exciting opportunities.
                            One creative little universe.
                        </p>
                    </div>

                    <div className="opening-grid">

                        <article className="opening-card opening-purple">

                            <div className="opening-number">01</div>

                            <span className="opening-label">
                                CREATIVE TEAM
                            </span>

                            <div className="opening-icon">✂</div>

                            <h3>Video Editor</h3>

                            <p>
                                Someone who understands storytelling,
                                transitions, pacing and visual aesthetics.
                                Someone who can turn ordinary footage into
                                something worth watching.
                            </p>

                            <div className="opening-tags">
                                <span>Video Editing</span>
                                <span>Reels</span>
                                <span>Creative Thinking</span>
                            </div>

                            <button
                                className="button button-dark"
                                onClick={() => openApplication('Video Editor')}
                            >
                                Apply now <ArrowUpRight size={16} />
                            </button>

                        </article>

                        <article className="opening-card opening-yellow">

                            <div className="opening-number">02</div>

                            <span className="opening-label">
                                DEVELOPMENT TEAM
                            </span>

                            <div className="opening-icon">⌘</div>

                            <h3>Website Developer</h3>

                            <p>
                                Someone passionate about building
                                functional, responsive and beautiful
                                websites with a good eye for design
                                and user experience.
                            </p>

                            <div className="opening-tags">
                                <span>Web Development</span>
                                <span>UI</span>
                                <span>Responsive Design</span>
                            </div>

                            <button
                                className="button button-dark"
                                onClick={() => openApplication('Website Developer')}
                            >
                                Apply now <ArrowUpRight size={16} />
                            </button>

                        </article>

                    </div>

                </section>

                {/* FINAL CTA */}

                <section className="career-bottom section-pad">

                    <Flower2 className="career-bottom-flower" size={55} />

                    <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>

                    <h2>
                        Let's create<br />
                        <em>something together.</em>
                    </h2>

                    <a
                        href={`${WHATSAPP}?text=Hi%20Sphere%20Squad!%20I%20have%20a%20career%20enquiry.`}
                        className="button button-dark"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Get in touch <ArrowUpRight size={16} />
                    </a>

                </section>

            </main>

            <footer className="footer">
                <a className="footer-brand" href="/">
                    sphere squad <span>✳</span>
                </a>

                <span>
                    Made with a little sunshine. © {new Date().getFullYear()} Sphere Squad.
                </span>

                <a href="/">Back to home ↑</a>
            </footer>

            {/* APPLICATION MODAL */}

            {selectedRole && (

                <div
                    className="application-backdrop"
                    onClick={closeApplication}
                >

                    <div
                        className="application-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="application-heading"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <button
                            className="application-close"
                            onClick={closeApplication}
                            aria-label="Close application"
                        >
                            <X />
                        </button>

                        <div className="application-heading">

                            <span className="eyebrow">
                                YOUR CREATIVE JOURNEY STARTS HERE
                            </span>

                            <h2 id="application-heading">
                                Apply for <em>{selectedRole}</em>
                            </h2>

                            <p>
                                Tell us a little about yourself.
                                We'd love to know more about you!
                            </p>

                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="application-fields">

                                <label>
                                    Full Name *
                                    <input
                                        name="name"
                                        value={form.name}
                                        onChange={updateField}
                                        placeholder="Your full name"
                                        required
                                    />
                                </label>

                                <label>
                                    Email Address *
                                    <input
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={updateField}
                                        placeholder="Your email address"
                                        required
                                    />
                                </label>

                                <label>
                                    Phone Number *
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={form.phone}
                                        onChange={updateField}
                                        placeholder="+91"
                                        required
                                    />
                                </label>

                                <label>
                                    Current CTC
                                    <input
                                        name="currentCtc"
                                        value={form.currentCtc}
                                        onChange={updateField}
                                        placeholder="e.g. ₹3 LPA"
                                    />
                                </label>

                                <label>
                                    Currently Working As *
                                    <select
                                        name="workingAs"
                                        value={form.workingAs}
                                        onChange={updateField}
                                        required
                                    >
                                        <option value="">Select an option</option>
                                        <option value="Freelancer">Freelancer</option>
                                        <option value="Full-time">Full-time employee</option>
                                        <option value="Student">Student</option>
                                        <option value="Not working">Not currently working</option>
                                    </select>
                                </label>

                                <label>
                                    Looking For *
                                    <select
                                        name="lookingFor"
                                        value={form.lookingFor}
                                        onChange={updateField}
                                        required
                                    >
                                        <option value="">Select an option</option>
                                        <option value="Freelance">Freelance</option>
                                        <option value="Full-time">Full-time</option>
                                        <option value="Both">Both</option>
                                    </select>
                                </label>

                                <label className="field-full">
                                    Portfolio Link
                                    <input
                                        type="url"
                                        name="portfolio"
                                        value={form.portfolio}
                                        onChange={updateField}
                                        placeholder="https://yourportfolio.com"
                                    />
                                </label>

                                <label className="field-full">
                                    Upload Resume *
                                    <div className="resume-upload">
                                        <Upload size={21} />
                                        <span>
                                            {resume ? resume.name : 'Choose your resume'}
                                        </span>

                                        <input
                                            type="file"
                                            accept=".pdf,.doc,.docx"
                                            required
                                            onChange={(e) => setResume(e.target.files[0])}
                                        />
                                    </div>
                                    <small>PDF or Word document · Maximum 5 MB</small>
                                </label>

                                <label>
                                    Expected CTC
                                    <input
                                        name="expectedCtc"
                                        value={form.expectedCtc}
                                        onChange={updateField}
                                        placeholder="Your expectation"
                                    />
                                </label>

                                <label>
                                    Notice Period *
                                    <select
                                        name="notice"
                                        value={form.notice}
                                        onChange={updateField}
                                        required
                                    >
                                        <option value="">Select an option</option>
                                        <option value="Immediate Joiner">Immediate Joiner</option>
                                        <option value="Serving Notice">Serving Notice Period</option>
                                        <option value="15 Days">15 Days</option>
                                        <option value="30 Days">30 Days</option>
                                        <option value="60 Days">60 Days</option>
                                        <option value="90 Days">90 Days</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </label>

                            </div>

                            {status && (
                                <p className="application-status" role="status">
                                    {status}
                                </p>
                            )}

                            <button
                                className="button button-dark application-submit"
                                type="submit"
                                disabled={loading}
                            >
                                {loading ? 'Submitting...' : 'Submit Application'}
                                <ArrowUpRight size={16} />
                            </button>

                            <p className="application-privacy">
                                Your information will only be used for recruitment purposes.
                            </p>

                        </form>

                    </div>

                </div>

            )}

        </div>
    )
}

export default Careers