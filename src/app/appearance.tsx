import { AppThemeOption, useAppTheme } from '@/components/app-theme-context'
import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { Spacing } from '@/constants/theme'
import { useTheme } from '@/hooks/use-theme'
import { useRouter } from 'expo-router'
import { ArrowLeft, Check } from 'lucide-react-native'
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

type ThemeOption = {
	key: AppThemeOption
	label: string
	description: string
	preview: {
		background: string
		backgroundElement: string
		backgroundSelected: string
		text: string
	}
}

const CORE_THEME_OPTIONS: ThemeOption[] = [
	{
		key: 'system',
		label: 'System',
		description: 'Follows your device appearance',
		preview: {
			background: '#F7F7FA',
			backgroundElement: '#ECECF1',
			backgroundSelected: '#D9DBE3',
			text: '#20232A',
		},
	},
	{
		key: 'dark',
		label: 'Dark',
		description: 'Low-light interface',
		preview: {
			background: '#000000',
			backgroundElement: '#212225',
			backgroundSelected: '#2E3135',
			text: '#FFFFFF',
		},
	},
	{
		key: 'light',
		label: 'Light',
		description: 'Bright and clean',
		preview: {
			background: '#FFFFFF',
			backgroundElement: '#F0F0F3',
			backgroundSelected: '#E0E1E6',
			text: '#000000',
		},
	},
]

const EXTRA_THEME_OPTIONS: ThemeOption[] = [
	{
		key: 'ocean',
		label: 'Ocean',
		description: 'Cool blue contrast',
		preview: {
			background: '#0B1B2B',
			backgroundElement: '#122A40',
			backgroundSelected: '#1F4366',
			text: '#E8F6FF',
		},
	},
	{
		key: 'sunset',
		label: 'Sunset',
		description: 'Warm soft tones',
		preview: {
			background: '#FFF4EE',
			backgroundElement: '#FFE6D8',
			backgroundSelected: '#FFC7A8',
			text: '#2D160F',
		},
	},
	{
		key: 'forest',
		label: 'Forest',
		description: 'Grounded green depth',
		preview: {
			background: '#0D1F17',
			backgroundElement: '#163126',
			backgroundSelected: '#24513E',
			text: '#E8F5EE',
		},
	},
	{
		key: 'grape',
		label: 'Grape',
		description: 'Bold violet night',
		preview: {
			background: '#1E1233',
			backgroundElement: '#2A1A47',
			backgroundSelected: '#452A70',
			text: '#F3ECFF',
		},
	},
	{
		key: 'midnight',
		label: 'Midnight',
		description: 'Deep navy contrast',
		preview: {
			background: '#0B1220',
			backgroundElement: '#131E33',
			backgroundSelected: '#223558',
			text: '#EAF2FF',
		},
	},
	{
		key: 'mint',
		label: 'Mint',
		description: 'Fresh bright calm',
		preview: {
			background: '#F2FFFB',
			backgroundElement: '#DEFAF1',
			backgroundSelected: '#BDEEDB',
			text: '#0F2A25',
		},
	},
	{
		key: 'sand',
		label: 'Sand',
		description: 'Soft neutral warmth',
		preview: {
			background: '#FFFBF4',
			backgroundElement: '#F8EFDF',
			backgroundSelected: '#EEDCC1',
			text: '#2F2418',
		},
	},
	{
		key: 'rose',
		label: 'Rose',
		description: 'Gentle blush tones',
		preview: {
			background: '#FFF6F9',
			backgroundElement: '#FFE5EE',
			backgroundSelected: '#F9C9DB',
			text: '#32141D',
		},
	},
]

const LIGHT_THEME_KEYS: AppThemeOption[] = ['sunset', 'mint', 'sand', 'rose']

const DARK_THEME_KEYS: AppThemeOption[] = ['ocean', 'forest', 'grape', 'midnight']

function ThemePreview({ option }: { option: ThemeOption }) {
	return (
		<View
			style={[
				styles.preview,
				{
					backgroundColor: option.preview.background,
					borderColor: option.preview.backgroundSelected,
				},
			]}
		>
			<View
				style={[
					styles.previewHeader,
					{ backgroundColor: option.preview.backgroundElement },
				]}
			/>
			<View style={styles.previewBody}>
				<View
					style={[
						styles.previewLine,
						{ backgroundColor: option.preview.backgroundSelected },
					]}
				/>
				<View style={[styles.previewPill, { backgroundColor: option.preview.text }]} />
			</View>
		</View>
	)
}

