import React, { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react'

type AppHeaderContextValue = {
	title: string
	setTitle: (title: string) => void
}

const AppHeaderContext = createContext<AppHeaderContextValue | null>(null)

export function AppHeaderProvider({ children }: PropsWithChildren) {
	const [title, setTitle] = useState('Detach')

	const value = useMemo(
		() => ({
			title,
			setTitle,
		}),
		[title]
	)

	return <AppHeaderContext.Provider value={value}>{children}</AppHeaderContext.Provider>
}

export function useAppHeaderTitle() {
	const context = useContext(AppHeaderContext)
	if (!context) {
		throw new Error('useAppHeaderTitle must be used inside AppHeaderProvider')
	}

	return context.title
}

export function useSetAppHeaderTitle() {
	const context = useContext(AppHeaderContext)
	if (!context) {
		throw new Error('useSetAppHeaderTitle must be used inside AppHeaderProvider')
	}

	return context.setTitle
}
