import { NativeTabs } from 'expo-router/unstable-native-tabs'
import React from 'react'
import { useTheme } from '@/hooks/use-theme'

export default function AppTabs() {
	const theme = useTheme()

	return (
		<NativeTabs
			backgroundColor={theme.background}
			indicatorColor={theme.backgroundSelected}
			iconColor={{
				default: theme.textSecondary,
				selected: theme.text,
			}}
			labelStyle={{
				default: { color: theme.textSecondary },
				selected: { color: theme.text },
			}}
			disableTransparentOnScrollEdge
		>
			<NativeTabs.Trigger name='index'>
				<NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
				<NativeTabs.Trigger.Icon
					src={require('@/assets/images/tabIcons/house.png')}
					renderingMode='template'
				/>
			</NativeTabs.Trigger>
			<NativeTabs.Trigger name='stats'>
				<NativeTabs.Trigger.Label>Stats</NativeTabs.Trigger.Label>
				<NativeTabs.Trigger.Icon
					src={require('@/assets/images/tabIcons/chart-no-axes-column.png')}
					renderingMode='template'
				/>
			</NativeTabs.Trigger>
		</NativeTabs>
	)
}
