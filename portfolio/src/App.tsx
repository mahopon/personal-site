import ResumeHeader from './components/ResumeHeader'
import Nav from './components/Nav'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Blog from './components/Blog'
import './styles.css'

function App() {
	return (
		<>
			<Nav />
			<main>
				<ResumeHeader />
				<Experience />
				<Projects />
				<Education />
				<Blog />
			</main>
		</>
	)
}

export default App
