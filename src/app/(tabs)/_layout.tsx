import { AnimatedSplashOverlay } from '@/components/animated-icon'
import { AppFabProvider, useAppFab } from '@/components/app-fab-context'
import { AppHeader } from '@/components/app-header'
import { AppHeaderProvider } from '@/components/app-header-context'
import AppTabs from '@/components/app-tabs'
import { HomeItemsProvider } from '@/components/home/items-context'
import { ThemedText } from '@/components/themed-text'
import { BottomTabInset, Spacing } from '@/constants/theme'
import { useTheme } from '@/hooks/use-theme'
import React from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

function TabsFloatingActionButton() {
	const { visible, onPress } = useAppFab()
	const theme = useTheme()

	if (!visible || !onPress) return null

	return (
		<View
			pointerEvents='box-none'
			style={styles.fabLayer}
		>
			<Pressable
				onPress={onPress}
				style={[
					styles.fab,
					{
						backgroundColor: theme.backgroundElement,
						borderColor: theme.backgroundSelected,
					},
				]}
			>
				<ThemedText type='subtitle'>+</ThemedText>
			</Pressable>
		</View>
	)
}

export default function TabLayout() {
	return (
		<AppHeaderProvider>
			<AppFabProvider>
				<HomeItemsProvider>
					<SafeAreaView edges={['top']}>
						<AppHeader />
					</SafeAreaView>
					<AnimatedSplashOverlay />
					<AppTabs />
					<TabsFloatingActionButton />
				</HomeItemsProvider>
			</AppFabProvider>
		</AppHeaderProvider>
	)
}

const styles = StyleSheet.create({
	fabLayer: {
		...StyleSheet.absoluteFillObject,
		zIndex: 999,
		elevation: 999,
	},
	fab: {
		position: 'absolute',
		right: Spacing.four,
		bottom: BottomTabInset + Spacing.four,
		width: 52,
		height: 52,
		borderRadius: 26,
		alignItems: 'center',
		justifyContent: 'center',
		borderWidth: 1,
		zIndex: 1000,
		elevation: 1000,
	},
})
