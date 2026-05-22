import { useNavigation } from "@react-navigation/native";
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useFavorites } from "../App";

export default function FavoritesScreen() {
  const { favorites, addFavorite } = useFavorites();
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Favorit ❤️</Text>
        <Text style={styles.headerSub}>
          {favorites.length} destinasi tersimpan
        </Text>
      </View>

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.85}
            onPress={() => navigation.navigate("HomeTab", {
              screen: "Detail",
              params: { destination: item },
            })}
          >
            <Text style={styles.cardEmoji}>{item.image}</Text>
            <View style={styles.cardInfo}>
              <Text style={styles.cardName}>{item.name}</Text>
              <Text style={styles.cardLocation}>📍 {item.location}</Text>
              <Text style={styles.cardPrice}>
                Rp {item.price.toLocaleString("id-ID")}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.removeBtn}
              onPress={() => addFavorite(item)}
            >
              <Text style={styles.removeBtnText}>✕</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyEmoji}>🤍</Text>
            <Text style={styles.emptyTitle}>Belum ada favorit</Text>
            <Text style={styles.emptyHint}>
              Tap tombol simpan di halaman detail untuk menambahkan
            </Text>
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
  headerTitle: { fontSize: 22, fontWeight: "900", color: "#111111" },
  headerSub: { fontSize: 13, color: "#AAAAAA", marginTop: 2 },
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
  removeBtn: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: "#FEE2E2",
    justifyContent: "center",
    alignItems: "center",
  },
  removeBtnText: { color: "#EF4444", fontSize: 12, fontWeight: "800" },
  emptyWrap: { flex: 1, alignItems: "center", paddingTop: 80, paddingHorizontal: 32 },
  emptyEmoji: { fontSize: 56, marginBottom: 16 },
  emptyTitle: { fontSize: 18, fontWeight: "800", color: "#111111", marginBottom: 8 },
  emptyHint: { fontSize: 13, color: "#AAAAAA", textAlign: "center" },
});