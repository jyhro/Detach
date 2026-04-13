import { MaxContentWidth, Spacing } from '@/constants/theme'
import { useTheme } from '@/hooks/use-theme'
import { useRouter } from 'expo-router'
import { Settings } from 'lucide-react-native'
import { StyleSheet, TouchableOpacity } from 'react-native'

import { useAppHeaderTitle } from '@/components/app-header-context'
import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'

type AppHeaderProps = {
	title?: string
}

export function AppHeader({ title = 'Detach' }: AppHeaderProps) {
	const router = useRouter()
	const theme = useTheme()
	const contextTitle = useAppHeaderTitle()
	const resolvedTitle = title === 'Detach' ? contextTitle : title

	return (
		<ThemedView style={styles.wrapper}>
			<ThemedView style={styles.header}>
				<ThemedText type='subtitle'>{resolvedTitle}</ThemedText>
				<TouchableOpacity
					hitSlop={8}
					onPress={() => router.push('/settings')}
				>
					<Settings color={theme.text} />
				</TouchableOpacity>
			</ThemedView>
		</ThemedView>
	)
}

const styles = StyleSheet.create({
	wrapper: {
		paddingHorizontal: Spacing.four,
		maxWidth: MaxContentWidth,
		alignSelf: 'stretch',
	},
	header: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		paddingTop: Spacing.one,
		paddingBottom: Spacing.two,
	},
})
