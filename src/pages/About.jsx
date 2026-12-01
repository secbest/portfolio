import Section from '../components/Section.jsx'
import Skills from '../components/Skills.jsx'
import Education from '../components/Education.jsx'
import GitHubProfile from '../components/GitHubProfile.jsx'
import { usePageTitle } from '../usePageTitle.js'
import { certifications, experience, profile } from '../data.js'

const base = import.meta.env.BASE_URL

// About: photo, bio, experience, then the skills list and education timeline.
export default function About() {
  usePageTitle('About')

  return (
    <>
      <Section id="about" number="01" label="about" title="About me">
        <div className="about-grid">
          <div>
            <picture>
              <source type="image/webp" srcSet={`${base}images/profile.webp`} />
              <img
                className="portrait small-portrait"
                src={`${base}images/profile.jpg`}
                width="160"
                height="160"
                alt="Portrait of Jasper Teo Kheng Cher, wearing round glasses and a white collared shirt"
              />
            </picture>
            {profile.intro.map((text) => (
              <p key={text} className="lead">
                {text}
              </p>
            ))}
            {profile.summary.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <aside aria-label="Experience and certifications">
            <h3>Experience</h3>
            <ul className="plain">
              {experience.map((job) => (
                <li key={job.company}>
                  <strong>{job.role}</strong>, {job.company}
                  <span className="muted"> · {job.period}</span>
                  <br />
                  <span className="muted">{job.summary}</span>
                </li>
              ))}
            </ul>
            <h3>Certifications</h3>
            <ul className="plain">
              {certifications.map((cert) => (
                <li key={cert.title}>
                  {cert.title} <span className="muted">· {cert.issuer}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>
      <GitHubProfile />
      <Skills />
      <Education />
    </>
  )
}
