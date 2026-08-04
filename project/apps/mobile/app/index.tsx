import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native'

const jobs = [
  { id: 'REQ-1001', site: 'Head Office', summary: 'Air conditioner is not cooling', status: 'ASSIGNED' },
  { id: 'REQ-1002', site: 'Warehouse', summary: 'Loading-bay light is faulty', status: 'ACCEPTED' },
]

export default function JobsScreen() {
  return (
    <View style={styles.screen}>
      <Text accessibilityRole="header" style={styles.title}>Assigned jobs</Text>
      <FlatList
        data={jobs}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ gap: 12 }}
        renderItem={({ item }) => (
          <Pressable accessibilityRole="button" style={styles.card}>
            <Text style={styles.reference}>{item.id}</Text>
            <Text>{item.site}</Text>
            <Text>{item.summary}</Text>
            <Text>{item.status}</Text>
          </Pressable>
        )}
      />
    </View>
  )
}
const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, backgroundColor: '#f4f6fb' },
  title: { fontSize: 28, fontWeight: '800', marginBottom: 12 },
  card: { minHeight: 120, padding: 16, borderRadius: 16, backgroundColor: '#fff' },
  reference: { fontWeight: '800' },
})
