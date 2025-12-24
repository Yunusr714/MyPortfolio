import React from 'react'
import './Projects.css'

const projects = [
  {
    title: 'QubitTracer',
    semester: '5th Semester',
    icon: 'cube-outline',
    description:
      'Exploratory project. Details coming soon.',
  },
  {
    title: 'Attendance System',
    semester: '3rd Semester',
    icon: 'checkmark-done-outline',
    description:
      'Attendance tracking platform for students and classes.',
  },
  {
    title: 'Stepcone 2025',
    semester: '3rd Semester',
    icon: 'ribbon-outline',
    description:
      'Built a full-stack website for the college fest with event registrations, payment gateway integration, and a clean, modern UI for improved user experience.',
  },
  {
    title: 'KissanKart',
    semester: '4th Semester',
    icon: 'cart-outline',
    description:
      'Developing a web and mobile e-commerce platform for fruits, vegetables, and seeds. Includes farmer grading, crop and pesticide recommendations, and yield prediction using AI. Currently building backend workflows and user interfaces.',
  },
  {
    title: 'FRA_Vision (SIH-2025)',
    semester: '5th Semester',
    icon: 'map-outline',
    description:
      'Developed dashboards for the Ministry of Tribal Affairs (MoTA) with a 3D atlas for claim visualization and digital claim uploads. Implemented with Mapbox for advanced 3D spatial mapping.',
  },
  {
    title: 'Student Council Election Website',
    semester: '5th Semester',
    icon: 'finger-print-outline',
    description:
      'Designed and developed a full website for student council elections; used face recognition while voting for secure authentication.',
  },
  {
    title: 'QR-Based Visitor Pass System',
    semester: '5th Semester',
    icon: 'qr-code-outline',
    description:
      'MERN-based QR visitor pass system for secure campus entry management.',
  },
  {
    title: 'TestVerse (Client Project)',
    semester: '5th Semester',
    icon: 'school-outline',
    description:
      'Developing a mock test generator platform for JEE, JEE Advanced, and state-level exam preparation. Includes automatic question generation and OMR-based scoring.',
  },
]

const Projects = () => {
  return (
    <section id="projects" className="projects-container">
      <div className="projects-overlay" aria-hidden="true"></div>

      <div className="projects-inner">
        <div className="projects-header">
          <h2 className="projects-title handwritten">
            Projects
            <span className="title-underline" aria-hidden="true"></span>
          </h2>
          <div className="sticker handwritten">✦ portfolio</div>
        </div>

        <div className="projects-grid">
          {projects.map((p) => (
            <article key={p.title} className="project-card">
              <div className="card-top">
                <div className="project-icon">
                  <ion-icon name={p.icon} aria-hidden="true"></ion-icon>
                </div>
                <span className="semester-badge handwritten">{p.semester}</span>
              </div>

              <h3 className="project-title handwritten">{p.title}</h3>
              <p className="project-desc handwritten">{p.description}</p>

              <div className="card-footer" aria-hidden="true">
                <div className="tape-left"></div>
                <div className="tape-right"></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects