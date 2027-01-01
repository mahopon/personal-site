export interface ProjectScreenshot {
	src: string
	alt: string
	caption?: string
}

export interface ProjectTab {
	label: string
	flow?: boolean
	steps: { title: string; detail: string }[]
}

interface ProjectMetadata {
	title: string
	summary: string
	codeURL?: string
	tech?: string[]
	featured?: boolean
	writeUp?: string[]
	tabs?: ProjectTab[]
	previewScreenshot?: ProjectScreenshot | null
	screenshots?: ProjectScreenshot[]
}

const metadata = import.meta.glob<ProjectMetadata>('./projects/*/project.json', {
	eager: true,
	import: 'default',
})

export const projects = Object.entries(metadata).map(([path, project]) => {
	const slug = path.slice('./projects/'.length, -'/project.json'.length)
	return {
		...project,
		slug,
		href: `/projects/${encodeURIComponent(slug)}`,
		previewScreenshot: project.previewScreenshot ?? project.screenshots?.[0],
		screenshots: project.screenshots ?? [],
	}
}).sort((a, b) => a.title.localeCompare(b.title) || a.slug.localeCompare(b.slug))

export const featuredProject = projects.find((project) => project.featured)
