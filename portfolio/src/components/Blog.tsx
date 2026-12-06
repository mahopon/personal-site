import type { ComponentType } from 'react'
import ScrollCue from './ScrollCue'

const modules = import.meta.glob<{ default: ComponentType }>('../blogposts/**/*.tsx', {
	eager: true,
})

const posts = Object.entries(modules).map(([file, { default: Component }]) => {
	const slug = file.slice('../blogposts/'.length, -'.tsx'.length)
	const separator = slug.lastIndexOf('/')
	const folder = separator === -1 ? '' : slug.slice(0, separator)
	const title = slug.slice(separator + 1).replaceAll('-', ' ')

	return { slug, folder, title, Component }
})

const postsByFolder = new Map<string, typeof posts>()
for (const post of posts) {
	const group = postsByFolder.get(post.folder) ?? []
	group.push(post)
	postsByFolder.set(post.folder, group)
}

const folders = [...postsByFolder].sort(([a], [b]) => a.localeCompare(b))

export default function Blog() {
	const slug = new URLSearchParams(window.location.search).get('post')
	const Post = posts.find((post) => post.slug === slug)?.Component

	return (
		<section id="blog" className="resume-section">
			<div>
				<h2>Blog</h2>
				{slug === null ? (
					posts.length ? (
						folders.map(([folder, group]) => (
							<div key={folder}>
								{folder && <h3>{folder.replaceAll('/', ' / ')}</h3>}
								<ul>
									{group.map((post) => (
										<li key={post.slug}>
											<a href={`?post=${encodeURIComponent(post.slug)}#blog`}>{post.title}</a>
										</li>
									))}
								</ul>
							</div>
						))
					) : <p>No posts yet.</p>
				) : (
					<>
						<a href="?#blog">All posts</a>
						{Post ? <Post /> : <p>Post not found.</p>}
					</>
				)}
			</div>
			{/* <ScrollCue href="#overview" direction="up">Back to top</ScrollCue> */}
		</section>
	)
}
