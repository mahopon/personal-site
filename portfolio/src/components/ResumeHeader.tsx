import ScrollCue from "./ScrollCue"
export default function ResumeHeader() {
	return (
		<header id="overview" className="resume-overview">
			<div className="resume-header">
				<div>
					<h1>Tan Chong Yao</h1>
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
				<img
					className="resume-portrait"
					src="https://images.tcyao.com/portrait.jpg"
				/>
			</div>
			<ScrollCue href="#experience">Scroll down for experience</ScrollCue>
		</header>
	)
}
