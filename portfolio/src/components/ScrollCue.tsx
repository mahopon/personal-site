type ScrollCueProps = {
	href: string
	children: string
	direction?: 'up' | 'down'
}

export default function ScrollCue({ href, children, direction = 'down' }: ScrollCueProps) {
	return (
		<a className="scroll-cue" href={href}>
			<p>{children}</p>
			<span className="scroll-cue-chevrons" data-direction={direction} aria-hidden="true" />
		</a>
	)
}
