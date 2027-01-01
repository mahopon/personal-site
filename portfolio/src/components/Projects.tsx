import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { projects, type ProjectScreenshot } from '../projectCatalog'
import ProjectTabs from './ProjectTabs'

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
				<div className="project-detail">
					<Link to="/projects" className="project-back-link">
						<span aria-hidden="true">←</span> All projects
					</Link>
					{project ? (
						<article>
							<div className="resume-page-title project-detail-heading">
								<h1 className="project-detail-title">{project.title}</h1>
								{project.codeURL && (
									<a className="project-code-link" href={project.codeURL} target="_blank" rel="noopener">
										<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
											<path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
										</svg>
										GitHub
									</a>
								)}
							</div>
							{project.tech?.length ? <p className="project-detail-tech">{project.tech.join(' · ')}</p> : null}
							<p>{project.summary}</p>
								{project.writeUp?.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
								{!!project.tabs?.length && <ProjectTabs key={project.slug} label={project.title} tabs={project.tabs} />}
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
							{entry.previewScreenshot ? (
								<figure className="project-figure project-card-figure">
									<img className="project-card-image" src={entry.previewScreenshot.src} alt={entry.previewScreenshot.alt} loading="lazy" />
									<figcaption>{entry.previewScreenshot.caption ?? entry.previewScreenshot.alt}</figcaption>
								</figure>
							) : <div className="project-card-image project-card-placeholder">No screenshot available</div>}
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
