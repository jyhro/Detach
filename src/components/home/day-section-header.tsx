import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { Spacing } from '@/constants/theme'
import { useTheme } from '@/hooks/use-theme'
import { StyleSheet } from 'react-native'

import type { DaySection } from './types'

type DaySectionHeaderProps = {
	section: DaySection
}

export function DaySectionHeader({ section }: DaySectionHeaderProps) {
	const theme = useTheme()

	return (
		<ThemedView
			style={[
				styles.monthHeaderRow,
				{
					borderBottomColor: theme.backgroundSelected,
				},
			]}
		>
			<ThemedText
				type='small'
				themeColor='textSecondary'
				style={styles.monthHeaderLabel}
			>
				{section.dayLabel}
			</ThemedText>
			<ThemedView style={styles.monthCounterBadge}>
				<ThemedText
					type='small'
					themeColor='textSecondary'
				>
					{section.count}
				</ThemedText>
			</ThemedView>
		</ThemedView>
	)
}

const styles = StyleSheet.create({
	monthHeaderRow: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginTop: Spacing.three,
		paddingBottom: Spacing.one,
		borderBottomWidth: 1,
	},
	monthHeaderLabel: {
		textTransform: 'uppercase',
		letterSpacing: 1.2,
	},
	monthCounterBadge: {
		minWidth: 24,
		alignItems: 'center',
	},
})
