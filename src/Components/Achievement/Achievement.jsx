import React from 'react'
import './Achievement.css'

const achievements = [
  { title: 'Finalist', org: 'AQVH', year: '2025', icon: 'medal-outline' },
  { title: 'Winner', org: 'WebAstra – Stepcone', year: '2024', icon: 'trophy-outline' },
  { title: 'Runner-up', org: 'HackHub – Stepcone', year: '2025', icon: 'ribbon-outline' },
  { title: 'Contributor (Technical Team)', org: 'Stepcone', year: '2025', icon: 'git-branch-outline' },
  { title: 'Coordinator', org: 'ACM Student Chapter, GMRIT', year: '', icon: 'podium-outline' },
]

const Achievements = () => {
  return (
    <section id="achievements" className="ach-container">
      <div className="ach-overlay" aria-hidden="true"></div>

      <div className="ach-inner">
        <div className="ach-header">
          <h2 className="ach-title handwritten">
            Achievements
            <span className="title-underline" aria-hidden="true"></span>
          </h2>
          <div className="sticker handwritten">🏆 milestones</div>
        </div>

        <div className="ach-grid">
          {achievements.map((a, idx) => (
            <article key={idx} className="ach-card">
              <div className="ach-top">
                <div className="ach-icon">
                  <ion-icon name={a.icon} aria-hidden="true"></ion-icon>
                </div>
                {a.year ? (
                  <span className="year-badge handwritten">{a.year}</span>
                ) : null}
              </div>

              <h3 className="ach-label handwritten">{a.title}</h3>
              <p className="ach-org handwritten">{a.org}</p>

              <div className="tapes" aria-hidden="true">
                <div className="tape tl"></div>
                <div className="tape br"></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Achievements