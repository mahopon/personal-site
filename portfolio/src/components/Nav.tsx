import { useRef, useState } from 'react'
import { NavLink } from 'react-router'

const Nav = () => {
	const [isOpen, setIsOpen] = useState(false)
	const toggleRef = useRef<HTMLButtonElement>(null)
	const closeMenu = () => setIsOpen(false)

	return (
		<nav
			className="resume-nav"
			aria-label="Portfolio"
			onKeyDown={(event) => {
				if (event.key === 'Escape' && isOpen && toggleRef.current?.offsetWidth) {
					closeMenu()
					toggleRef.current.focus()
				}
			}}
		>
			<div className="resume-nav-inner">
				<button
					ref={toggleRef}
					type="button"
					className="resume-nav-toggle"
					aria-label="Navigation menu"
					aria-expanded={isOpen}
					aria-controls="resume-nav-links"
					onClick={() => setIsOpen(!isOpen)}
				>
					<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
						<path d={isOpen ? 'm6 6 12 12M18 6 6 18' : 'M3 6h18M3 12h18M3 18h18'} />
					</svg>
				</button>
				<div id="resume-nav-links" className="resume-nav-links">
					<NavLink to="/" end onClick={closeMenu}>Overview</NavLink>
					<NavLink to="/projects" onClick={closeMenu}>Projects</NavLink>
					<NavLink to="/blog" onClick={closeMenu}>Blog</NavLink>
				</div>
			</div>
		</nav>
	);
};

export default Nav;
