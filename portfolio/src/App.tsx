import ResumeHeader from './components/ResumeHeader'
import Nav from './components/Nav'
import Projects from './components/Projects'
import Blog from './components/Blog'
import './styles.css'

function App() {
	return (
		<>
			<Nav />
			<main>
				<ResumeHeader />
				<Projects />
				<Blog />
			</main>
		</>
	)
}

export default App
