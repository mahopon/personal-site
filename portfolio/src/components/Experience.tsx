import ScrollCue from './ScrollCue'

export default function Experience() {
	return (
		<section id="experience" className="resume-section">
			<div>
				<h2>Experience</h2>
				<h3>Job Title · Company Name</h3>
				<p>Month Year – Present</p>
				<ul>
					<li>Describe an accomplishment and the result.</li>
				</ul>
			</div>
			<ScrollCue href="#projects">Scroll down for projects</ScrollCue>
		</section>
	)
}
