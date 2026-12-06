import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { projects, type ProjectScreenshot } from '../projectCatalog'

function ProjectGallery({ screenshots }: { screenshots: ProjectScreenshot[] }) {
	const [selectedIndex, setSelectedIndex] = useState(0)
	const selected = screenshots[selectedIndex]

	return (
		<div className="project-gallery">
			<figure className="project-figure">
				<div className="project-gallery-image">
					<img src={selected.src} alt={selected.alt} />
				</div>
				<figcaption aria-live="polite">{selected.caption ?? selected.alt}</figcaption>
			</figure>
			<div className="project-gallery-thumbnails" role="group" aria-label="Project screenshots">
				{screenshots.map(({ src, alt }, index) => (
					<button
						key={src}
						type="button"
						aria-label={`Show screenshot ${index + 1}: ${alt}`}
						aria-pressed={index === selectedIndex}
						onClick={() => setSelectedIndex(index)}
					>
						<img src={src} alt="" loading="lazy" />
					</button>
				))}
			</div>
		</div>
	)
}

export default function Projects() {
	const { slug } = useParams()
	const project = projects.find((entry) => entry.slug === slug)

	if (slug !== undefined) {
		const preview = project?.previewScreenshot
		const screenshots = preview
			? [preview, ...project.screenshots.filter(({ src }) => src !== preview.src)]
			: project?.screenshots

		return (
			<section className="resume-section">
				<div>
					<Link to="/projects" className="project-back-link">
						<span aria-hidden="true">←</span> All projects
					</Link>
					{project ? (
						<article>
							<h1 className="resume-page-title project-detail-title">{project.title}</h1>
							{project.tech?.length ? <p className="project-detail-tech">{project.tech.join(' · ')}</p> : null}
							<p>{project.summary}</p>
							{project.writeUp.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
							{!!screenshots?.length && <ProjectGallery key={project.slug} screenshots={screenshots} />}
						</article>
					) : <h1>Project not found</h1>}
				</div>
			</section>
		)
	}

	return (
		<section id="projects" className="resume-section">
			{projects.length ? (
				<div className="project-grid">
					{projects.map((entry) => (
						<Link key={entry.slug} to={entry.href} className="project-card">
							{entry.previewScreenshot && (
								<figure className="project-figure project-card-figure">
									<img className="project-card-image" src={entry.previewScreenshot.src} alt={entry.previewScreenshot.alt} loading="lazy" />
									<figcaption>{entry.previewScreenshot.caption ?? entry.previewScreenshot.alt}</figcaption>
								</figure>
							)}
							<div className="project-card-content">
								<h2>{entry.title}</h2>
								<p>{entry.summary}</p>
								{entry.tech?.length ? <p className="project-card-tech">{entry.tech.join(' · ')}</p> : null}
							</div>
						</Link>
					))}
				</div>
			) : <p>No projects yet.</p>}
		</section>
	)
}
