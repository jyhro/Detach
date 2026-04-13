import React, { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react'

import { INITIAL_ITEMS } from '@/components/home/initial-items'
import type { ListItem } from '@/components/home/types'

type HomeItemsContextValue = {
	items: ListItem[]
	setItems: React.Dispatch<React.SetStateAction<ListItem[]>>
}

const HomeItemsContext = createContext<HomeItemsContextValue | null>(null)

export function HomeItemsProvider({ children }: PropsWithChildren) {
	const [items, setItems] = useState<ListItem[]>(INITIAL_ITEMS)

	const value = useMemo(
		() => ({
			items,
			setItems,
		}),
		[items]
	)

	return <HomeItemsContext.Provider value={value}>{children}</HomeItemsContext.Provider>
}

export function useHomeItems() {
	const context = useContext(HomeItemsContext)
	if (!context) {
		throw new Error('useHomeItems must be used within HomeItemsProvider')
	}

	return context
}
