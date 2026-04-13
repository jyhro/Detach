/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import '@/global.css'

import { Platform } from 'react-native'

export const Colors = {
	light: {
		text: '#000000',
		background: '#ffffff',
		backgroundElement: '#F0F0F3',
		backgroundSelected: '#E0E1E6',
		textSecondary: '#60646C',
	},
	dark: {
		text: '#ffffff',
		background: '#000000',
		backgroundElement: '#212225',
		backgroundSelected: '#2E3135',
		textSecondary: '#B0B4BA',
	},
	ocean: {
		text: '#E8F6FF',
		background: '#0B1B2B',
		backgroundElement: '#122A40',
		backgroundSelected: '#1F4366',
		textSecondary: '#98B6CC',
	},
	sunset: {
		text: '#2D160F',
		background: '#FFF4EE',
		backgroundElement: '#FFE6D8',
		backgroundSelected: '#FFC7A8',
		textSecondary: '#8A5A43',
	},
	forest: {
		text: '#E8F5EE',
		background: '#0D1F17',
		backgroundElement: '#163126',
		backgroundSelected: '#24513E',
		textSecondary: '#9BB8AA',
	},
	grape: {
		text: '#F3ECFF',
		background: '#1E1233',
		backgroundElement: '#2A1A47',
		backgroundSelected: '#452A70',
		textSecondary: '#BCA9DF',
	},
	midnight: {
		text: '#EAF2FF',
		background: '#0B1220',
		backgroundElement: '#131E33',
		backgroundSelected: '#223558',
		textSecondary: '#A6B6D1',
	},
	mint: {
		text: '#0F2A25',
		background: '#F2FFFB',
		backgroundElement: '#DEFAF1',
		backgroundSelected: '#BDEEDB',
		textSecondary: '#4D6E66',
	},
	sand: {
		text: '#2F2418',
		background: '#FFFBF4',
		backgroundElement: '#F8EFDF',
		backgroundSelected: '#EEDCC1',
		textSecondary: '#7C6750',
	},
	rose: {
		text: '#32141D',
		background: '#FFF6F9',
		backgroundElement: '#FFE5EE',
		backgroundSelected: '#F9C9DB',
		textSecondary: '#8A5568',
	},
} as const

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark

export const Fonts = Platform.select({
	ios: {
		/** iOS `UIFontDescriptorSystemDesignDefault` */
		sans: 'system-ui',
		/** iOS `UIFontDescriptorSystemDesignSerif` */
		serif: 'ui-serif',
		/** iOS `UIFontDescriptorSystemDesignRounded` */
		rounded: 'ui-rounded',
		/** iOS `UIFontDescriptorSystemDesignMonospaced` */
		mono: 'ui-monospace',
	},
	default: {
		sans: 'normal',
		serif: 'serif',
		rounded: 'normal',
		mono: 'monospace',
	},
	web: {
		sans: 'var(--font-display)',
		serif: 'var(--font-serif)',
		rounded: 'var(--font-rounded)',
		mono: 'var(--font-mono)',
	},
})

export const Spacing = {
	half: 2,
	one: 4,
	two: 8,
	three: 16,
	four: 24,
	five: 32,
	six: 64,
} as const

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0
export const MaxContentWidth = 800
