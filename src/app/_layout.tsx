import { AppThemeProvider, useAppTheme } from '@/components/app-theme-context'
import { BottomTabInset, Spacing } from '@/constants/theme'
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native'
import { Stack } from 'expo-router'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { Toaster } from 'sonner-native'

function RootStack() {
	const { resolvedTheme, palette } = useAppTheme()
	const isDarkTheme = ['dark', 'ocean', 'forest', 'grape', 'midnight'].includes(resolvedTheme)
	const navigationTheme = isDarkTheme
		? {
				...DarkTheme,
				colors: {
					...DarkTheme.colors,
					background: palette.background,
					card: palette.background,
				},
			}
		: {
				...DefaultTheme,
				colors: {
					...DefaultTheme.colors,
					background: palette.background,
					card: palette.background,
				},
			}

	return (
		<GestureHandlerRootView style={{ flex: 1, backgroundColor: palette.background }}>
			<ThemeProvider value={navigationTheme}>
				<>
					<Stack
						screenOptions={{
							headerShown: false,
							animation: 'ios_from_right',
							animationDuration: 260,
							gestureEnabled: true,
							fullScreenGestureEnabled: true,
							statusBarAnimation: 'fade',
							contentStyle: {
								backgroundColor: palette.background,
							},
						}}
					>
						<Stack.Screen
							name='(tabs)'
							options={{}}
						/>
						<Stack.Screen
							name='settings'
							options={{
								presentation: 'modal',
								animation: 'slide_from_right',
								animationDuration: 300,
								gestureEnabled: true,
							}}
						/>
						<Stack.Screen
							name='appearance'
							options={{
								presentation: 'modal',
								animation: 'slide_from_right',
								animationDuration: 300,
								gestureEnabled: true,
							}}
						/>
					</Stack>
					<Toaster
						position='bottom-center'
						visibleToasts={1}
						offset={BottomTabInset + Spacing.four}
						richColors={false}
						icons={{
							success: null,
							error: null,
							warning: null,
							info: null,
							loading: null,
						}}
						toastOptions={{
							style: {
								minHeight: 0,
								paddingVertical: 1,
								paddingHorizontal: 1,
								borderRadius: 999,
								marginHorizontal: 24,
								backgroundColor: palette.background,
								borderColor: palette.backgroundSelected,
								borderWidth: 1,
							},
							titleStyle: {
								fontSize: 0,
								lineHeight: 0,
								height: 0,
							},
							descriptionStyle: {
								fontSize: 16,
								lineHeight: 14,
								marginTop: 0,
								flexShrink: 1,
								color: palette.text,
							},
							toastContentStyle: {
								gap: 10,
								alignItems: 'center',
							},
							textContainerStyle: {
								flexDirection: 'row',
								alignItems: 'center',
								justifyContent: 'space-between',
								gap: 8,
							},
							buttonsStyle: {
								width: 'auto',
								justifyContent: 'flex-end',
								marginTop: 0,
							},
							actionButtonStyle: {
								paddingVertical: 8,
								paddingHorizontal: 24,
								minHeight: 0,
								alignSelf: 'flex-end',
								borderRadius: 999,
								backgroundColor: palette.background,
								borderColor: palette.backgroundSelected,
								borderWidth: 1,
							},
							actionButtonTextStyle: {
								fontSize: 12,
								color: palette.text,
							},
						}}
					/>
				</>
			</ThemeProvider>
		</GestureHandlerRootView>
	)
}

export default function IndexLayout() {
	return (
		<AppThemeProvider>
			<RootStack />
		</AppThemeProvider>
	)
}
