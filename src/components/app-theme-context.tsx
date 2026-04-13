import { Colors } from '@/constants/theme'
import { useColorScheme } from '@/hooks/use-color-scheme'
import React, { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react'

export type AppThemeOption =
	| 'system'
	| 'light'
	| 'dark'
	| 'ocean'
	| 'sunset'
	| 'forest'
	| 'grape'
	| 'midnight'
	| 'mint'
	| 'sand'
	| 'rose'

type AppThemeContextValue = {
	selectedTheme: AppThemeOption
	setSelectedTheme: React.Dispatch<React.SetStateAction<AppThemeOption>>
	resolvedTheme: Exclude<AppThemeOption, 'system'>
	palette: (typeof Colors)[keyof typeof Colors]
}

const AppThemeContext = createContext<AppThemeContextValue | null>(null)

function resolveSystemTheme(scheme: ReturnType<typeof useColorScheme>) {
	return scheme === 'dark' ? 'dark' : 'light'
}

export function AppThemeProvider({ children }: PropsWithChildren) {
	const systemScheme = useColorScheme()
	const [selectedTheme, setSelectedTheme] = useState<AppThemeOption>('system')

	const resolvedTheme = useMemo<Exclude<AppThemeOption, 'system'>>(() => {
		if (selectedTheme === 'system') {
			return resolveSystemTheme(systemScheme)
		}

		return selectedTheme
	}, [selectedTheme, systemScheme])

	const value = useMemo(
		() => ({
			selectedTheme,
			setSelectedTheme,
			resolvedTheme,
			palette: Colors[resolvedTheme],
		}),
		[resolvedTheme, selectedTheme]
	)

	return <AppThemeContext.Provider value={value}>{children}</AppThemeContext.Provider>
}

export function useAppTheme() {
	const context = useContext(AppThemeContext)

	if (!context) {
		throw new Error('useAppTheme must be used within AppThemeProvider')
	}

	return context
}
