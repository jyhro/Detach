import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { Spacing } from '@/constants/theme'
import { useTheme } from '@/hooks/use-theme'
import DateTimePicker, { type DateTimePickerEvent } from '@react-native-community/datetimepicker'
import { Platform, Pressable, StyleSheet, TextInput, View } from 'react-native'

type ItemEditorModalProps = {
	visible: boolean
	isEditing: boolean
	text: string
	date: Date
	showDatePicker: boolean
	onChangeText: (value: string) => void
	onChangeDate: (event: DateTimePickerEvent, date?: Date) => void
	onToggleDatePicker: (visible: boolean) => void
	onResetDateToday: () => void
	onClose: () => void
	onSave: () => void
}

export function ItemEditorModal({
	visible,
	isEditing,
	text,
	date,
	showDatePicker,
	onChangeText,
	onChangeDate,
	onToggleDatePicker,
	onResetDateToday,
	onClose,
	onSave,
}: ItemEditorModalProps) {
	const theme = useTheme()

	const selectedDateLabel = new Intl.DateTimeFormat('en-US', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
	}).format(date)

	if (!visible) return null

	return (
		<View
			pointerEvents='box-none'
			style={styles.modalLayer}
		>
			<Pressable
				onPress={onClose}
				style={styles.modalOverlay}
			/>
			<ThemedView
				style={[
					styles.modalCard,
					{
						backgroundColor: theme.background,
						borderColor: theme.backgroundSelected,
					},
				]}
			>
				<ThemedText type='smallBold'>
					{isEditing ? 'Edit Item' : 'Add Item'}
				</ThemedText>
				<TextInput
					autoFocus
					value={text}
					onChangeText={onChangeText}
					placeholder='Write something...'
					placeholderTextColor={theme.textSecondary}
					style={[
						styles.input,
						{
							color: theme.text,
							borderColor: theme.backgroundSelected,
							backgroundColor: theme.backgroundElement,
						},
					]}
				/>
				<ThemedView style={styles.dateRow}>
					<Pressable
						onPress={() => onToggleDatePicker(true)}
						style={[
							styles.dateInput,
							{
								borderColor: theme.backgroundSelected,
								backgroundColor: theme.backgroundElement,
							},
						]}
					>
						<ThemedText>{selectedDateLabel}</ThemedText>
					</Pressable>
					<Pressable
						onPress={onResetDateToday}
						style={styles.todayButton}
					>
						<ThemedText type='smallBold'>Today</ThemedText>
					</Pressable>
				</ThemedView>
				{showDatePicker && (
					<DateTimePicker
						value={date}
						mode='date'
						display={Platform.OS === 'ios' ? 'inline' : 'compact'}
						onChange={onChangeDate}
					/>
				)}
				<View style={styles.modalActions}>
					<Pressable
						onPress={onSave}
						style={styles.modalButton}
					>
						<ThemedText type='smallBold'>Save</ThemedText>
					</Pressable>
				</View>
			</ThemedView>
		</View>
	)
}

const styles = StyleSheet.create({
	modalLayer: {
		...StyleSheet.absoluteFillObject,
		justifyContent: 'center',
		zIndex: 20,
	},
	modalOverlay: {
		...StyleSheet.absoluteFillObject,
		backgroundColor: 'rgba(0, 0, 0, 0.4)',
	},
	modalCard: {
		marginHorizontal: Spacing.four,
		borderWidth: 1,
		borderRadius: Spacing.three,
		padding: Spacing.three,
		gap: Spacing.two,
		maxHeight: '78%',
	},
	input: {
		borderWidth: 1,
		borderRadius: Spacing.two,
		paddingHorizontal: Spacing.two,
		paddingVertical: Spacing.two,
	},
	dateRow: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: Spacing.two,
	},
	dateInput: {
		flex: 1,
		borderWidth: 1,
		borderRadius: Spacing.two,
		paddingHorizontal: Spacing.two,
		paddingVertical: Spacing.two,
	},
	todayButton: {
		paddingHorizontal: Spacing.two,
		paddingVertical: Spacing.two,
		backgroundColor: '#1976d2',
		borderRadius: Spacing.two,
	},
	modalActions: {
		flexDirection: 'row',
		justifyContent: 'flex-end',
		gap: Spacing.two,
	},
	modalButton: {
		paddingHorizontal: Spacing.two,
		paddingVertical: Spacing.one,
	},
})
