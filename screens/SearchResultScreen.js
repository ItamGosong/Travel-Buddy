import { useNavigation, useRoute } from "@react-navigation/native";
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function SearchResultScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { results, query } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Hasil: "{query}"</Text>
        <Text style={styles.headerSub}>{results.length} destinasi ditemukan</Text>
      </View>

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.85}
            onPress={() => navigation.navigate("Detail", { destination: item })}
          >
            <Text style={styles.cardEmoji}>{item.image}</Text>
            <View style={styles.cardInfo}>
              <Text style={styles.cardName}>{item.name}</Text>
              <Text style={styles.cardLocation}>📍 {item.location}</Text>
              <Text style={styles.cardPrice}>
                Rp {item.price.toLocaleString("id-ID")}
              </Text>
            </View>
            <Text style={styles.cardRating}>⭐ {item.rating}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyEmoji}>😔</Text>
            <Text style={styles.emptyTitle}>Tidak ada hasil</Text>
            <Text style={styles.emptyHint}>Coba kata kunci yang berbeda</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5F5" },
  header: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },
  backBtn: { marginBottom: 8 },
  backBtnText: { fontSize: 13, fontWeight: "700", color: "#00b894" },
  headerTitle: { fontSize: 20, fontWeight: "900", color: "#111111" },
  headerSub: { fontSize: 12, color: "#AAAAAA", marginTop: 2 },
  listContent: { padding: 16, paddingBottom: 32 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  cardEmoji: { fontSize: 36, marginRight: 14 },
  cardInfo: { flex: 1 },
  cardName: { fontSize: 15, fontWeight: "700", color: "#111111", marginBottom: 3 },
  cardLocation: { fontSize: 12, color: "#888888", marginBottom: 3 },
  cardPrice: { fontSize: 13, fontWeight: "700", color: "#00b894" },
  cardRating: { fontSize: 13, fontWeight: "700", color: "#F59E0B" },
  emptyWrap: { alignItems: "center", paddingTop: 60 },
  emptyEmoji: { fontSize: 48, marginBottom: 12 },
  emptyTitle: { fontSize: 16, fontWeight: "800", color: "#111111", marginBottom: 4 },
  emptyHint: { fontSize: 13, color: "#AAAAAA" },
});