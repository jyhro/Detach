export type ListItem = {
	id: string
	text: string
	created_at: Date | string
}

export type DaySection = {
	id: string
	dayLabel: string
	count: number
	data: ListItem[]
}
