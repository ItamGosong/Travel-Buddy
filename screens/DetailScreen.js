import { useNavigation, useRoute } from "@react-navigation/native";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useFavorites } from "../App";

export default function DetailScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { destination } = route.params;
  const { addFavorite, isFavorite } = useFavorites();
  const fav = isFavorite(destination.id);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <Text style={styles.heroEmoji}>{destination.image}</Text>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backBtnText}>← Back</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.favBtn, fav && styles.favBtnActive]}
            onPress={() => addFavorite(destination)}
          >
            <Text style={styles.favBtnText}>{fav ? "❤️" : "🤍"}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{destination.category}</Text>
            </View>
            <Text style={styles.rating}>⭐ {destination.rating}</Text>
          </View>

          <Text style={styles.name}>{destination.name}</Text>
          <Text style={styles.location}>📍 {destination.location}</Text>

          <View style={styles.divider} />

          <Text style={styles.sectionLabel}>Tentang Destinasi</Text>
          <Text style={styles.description}>{destination.description}</Text>

          <View style={styles.divider} />

          <View style={styles.priceRow}>
            <View>
              <Text style={styles.priceLabel}>Estimasi Budget</Text>
              <Text style={styles.price}>
                Rp {destination.price.toLocaleString("id-ID")}
              </Text>
            </View>
            <TouchableOpacity
              style={[styles.bookBtn, fav && styles.bookBtnFav]}
              onPress={() => addFavorite(destination)}
            >
              <Text style={styles.bookBtnText}>
                {fav ? "✓ Tersimpan" : "+ Simpan"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5F5" },
  hero: {
    backgroundColor: "#E8F5E9",
    height: 240,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  heroEmoji: { fontSize: 100 },
  backBtn: {
    position: "absolute",
    top: 16,
    left: 16,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 99,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  backBtnText: { fontSize: 13, fontWeight: "700", color: "#111111" },
  favBtn: {
    position: "absolute",
    top: 16,
    right: 16,
    backgroundColor: "#FFFFFF",
    width: 40,
    height: 40,
    borderRadius: 99,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  favBtnActive: { backgroundColor: "#FFE4E4" },
  favBtnText: { fontSize: 18 },
  infoCard: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -20,
    padding: 24,
    paddingBottom: 40,
  },
  infoHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  categoryBadge: {
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 99,
  },
  categoryText: { fontSize: 12, fontWeight: "700", color: "#00b894" },
  rating: { fontSize: 14, fontWeight: "700", color: "#F59E0B" },
  name: { fontSize: 26, fontWeight: "900", color: "#111111", marginBottom: 6 },
  location: { fontSize: 14, color: "#888888", marginBottom: 16 },
  divider: { height: 1, backgroundColor: "#EEEEEE", marginVertical: 16 },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#AAAAAA",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 8,
  },
  description: { fontSize: 14, color: "#444444", lineHeight: 22 },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  priceLabel: { fontSize: 12, color: "#AAAAAA", marginBottom: 4 },
  price: { fontSize: 22, fontWeight: "900", color: "#00b894" },
  bookBtn: {
    backgroundColor: "#00b894",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 14,
  },
  bookBtnFav: { backgroundColor: "#EF4444" },
  bookBtnText: { color: "#FFFFFF", fontWeight: "800", fontSize: 14 },
});