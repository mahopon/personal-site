import { Link, useParams } from 'react-router'
import { projects } from '../projectCatalog'

export default function Projects() {
	const { slug } = useParams()
	const project = projects.find((entry) => entry.slug === slug)

	if (slug !== undefined) {
		return (
			<section className="resume-section">
				<div>
					<Link to="/projects">All projects</Link>
					{project ? (
						<article>
							<h1 className="resume-page-title">{project.title}</h1>
							<p>{project.summary}</p>
							{project.tech?.length ? <p>{project.tech.join(' · ')}</p> : null}
							{project.writeUp.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
							{project.screenshots.map(({ src, alt }) => (
								<img key={src} className="project-screenshot" src={src} alt={alt} loading="lazy" />
							))}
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
							{entry.screenshots[0] && (
								<img className="project-card-image" {...entry.screenshots[0]} loading="lazy" />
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
