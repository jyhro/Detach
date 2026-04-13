import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { Spacing } from '@/constants/theme'
import { useTheme } from '@/hooks/use-theme'
import { Trash2 } from 'lucide-react-native'
import { Pressable, StyleSheet, View } from 'react-native'
import ReanimatedSwipeable, {
	type SwipeableMethods,
} from 'react-native-gesture-handler/ReanimatedSwipeable'

import type { ListItem } from './types'

type SwipeableItemRowProps = {
	item: ListItem
	index: number
	getSwipeableRef: (id: string) => React.RefObject<SwipeableMethods | null>
	onDuplicate: (id: string) => void
	onDelete: (id: string) => void
	onPress: (item: ListItem) => void
}

export function SwipeableItemRow({
	item,
	index,
	getSwipeableRef,
	onDuplicate,
	onDelete,
	onPress,
}: SwipeableItemRowProps) {
	const theme = useTheme()

	return (
		<ReanimatedSwipeable
			ref={getSwipeableRef(item.id)}
			onSwipeableOpen={(direction) => {
				if (direction === 'right') onDuplicate(item.id)
				if (direction === 'left') onDelete(item.id)
				getSwipeableRef(item.id).current?.close()
			}}
			renderLeftActions={() => (
				<View style={[styles.actionContainer, styles.duplicateAction]}>
					<ThemedText style={styles.actionText}>+1</ThemedText>
				</View>
			)}
			renderRightActions={() => (
				<View style={[styles.actionContainer, styles.deleteAction]}>
					<Trash2
						size={18}
						color='#fff'
						strokeWidth={2.25}
					/>
				</View>
			)}
		>
			<Pressable onPress={() => onPress(item)}>
				<ThemedView
					style={[
						styles.itemRow,
						{
							backgroundColor:
								index % 2 === 0 ? theme.background : theme.backgroundElement,
							borderBottomColor: theme.backgroundElement,
						},
					]}
				>
					<ThemedText
						numberOfLines={1}
						ellipsizeMode='tail'
					>
						{item.text}
					</ThemedText>
				</ThemedView>
			</Pressable>
		</ReanimatedSwipeable>
	)
}

const styles = StyleSheet.create({
	itemRow: {
		borderBottomWidth: 1,
		paddingVertical: Spacing.three,
		paddingHorizontal: Spacing.one,
	},
	actionContainer: {
		justifyContent: 'center',
		paddingHorizontal: Spacing.four,
		marginVertical: 1,
		borderRadius: Spacing.two,
	},
	duplicateAction: {
		backgroundColor: '#2e7d32',
	},
	deleteAction: {
		backgroundColor: '#c62828',
		alignItems: 'flex-end',
	},
	actionText: {
		color: '#fff',
		fontWeight: '600',
	},
})
