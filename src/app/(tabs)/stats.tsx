import { useFocusEffect } from 'expo-router'
import React, { useCallback, useMemo, useState } from 'react'
import { Pressable, StyleSheet } from 'react-native'
import Svg, { Circle, Line, Path, Text as SvgText } from 'react-native-svg'

import { useSetAppFab } from '@/components/app-fab-context'
import { useSetAppHeaderTitle } from '@/components/app-header-context'
import { useHomeItems } from '@/components/home/items-context'
import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { MaxContentWidth, Spacing } from '@/constants/theme'
import { useTheme } from '@/hooks/use-theme'

type TimeFilter = 'weekly' | 'monthly' | 'yearly'

const TIME_FILTER_OPTIONS: Array<{ key: TimeFilter; label: string }> = [
	{ key: 'weekly', label: 'Weekly' },
	{ key: 'monthly', label: 'Monthly' },
	{ key: 'yearly', label: 'Yearly' },
]

function getPeriodStart(filter: TimeFilter) {
	const now = new Date()

	if (filter === 'weekly') {
		return new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6)
	}

	if (filter === 'monthly') {
		return new Date(now.getFullYear(), now.getMonth(), 1)
	}

	return new Date(now.getFullYear(), 0, 1)
}

function getLatestEventDate(detachEvents: Date[]) {
	if (detachEvents.length === 0) return new Date()

	return detachEvents.reduce((latest, current) =>
		current.getTime() > latest.getTime() ? current : latest
	)
}

function isSameDay(a: Date, b: Date) {
	return (
		a.getFullYear() === b.getFullYear() &&
		a.getMonth() === b.getMonth() &&
		a.getDate() === b.getDate()
	)
}

function getSeriesForFilter(filter: TimeFilter, detachEvents: Date[]) {
	const now = new Date()
	const latestEventDate = getLatestEventDate(detachEvents)

	if (filter === 'weekly') {
		return Array.from({ length: 7 }, (_, i) => {
			const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (6 - i))
			const value = detachEvents.filter((eventDate) => isSameDay(eventDate, day)).length
			const weekday = new Intl.DateTimeFormat('es-ES', { weekday: 'short' }).format(day)
			return {
				label: `${day.getDate()}`,
				value,
				tick: weekday.slice(0, 1).toUpperCase(),
				showTick: true,
			}
		})
	}

	if (filter === 'monthly') {
		const year = now.getFullYear()
		const month = now.getMonth()
		const daysInMonth = new Date(year, month + 1, 0).getDate()

		return Array.from({ length: daysInMonth }, (_, i) => {
			const day = new Date(year, month, i + 1)
			const value = detachEvents.filter((eventDate) => isSameDay(eventDate, day)).length
			const dayNumber = i + 1
			return {
				label: `${dayNumber}`,
				value,
				tick: `${dayNumber}`,
				showTick: dayNumber === 1 || dayNumber % 5 === 0 || dayNumber === daysInMonth,
			}
		})
	}

	return Array.from({ length: 12 }, (_, i) => {
		const monthDate = new Date(latestEventDate.getFullYear(), i, 1)
		const monthStart = new Date(monthDate.getFullYear(), monthDate.getMonth(), 1)
		const nextMonthStart = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 1)
		const value = detachEvents.filter(
			(eventDate) => eventDate >= monthStart && eventDate < nextMonthStart
		).length
		const monthLabel = new Intl.DateTimeFormat('en-US', { month: 'short' }).format(monthDate)

		return {
			label: `${monthDate.getFullYear()}-${`${monthDate.getMonth() + 1}`.padStart(2, '0')}`,
			value,
			tick: monthLabel.slice(0, 3),
			showTick: true,
		}
	})
}

