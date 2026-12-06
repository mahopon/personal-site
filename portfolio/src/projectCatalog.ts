interface ProjectMetadata {
	title: string
	summary: string
	tech?: string[]
	featured?: boolean
	writeUp: string[]
	screenshots?: { file: string; alt: string }[]
}

const metadata = import.meta.glob<ProjectMetadata>('./projects/*/project.json', {
	eager: true,
	import: 'default',
})

const images = import.meta.glob<string>('./projects/*/**/*.{avif,gif,jpeg,jpg,png,webp}', {
	eager: true,
	import: 'default',
	query: '?url',
})

export const projects = Object.entries(metadata).map(([path, project]) => {
	const folder = path.slice(0, -'/project.json'.length)
	const slug = folder.slice('./projects/'.length)
	const screenshots = (project.screenshots ?? []).map(({ file, alt }) => {
		const src = images[`${folder}/${file}`]
		if (!src) throw new Error(`Missing screenshot "${file}" for project "${slug}"`)
		return { src, alt }
	})

	return { ...project, slug, href: `/projects/${encodeURIComponent(slug)}`, screenshots }
}).sort((a, b) => a.title.localeCompare(b.title) || a.slug.localeCompare(b.slug))

export const featuredProject = projects.find((project) => project.featured)
