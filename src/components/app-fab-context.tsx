import React, { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react'

type AppFabContextValue = {
	visible: boolean
	onPress: (() => void) | null
	setVisible: (visible: boolean) => void
	setOnPress: (onPress: (() => void) | null) => void
}

const AppFabContext = createContext<AppFabContextValue | null>(null)

export function AppFabProvider({ children }: PropsWithChildren) {
	const [visible, setVisible] = useState(false)
	const [onPress, setOnPress] = useState<(() => void) | null>(null)

	const value = useMemo(
		() => ({
			visible,
			onPress,
			setVisible,
			setOnPress,
		}),
		[visible, onPress]
	)

	return <AppFabContext.Provider value={value}>{children}</AppFabContext.Provider>
}

function useAppFabContext() {
	const context = useContext(AppFabContext)
	if (!context) {
		throw new Error('App FAB hooks must be used inside AppFabProvider')
	}

	return context
}

export function useAppFab() {
	const { visible, onPress } = useAppFabContext()
	return { visible, onPress }
}

export function useSetAppFab() {
	const { setVisible, setOnPress } = useAppFabContext()
	return { setVisible, setOnPress }
}
