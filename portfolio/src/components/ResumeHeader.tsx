import ScrollCue from "./ScrollCue"

interface Exp {
    company: string;
    position: string;
    startPeriod: string;
    endPeriod?: string;
    present: boolean;
}
export default function ResumeHeader() {
    const EXPERIENCE: Exp[] = [
        {
            company: "GovTech",
            position: "Systems Engineer Intern",
            startPeriod: "June 2026",
            present: true
        },
        {
            company: "ST Engineering",
            position: "Full-stack SWE Intern",
            startPeriod: "Jan 2026",
            endPeriod: "May 2026",
            present: false
        },
        {
            company: "Emplity",
            position: "Full-stack SWE Intern",
            startPeriod: "May 2025",
            endPeriod: "Aug 2025",
            present: false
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
						<h1>Tan Chong Yao</h1>
					    <p>BComp. Computer Science</p>
					    <p>Nanyang Technological University (NTU)</p>
						<p>Backend & Platforms</p>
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
				<section className="resume-experience">
					{EXPERIENCE.map((exp) => (
						<div key={exp.company} className="resume-experience-entry">
							<div>
								<h3>{exp.company}</h3>
								<p>{exp.startPeriod} – {exp.present ? "Present" : exp.endPeriod}</p>
							</div>
							<p><strong>{exp.position}</strong></p>
						</div>
					))}
				</section>
			</div>
			<ScrollCue href="#projects">Scroll down for projects</ScrollCue>
		</header>
	)
}
