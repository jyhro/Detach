import { useAppTheme } from '@/components/app-theme-context'

export function useTheme() {
	const { palette } = useAppTheme()

	return palette
}
