import { useAppTheme } from '@/components/app-theme-context'
import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { Spacing } from '@/constants/theme'
import { useTheme } from '@/hooks/use-theme'
import { useRouter } from 'expo-router'
import { ArrowLeft, ChevronRight, Download, Info, Monitor, Upload } from 'lucide-react-native'
import type { ComponentProps } from 'react'
import { StyleSheet, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

type IconType = typeof Monitor

type SettingItemProps = {
	icon: IconType
	label: string
	value?: string
	onPress?: () => void
}

function SettingItem({ icon: Icon, label, value, onPress }: SettingItemProps) {
	const theme = useTheme()

	return (
		<TouchableOpacity
			onPress={onPress}
			activeOpacity={0.8}
			style={[
				styles.item,
				{
					backgroundColor: theme.backgroundElement,
					borderColor: theme.backgroundSelected,
				},
			]}
		>
			<View style={styles.itemLeft}>
				<Icon
					size={18}
					color={theme.text}
					strokeWidth={2.2}
				/>
				<ThemedText type='default'>{label}</ThemedText>
			</View>
			<View style={styles.itemRight}>
				{value ? (
					<ThemedText
						type='small'
						themeColor='textSecondary'
					>
						{value}
					</ThemedText>
				) : null}
				<ChevronRight
					size={16}
					color={theme.textSecondary}
					strokeWidth={2.5}
				/>
			</View>
		</TouchableOpacity>
	)
}

type SectionProps = {
	title: string
	children: ComponentProps<typeof ThemedView>['children']
}

function SettingsSection({ title, children }: SectionProps) {
	return (
		<ThemedView style={styles.section}>
			<ThemedText
				type='smallBold'
				themeColor='textSecondary'
			>
				{title}
			</ThemedText>
			<ThemedView style={styles.sectionItems}>{children}</ThemedView>
		</ThemedView>
	)
}

export default function SettingsScreen() {
	const router = useRouter()
	const theme = useTheme()
	const { selectedTheme } = useAppTheme()
	const appearanceValue = selectedTheme.charAt(0).toUpperCase() + selectedTheme.slice(1)

	const handleDismissAll = () => {
		router.back()
	}

	return (
		<ThemedView style={styles.container}>
			<SafeAreaView style={styles.safeArea}>
				<ThemedView style={styles.headerRow}>
					<TouchableOpacity onPress={handleDismissAll}>
						<ArrowLeft color={theme.text} />
					</TouchableOpacity>
					<ThemedText type='subtitle'>Settings</ThemedText>
				</ThemedView>

				<SettingsSection title='General'>
					<SettingItem
						icon={Monitor}
						label='Appearance'
						value={appearanceValue}
						onPress={() => router.push('/appearance' as never)}
					/>
				</SettingsSection>

				<SettingsSection title='Data'>
					<SettingItem
						icon={Upload}
						label='Backup'
					/>
					<SettingItem
						icon={Download}
						label='Restore'
					/>
				</SettingsSection>

				<SettingsSection title='About'>
					<SettingItem
						icon={Info}
						label='About'
					/>
				</SettingsSection>
			</SafeAreaView>
		</ThemedView>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
	safeArea: {
		flex: 1,
		paddingHorizontal: Spacing.four,
		gap: Spacing.three,
	},
	headerRow: {
		flexDirection: 'row',
		gap: Spacing.three,
		alignItems: 'center',
	},
	section: {
		gap: Spacing.two,
	},
	sectionItems: {
		gap: Spacing.two,
	},
	item: {
		borderWidth: 1,
		borderRadius: 14,
		paddingHorizontal: Spacing.three,
		paddingVertical: Spacing.two,
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
	},
	itemLeft: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: Spacing.two,
	},
	itemRight: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: Spacing.one,
	},
})
