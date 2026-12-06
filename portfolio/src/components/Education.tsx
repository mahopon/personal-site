import ScrollCue from './ScrollCue'

export default function Education() {
	return (
		<section id="education" className="resume-section">
			<div>
				<h2>Education</h2>
				<h3>Degree or Program · School Name</h3>
				<p>Graduation year</p>
			</div>
			<ScrollCue href="#blog">Scroll down for blog posts</ScrollCue>
		</section>
	)
}
