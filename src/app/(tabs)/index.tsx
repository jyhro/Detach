import { type DateTimePickerEvent } from '@react-native-community/datetimepicker'

import { useSetAppFab } from '@/components/app-fab-context'
import { useSetAppHeaderTitle } from '@/components/app-header-context'
import { DaySectionHeader } from '@/components/home/day-section-header'
import { ItemEditorModal } from '@/components/home/item-editor-modal'
import { useHomeItems } from '@/components/home/items-context'
import { SwipeableItemRow } from '@/components/home/swipeable-item-row'
import type { DaySection, ListItem } from '@/components/home/types'
import { ThemedView } from '@/components/themed-view'
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme'
import { useFocusEffect } from 'expo-router'
import { createRef, type RefObject, useCallback, useMemo, useRef, useState } from 'react'
import { SectionList, StyleSheet } from 'react-native'
import { type SwipeableMethods } from 'react-native-gesture-handler/ReanimatedSwipeable'
import { SafeAreaView } from 'react-native-safe-area-context'
import { toast } from 'sonner-native'

export default function HomeScreen() {
	const { items, setItems } = useHomeItems()
	const [isCreateModalVisible, setIsCreateModalVisible] = useState(false)
	const [editingItemId, setEditingItemId] = useState<string | null>(null)
	const [newItemText, setNewItemText] = useState('')
	const [newItemDate, setNewItemDate] = useState(new Date())
	const [showDatePicker, setShowDatePicker] = useState(false)

	const setHeaderTitle = useSetAppHeaderTitle()
	const { setVisible: setFabVisible, setOnPress: setFabOnPress } = useSetAppFab()
	const swipeableRefs = useRef<Record<string, RefObject<SwipeableMethods | null>>>({})

	useFocusEffect(
		useCallback(() => {
			setHeaderTitle('Detach')
			setFabVisible(true)
			setFabOnPress(() => () => {
				setEditingItemId(null)
				setNewItemText('')
				setNewItemDate(new Date())
				setShowDatePicker(false)
				setIsCreateModalVisible(true)
			})

			return () => {
				setFabVisible(false)
				setFabOnPress(null)
			}
		}, [setFabOnPress, setFabVisible, setHeaderTitle])
	)

	const getSwipeableRef = useCallback((id: string) => {
		if (!swipeableRefs.current[id]) {
			swipeableRefs.current[id] = createRef<SwipeableMethods>()
		}

		return swipeableRefs.current[id]
	}, [])

	const duplicateItem = useCallback((id: string) => {
		setItems((prev) => {
			const index = prev.findIndex((i) => i.id === id)
			if (index === -1) return prev

			const item = prev[index]
			const duplicated: ListItem = {
				id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
				text: item.text,
				created_at: item.created_at,
			}

			const next = [...prev]
			next.splice(index + 1, 0, duplicated)
			return next
		})
	}, [])

	const deleteItem = useCallback(
		(id: string) => {
			let deletedItem: ListItem | null = null
			let deletedIndex = -1

			setItems((prev) => {
				deletedIndex = prev.findIndex((item) => item.id === id)
				if (deletedIndex === -1) return prev

				deletedItem = prev[deletedIndex]
				const next = [...prev]
				next.splice(deletedIndex, 1)
				return next
			})

			if (!deletedItem || deletedIndex === -1) return

			const toastId = toast('', {
				description: 'Action completed',
				icon: null,
				action: {
					label: 'Undo',
					onClick: () => {
						toast.dismiss(toastId)
						const restoredItem = deletedItem
						if (!restoredItem) return
						setItems((prev) => {
							if (prev.some((item) => item.id === restoredItem.id)) {
								return prev
							}

							const next = [...prev]
							next.splice(Math.min(deletedIndex, next.length), 0, restoredItem)
							return next
						})
					},
				},
			})
		},
		[setItems]
	)

	const openEditModal = useCallback((item: ListItem) => {
		setEditingItemId(item.id)
		setNewItemText(item.text)
		setNewItemDate(new Date(item.created_at))
		setShowDatePicker(false)
		setIsCreateModalVisible(true)
	}, [])

	const closeCreateModal = useCallback(() => {
		setIsCreateModalVisible(false)
		setEditingItemId(null)
		setNewItemText('')
		setNewItemDate(new Date())
		setShowDatePicker(false)
	}, [])

	const onChangeDate = useCallback((event: DateTimePickerEvent, date?: Date) => {
		if (event.type !== 'set') {
			setShowDatePicker(false)
			return
		}

		if (date) {
			setNewItemDate(date)
		}

		setShowDatePicker(false)
	}, [])

	const saveItem = useCallback(() => {
		const text = newItemText.trim()
		if (!text) return

		setItems((prev) => {
			if (editingItemId) {
				return prev.map((item) =>
					item.id === editingItemId
						? {
								...item,
								text,
								created_at: newItemDate,
							}
						: item
				)
			}

			return [
				{
					id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
					text,
					created_at: newItemDate,
				},
				...prev,
			]
		})

		closeCreateModal()
	}, [closeCreateModal, editingItemId, newItemDate, newItemText])

	const dailyData = useMemo<DaySection[]>(() => {
		const grouped = items.reduce<Record<string, DaySection>>((acc, item) => {
			const date = new Date(item.created_at)
			const year = date.getFullYear()
			const month = `${date.getMonth() + 1}`.padStart(2, '0')
			const day = `${date.getDate()}`.padStart(2, '0')
			const dayKey = `${year}-${month}-${day}`

			if (!acc[dayKey]) {
				const monthLabel = new Intl.DateTimeFormat('en-US', {
					month: 'long',
				}).format(date)
				const dayLabel = `${monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1)} ${date.getDate()}`

				acc[dayKey] = {
					id: dayKey,
					dayLabel,
					count: 0,
					data: [],
				}
			}

			acc[dayKey].count += 1
			acc[dayKey].data.push(item)
			return acc
		}, {})

		return Object.values(grouped)
			.sort((a, b) => b.id.localeCompare(a.id))
			.map((section) => ({
				...section,
				data: [...section.data].sort(
					(a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
				),
			}))
	}, [items])

	const renderSectionHeader = ({ section }: { section: DaySection }) => (
		<DaySectionHeader section={section} />
	)

	const renderItem = ({ item, index }: { item: ListItem; index: number }) => (
		<SwipeableItemRow
			item={item}
			index={index}
			getSwipeableRef={getSwipeableRef}
			onDuplicate={duplicateItem}
			onDelete={deleteItem}
			onPress={openEditModal}
		/>
	)

	return (
		<ThemedView style={styles.container}>
			<SafeAreaView
				edges={['left', 'right']}
				style={styles.safeArea}
			>
				<SectionList
					sections={dailyData}
					keyExtractor={(item) => item.id}
					renderItem={renderItem}
					renderSectionHeader={renderSectionHeader}
					stickySectionHeadersEnabled={false}
					contentContainerStyle={styles.listContent}
				/>

				<ItemEditorModal
					visible={isCreateModalVisible}
					isEditing={!!editingItemId}
					text={newItemText}
					date={newItemDate}
					showDatePicker={showDatePicker}
					onChangeText={setNewItemText}
					onChangeDate={onChangeDate}
					onToggleDatePicker={setShowDatePicker}
					onResetDateToday={() => setNewItemDate(new Date())}
					onClose={closeCreateModal}
					onSave={saveItem}
				/>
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
		maxWidth: MaxContentWidth,
	},
	listContent: {
		paddingBottom: BottomTabInset + Spacing.six,
	},
})
