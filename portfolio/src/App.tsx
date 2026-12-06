import { useEffect } from 'react'
import { Link, matchPath, Navigate, Route, Routes, useLocation } from 'react-router'
import ResumeHeader from './components/ResumeHeader'
import Nav from './components/Nav'
import Projects from './components/Projects'
import Blog from './components/Blog'
import './styles.css'

function App() {
	const { pathname, search } = useLocation()
	const legacyPost = new URLSearchParams(search).has('post')
	const pageTitle = matchPath('/projects', pathname) ? 'Projects'
		: matchPath('/blog/*', pathname) ? 'Blogs'
		: matchPath('/', pathname) && !legacyPost ? 'Overview'
		: null

	useEffect(() => {
		window.scrollTo({ top: 0, behavior: 'instant' })
	}, [pathname])

	return (
		<>
			<Nav />
			<main>
				{pageTitle && <h1 className="resume-page-title">{pageTitle}</h1>}
				<Routes>
					<Route path="/" element={legacyPost ? <Navigate to={`/blog${search}`} replace /> : <ResumeHeader />} />
					<Route path="/projects/:slug?" element={<Projects />} />
					<Route path="/blog/*" element={<Blog />} />
					<Route path="*" element={
						<section>
							<h2>Page not found</h2>
							<Link to="/">Back to overview</Link>
						</section>
					} />
				</Routes>
			</main>
			<footer className="resume-footer">© {new Date().getFullYear()} Tan Chong Yao</footer>
		</>
	)
}

export default App
