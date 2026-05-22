import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { DESTINATIONS } from "./HomeScreen";

export default function SearchScreen() {
  const navigation = useNavigation();
  const [query, setQuery] = useState("");

  const results = DESTINATIONS.filter(
    (d) =>
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.location.toLowerCase().includes(query.toLowerCase()) ||
      d.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Cari Destinasi 🔍</Text>
        <View style={styles.searchWrap}>
          <TextInput
            style={styles.searchInput}
            placeholder="Cari nama, lokasi, atau kategori..."
            placeholderTextColor="#BBBBBB"
            value={query}
            onChangeText={setQuery}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery("")}>
              <Text style={styles.clearBtn}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
        {query.length > 0 && (
          <Text style={styles.resultCount}>
            {results.length} hasil ditemukan
          </Text>
        )}
      </View>

      <FlatList
        data={query.length > 0 ? results : DESTINATIONS}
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
            <View style={styles.cardRight}>
              <Text style={styles.cardRating}>⭐ {item.rating}</Text>
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryText}>{item.category}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={styles.emptyTitle}>Tidak ditemukan</Text>
            <Text style={styles.emptyHint}>Coba kata kunci lain</Text>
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
  headerTitle: { fontSize: 22, fontWeight: "900", color: "#111111", marginBottom: 12 },
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9F9F9",
    borderWidth: 1.5,
    borderColor: "#E5E5E5",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  searchInput: { flex: 1, fontSize: 14, color: "#111111" },
  clearBtn: { fontSize: 14, color: "#AAAAAA", paddingLeft: 8 },
  resultCount: { fontSize: 12, color: "#AAAAAA", marginTop: 8 },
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
  cardRight: { alignItems: "flex-end", gap: 6 },
  cardRating: { fontSize: 13, fontWeight: "700", color: "#F59E0B" },
  categoryBadge: {
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 99,
  },
  categoryText: { fontSize: 10, fontWeight: "700", color: "#00b894" },
  emptyWrap: { alignItems: "center", paddingTop: 60 },
  emptyEmoji: { fontSize: 48, marginBottom: 12 },
  emptyTitle: { fontSize: 16, fontWeight: "800", color: "#111111", marginBottom: 4 },
  emptyHint: { fontSize: 13, color: "#AAAAAA" },
});