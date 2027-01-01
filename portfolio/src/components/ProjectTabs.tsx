import { useId, useState, type KeyboardEvent } from 'react'
import type { ProjectTab } from '../projectCatalog'

export default function ProjectTabs({ label, tabs }: { label: string; tabs: ProjectTab[] }) {
	const id = useId()
	const [selectedIndex, setSelectedIndex] = useState(0)

	function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
		let nextIndex: number
		switch (event.key) {
			case 'ArrowRight':
				nextIndex = (index + 1) % tabs.length
				break
			case 'ArrowLeft':
				nextIndex = (index - 1 + tabs.length) % tabs.length
				break
			case 'Home':
				nextIndex = 0
				break
			case 'End':
				nextIndex = tabs.length - 1
				break
			default:
				return
		}
		event.preventDefault()
		setSelectedIndex(nextIndex)
		event.currentTarget.ownerDocument.getElementById(`${id}-tab-${nextIndex}`)?.focus()
	}

	return (
		<div className="project-tabs">
			<div className="project-tab-list" role="tablist" aria-label={label}>
				{tabs.map((tab, index) => (
					<button
						key={tab.label}
						type="button"
						role="tab"
						id={`${id}-tab-${index}`}
						aria-controls={`${id}-panel-${index}`}
						aria-selected={index === selectedIndex}
						tabIndex={index === selectedIndex ? 0 : -1}
						onClick={() => setSelectedIndex(index)}
						onKeyDown={(event) => handleTabKey(event, index)}
					>
						{tab.label}
					</button>
				))}
			</div>
			{tabs.map((tab, index) => {
				const List = tab.flow ? 'ol' : 'ul'
				return (
					<div
						key={tab.label}
						className="project-tab-panel"
						role="tabpanel"
						id={`${id}-panel-${index}`}
						aria-labelledby={`${id}-tab-${index}`}
						tabIndex={0}
						hidden={index !== selectedIndex}
					>
						<List className={tab.flow ? 'project-tab-steps project-tab-flow' : 'project-tab-steps'} role="list">
							{tab.steps.map(({ title, detail }) => (
								<li key={title}>
									<h3>{title}</h3>
									<p>{detail}</p>
								</li>
							))}
						</List>
					</div>
				)
			})}
		</div>
	)
}
