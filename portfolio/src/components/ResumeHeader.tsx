
import { Link } from 'react-router'
import { featuredProject } from '../projectCatalog'

interface Exp {
    company: string;
    position: string;
    startPeriod: string;
    endPeriod?: string;
    present: boolean;
    techstack: string[];
}
export default function ResumeHeader() {
    const EXPERIENCE: Exp[] = [
        {
            company: "GovTech",
            position: "Systems Engineer Intern",
            startPeriod: "June 2026",
            present: true,
            techstack: ["Terraform", "Ansible", "AWS", "GitLab CI"]
        },
        {
            company: "ST Engineering",
            position: "Full-stack SWE Intern",
            startPeriod: "Jan 2026",
            endPeriod: "May 2026",
            present: false,
            techstack: ["Express.js", "FastAPI", "React", "LangChain", "Docker"]
        },
        {
            company: "Emplity",
            position: "Full-stack SWE Intern",
            startPeriod: "May 2025",
            endPeriod: "Aug 2025",
            present: false,
            techstack: ["Django", "React", "LangChain"]
        }
    ]
	return (
		<header id="overview" className="resume-overview">
			<div className="resume-overview-content">
				<div className="resume-header">
					<img
						className="resume-portrait"
						src="https://images.tcyao.com/portrait.jpg"
					/>
					<div>
                        <div className="resume-personal-details">
                            <p id="hi">Hi, I'm <strong>Chong Yao</strong></p>
                            <p>Nanyang Technological University (NTU)</p>
                            <p>B.Comp. Computer Science</p>
                            <p>Backend, DevOps, Platforms</p>
                        </div>
						<div className="resume-contact">
							<a href="mailto:tan.cy01@outlook.com" aria-label="Email Tan Chong Yao">
								<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
									<rect x="3" y="5" width="18" height="14" rx="2" />
									<path d="m3 7 9 6 9-6" />
								</svg>
							</a>
							<a href="https://www.linkedin.com/in/chong-yao-tan/" aria-label="Tan Chong Yao on LinkedIn" target="_blank">
								<svg viewBox="-1.5 -1.5 27 27" fill="currentColor" aria-hidden="true">
									<circle cx="5" cy="5" r="2" />
									<path d="M3 9h4v12H3zm7 0h4v1.5a4 4 0 0 1 7 2.6V21h-4v-7a1.5 1.5 0 0 0-3 0v7h-4z" />
								</svg>
							</a>
						</div>
					</div>
				</div>
				<div className="resume-overview-details">
					<section aria-labelledby="experience-heading">
						<h2 id="experience-heading">Experience</h2>
						<div className="resume-experience">
							{EXPERIENCE.map((exp) => (
								<div key={exp.company} className="resume-experience-entry">
									<h3>{exp.company}</h3>
									<p><strong>{exp.position}</strong></p>
									<p>{exp.techstack.join(", ")}</p>
									<p>{exp.startPeriod} – {exp.present ? "Present" : exp.endPeriod}</p>
								</div>
							))}
						</div>
					</section>
					{featuredProject && (
						<section className="resume-featured-project" aria-labelledby="featured-project-heading">
							<h2 id="featured-project-heading">Featured project</h2>
							<div className="resume-featured-project-card">
								{featuredProject.previewScreenshot && (
									<figure className="project-figure">
										<Link to={featuredProject.href} aria-label={`View ${featuredProject.title}`}>
											<img className="project-screenshot" src={featuredProject.previewScreenshot.src} alt={featuredProject.previewScreenshot.alt} />
										</Link>
										<figcaption>{featuredProject.previewScreenshot.caption ?? featuredProject.previewScreenshot.alt}</figcaption>
									</figure>
								)}
								<h3><Link to={featuredProject.href}>{featuredProject.title}</Link></h3>
								<p>{featuredProject.summary}</p>
							</div>
						</section>
					)}
				</div>
			</div>
			<div className="resume-overview-actions">
				<a href="https://images.tcyao.com/personal-site/resume.pdf" download>Download resume</a>
				<Link to="/projects">View projects</Link>
				<Link to="/blog">Read the blog</Link>
			</div>
		</header>
	)
}