export default function AppearanceScreen() {
	const router = useRouter()
	const theme = useTheme()
	const { selectedTheme, setSelectedTheme } = useAppTheme()
	const lightThemes = EXTRA_THEME_OPTIONS.filter((option) =>
		LIGHT_THEME_KEYS.includes(option.key)
	)
	const darkThemes = EXTRA_THEME_OPTIONS.filter((option) => DARK_THEME_KEYS.includes(option.key))

	return (
		<ThemedView style={styles.container}>
			<SafeAreaView style={styles.safeArea}>
				<View style={styles.headerRow}>
					<TouchableOpacity onPress={() => router.back()}>
						<ArrowLeft color={theme.text} />
					</TouchableOpacity>
					<ThemedText type='subtitle'>Appearance</ThemedText>
				</View>

				<ThemedText
					type='small'
					themeColor='textSecondary'
				>
					System, Dark and Light are quick presets. Additional themes are grouped below.
				</ThemedText>

				<ScrollView
					showsVerticalScrollIndicator={false}
					contentContainerStyle={styles.scrollContent}
				>
					<View
						style={[
							styles.coreCard,
							{
								backgroundColor: theme.backgroundElement,
								borderColor: theme.backgroundSelected,
							},
						]}
					>
						{CORE_THEME_OPTIONS.map((option) => {
							const isSelected = selectedTheme === option.key
							return (
								<TouchableOpacity
									key={option.key}
									onPress={() => setSelectedTheme(option.key)}
									activeOpacity={0.85}
									style={[
										styles.corePill,
										{
											backgroundColor: isSelected
												? theme.background
												: theme.backgroundElement,
											borderColor: isSelected
												? theme.text
												: theme.backgroundSelected,
										},
									]}
								>
									<ThemedText type='smallBold'>{option.label}</ThemedText>
								</TouchableOpacity>
							)
						})}
					</View>

					<ThemedText
						type='smallBold'
						themeColor='textSecondary'
					>
						Light Themes
					</ThemedText>
					<View style={styles.list}>
						{lightThemes.map((option) => {
							const isSelected = selectedTheme === option.key
							return (
								<TouchableOpacity
									key={option.key}
									onPress={() => setSelectedTheme(option.key)}
									activeOpacity={0.85}
									style={[
										styles.option,
										{
											backgroundColor: theme.backgroundElement,
											borderColor: isSelected
												? theme.text
												: theme.backgroundSelected,
										},
									]}
								>
									<View style={styles.optionMain}>
										<View style={styles.optionText}>
											<ThemedText type='default'>{option.label}</ThemedText>
											<ThemedText
												type='small'
												themeColor='textSecondary'
											>
												{option.description}
											</ThemedText>
										</View>
										<ThemePreview option={option} />
									</View>
									{isSelected ? (
										<Check
											size={16}
											color={theme.text}
											strokeWidth={2.7}
										/>
									) : null}
								</TouchableOpacity>
							)
						})}
					</View>

					<ThemedText
						type='smallBold'
						themeColor='textSecondary'
					>
						Dark Themes
					</ThemedText>
					<View style={styles.list}>
						{darkThemes.map((option) => {
							const isSelected = selectedTheme === option.key
							return (
								<TouchableOpacity
									key={option.key}
									onPress={() => setSelectedTheme(option.key)}
									activeOpacity={0.85}
									style={[
										styles.option,
										{
											backgroundColor: theme.backgroundElement,
											borderColor: isSelected
												? theme.text
												: theme.backgroundSelected,
										},
									]}
								>
									<View style={styles.optionMain}>
										<View style={styles.optionText}>
											<ThemedText type='default'>{option.label}</ThemedText>
											<ThemedText
												type='small'
												themeColor='textSecondary'
											>
												{option.description}
											</ThemedText>
										</View>
										<ThemePreview option={option} />
									</View>
									{isSelected ? (
										<Check
											size={16}
											color={theme.text}
											strokeWidth={2.7}
										/>
									) : null}
								</TouchableOpacity>
							)
						})}
					</View>
				</ScrollView>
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
		gap: Spacing.two,
	},
	scrollContent: {
		gap: Spacing.two,
		paddingBottom: Spacing.four,
	},
	headerRow: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: Spacing.three,
	},
	coreCard: {
		borderWidth: 1,
		borderRadius: 14,
		padding: Spacing.one,
		flexDirection: 'row',
		gap: Spacing.one,
	},
	corePill: {
		flex: 1,
		borderWidth: 1,
		borderRadius: 999,
		paddingVertical: Spacing.one,
		alignItems: 'center',
	},
	list: {
		gap: Spacing.two,
	},
	option: {
		borderWidth: 1,
		borderRadius: 14,
		paddingHorizontal: Spacing.three,
		paddingVertical: Spacing.two,
		gap: Spacing.one,
	},
	optionMain: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		gap: Spacing.two,
	},
	optionText: {
		flexShrink: 1,
		gap: Spacing.half,
	},
	preview: {
		width: 82,
		height: 52,
		borderRadius: 10,
		borderWidth: 1,
		overflow: 'hidden',
	},
	previewHeader: {
		height: 12,
	},
	previewBody: {
		padding: 6,
		gap: 6,
	},
	previewLine: {
		height: 8,
		borderRadius: 4,
	},
	previewPill: {
		height: 6,
		width: '55%',
		borderRadius: 999,
		opacity: 0.45,
	},
})