export default function StatsScreen() {
	const setHeaderTitle = useSetAppHeaderTitle()
	const { setVisible: setFabVisible, setOnPress: setFabOnPress } = useSetAppFab()
	const { items } = useHomeItems()
	const [timeFilter, setTimeFilter] = useState<TimeFilter>('monthly')
	const [chartWidth, setChartWidth] = useState(320)
	const theme = useTheme()
	const detachEvents = useMemo(() => items.map((item) => new Date(item.created_at)), [items])
	const latestEventDate = useMemo(() => getLatestEventDate(detachEvents), [detachEvents])
	const series = useMemo(
		() => getSeriesForFilter(timeFilter, detachEvents),
		[detachEvents, timeFilter]
	)
	const detachCount = useMemo(() => {
		const periodStart =
			timeFilter === 'yearly'
				? new Date(latestEventDate.getFullYear(), 0, 1)
				: getPeriodStart(timeFilter)
		return detachEvents.filter((eventDate) => eventDate >= periodStart).length
	}, [detachEvents, latestEventDate, timeFilter])
	const periodLabel = useMemo(() => {
		if (timeFilter === 'weekly') return 'this week'
		if (timeFilter === 'monthly') return 'this month'
		return `in ${latestEventDate.getFullYear()}`
	}, [latestEventDate, timeFilter])
	const summaryText = useMemo(() => {
		if (detachCount === 0) return `No detaches ${periodLabel}`
		if (detachCount === 1) return `1 detach ${periodLabel}`
		return `${detachCount} detaches ${periodLabel}`
	}, [detachCount, periodLabel])
	const chartHeight = 210
	const chartPaddingX = 16
	const chartPaddingY = 16
	const chartBottom = chartHeight - 34
	const maxValue = Math.max(1, ...series.map((point) => point.value))
	const drawableWidth = Math.max(1, chartWidth - chartPaddingX * 2)
	const drawableHeight = chartBottom - chartPaddingY
	const xStep = series.length > 1 ? drawableWidth / (series.length - 1) : 0
	const points = series.map((point, index) => {
		const x = chartPaddingX + index * xStep
		const y = chartPaddingY + drawableHeight - (point.value / maxValue) * drawableHeight
		return { x, y, tick: point.tick, showTick: point.showTick }
	})
	const pathD = points
		.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
		.join(' ')

	useFocusEffect(
		useCallback(() => {
			setHeaderTitle('Stats')
			setFabVisible(false)
			setFabOnPress(null)
		}, [setFabOnPress, setFabVisible, setHeaderTitle])
	)

	return (
		<ThemedView style={styles.container}>
			<ThemedView style={styles.titleContainer}>
				<ThemedView
					style={[
						styles.timeFilterContainer,
						{
							backgroundColor: theme.backgroundElement,
							borderColor: theme.backgroundSelected,
						},
					]}
				>
					{TIME_FILTER_OPTIONS.map((option) => {
						const isActive = option.key === timeFilter

						return (
							<Pressable
								key={option.key}
								onPress={() => setTimeFilter(option.key)}
								style={[
									styles.timeFilterButton,
									isActive && {
										backgroundColor: theme.background,
									},
								]}
							>
								<ThemedText
									type='smallBold'
									themeColor={isActive ? 'text' : 'textSecondary'}
								>
									{option.label}
								</ThemedText>
							</Pressable>
						)
					})}
				</ThemedView>

				<ThemedText type='default'>{summaryText}</ThemedText>
				<ThemedView
					onLayout={(event) => setChartWidth(event.nativeEvent.layout.width)}
					style={styles.chartContainer}
				>
					<Svg
						width={chartWidth}
						height={chartHeight}
					>
						<Line
							x1={chartPaddingX}
							y1={chartBottom}
							x2={chartWidth - chartPaddingX}
							y2={chartBottom}
							stroke={theme.backgroundSelected}
							strokeWidth={1}
						/>
						<Path
							d={pathD}
							fill='none'
							stroke={theme.text}
							strokeWidth={2}
						/>
						{points.map((point, index) => (
							<React.Fragment key={`point-${index}`}>
								<Circle
									cx={point.x}
									cy={point.y}
									r={3.5}
									fill={theme.background}
									stroke={theme.text}
									strokeWidth={2}
								/>
								{point.showTick && (
									<SvgText
										x={point.x}
										y={chartHeight - 10}
										fontSize='10'
										fill={theme.textSecondary}
										textAnchor='middle'
									>
										{point.tick}
									</SvgText>
								)}
							</React.Fragment>
						))}
					</Svg>
				</ThemedView>
			</ThemedView>
		</ThemedView>
	)
}

const styles = StyleSheet.create({
	scrollView: {
		flex: 1,
	},
	contentContainer: {
		flexDirection: 'row',
		justifyContent: 'center',
	},
	container: {
		maxWidth: MaxContentWidth,
		flexGrow: 1,
	},
	titleContainer: {
		marginTop: Spacing.three,
		paddingHorizontal: Spacing.four,
		gap: Spacing.two,
	},
	chartContainer: {
		width: '100%',
		maxWidth: MaxContentWidth,
		marginTop: Spacing.two,
	},
	timeFilterContainer: {
		justifyContent: 'space-between',
		flexDirection: 'row',
		alignItems: 'center',
		borderWidth: 1,
		borderRadius: 999,
		padding: Spacing.one,
		gap: Spacing.one,
		marginBottom: Spacing.two,
	},
	timeFilterButton: {
		paddingHorizontal: Spacing.three,
		paddingVertical: Spacing.two,
		borderRadius: 999,
	},
	centerText: {
		textAlign: 'center',
	},
})
