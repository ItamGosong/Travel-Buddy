import { useNavigation } from "@react-navigation/native";
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export const DESTINATIONS = [
  {
    id: "1",
    name: "Maladewa",
    location: "Samudra Hindia",
    price: 45000000,
    image: "🏝️",
    description: "Surga tropis dengan villa di atas air (overwater bungalow) yang ikonik. Air laut sebening kristal, terumbu karang spektakuler, dan sunset paling indah di dunia.",
    rating: 5.0,
    category: "Pantai",
  },
  {
    id: "2",
    name: "Santorini",
    location: "Yunani",
    price: 38000000,
    image: "🏛️",
    description: "Pulau vulkanik dengan bangunan putih biru yang memukau. Pemandangan Caldera yang dramatis, wine terbaik Mediterania, dan sunset di Oia yang legendaris.",
    rating: 4.9,
    category: "Budaya",
  },
  {
    id: "3",
    name: "Bora Bora",
    location: "Polinesia Prancis",
    price: 65000000,
    image: "🌺",
    description: "Pulau impian dengan laguna biru tosca yang mengelilingi gunung vulkanik. Overwater bungalow premium, snorkeling dengan hiu pari, dan kemewahan tanpa batas.",
    rating: 5.0,
    category: "Pantai",
  },
  {
    id: "4",
    name: "Dubai",
    location: "Uni Emirat Arab",
    price: 28000000,
    image: "🏙️",
    description: "Kota futuristik di tengah gurun dengan hotel tertinggi, mal terbesar, dan ski indoor di iklim tropis. Kemewahan modern yang tiada duanya.",
    rating: 4.8,
    category: "Kota",
  },
  {
    id: "5",
    name: "Machu Picchu",
    location: "Peru",
    price: 32000000,
    image: "🗿",
    description: "Kota kuno Inca yang tersembunyi di pegunungan Andes. Salah satu keajaiban dunia yang menawarkan perpaduan sejarah, misteri, dan pemandangan alam yang luar biasa.",
    rating: 4.9,
    category: "Sejarah",
  },
  {
    id: "6",
    name: "Matera",
    location: "Italia Selatan",
    price: 35000000,
    image: "🏰",
    description: "Kota gua tertua di dunia yang diukir dari batu kapur. UNESCO World Heritage Site dengan hotel cave mewah, kuliner Italia autentik, dan suasana abad pertengahan.",
    rating: 4.8,
    category: "Sejarah",
  },
  {
    id: "7",
    name: "Kepulauan Galapagos",
    location: "Ekuador",
    price: 55000000,
    image: "🐢",
    description: "Laboratorium alam Darwin yang menginspirasi teori evolusi. Bertemu kura-kura raksasa, iguana laut, dan singa laut yang tidak takut manusia di habitat aslinya.",
    rating: 4.9,
    category: "Alam",
  },
  {
    id: "8",
    name: "Kyoto",
    location: "Jepang",
    price: 30000000,
    image: "⛩️",
    description: "Ibu kota budaya Jepang dengan 1600 kuil Buddha dan 400 kuil Shinto. Musim gugur dengan daun momiji merah dan musim semi dengan sakura pink adalah pengalaman seumur hidup.",
    rating: 4.9,
    category: "Budaya",
  },
];

export default function HomeScreen() {
  const navigation = useNavigation();

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => navigation.navigate("Detail", { destination: item })}
    >
      <View style={styles.cardImage}>
        <Text style={styles.cardEmoji}>{item.image}</Text>
      </View>
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardName}>{item.name}</Text>
          <Text style={styles.cardRating}>⭐ {item.rating}</Text>
        </View>
        <Text style={styles.cardLocation}>📍 {item.location}</Text>
        <View style={styles.cardFooter}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{item.category}</Text>
          </View>
          <Text style={styles.cardPrice}>
            Rp {item.price.toLocaleString("id-ID")}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={DESTINATIONS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Travel Buddy ✈️</Text>
            <Text style={styles.headerSub}>
              {DESTINATIONS.length} destinasi premium menanti
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5F5" },
  listContent: { paddingBottom: 32 },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
    marginBottom: 12,
  },
  headerTitle: { fontSize: 26, fontWeight: "900", color: "#111111" },
  headerSub: { fontSize: 13, color: "#AAAAAA", marginTop: 2 },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    marginHorizontal: 16,
    marginBottom: 14,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  cardImage: {
    backgroundColor: "#E8F5E9",
    height: 130,
    justifyContent: "center",
    alignItems: "center",
  },
  cardEmoji: { fontSize: 64 },
  cardContent: { padding: 16 },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  cardName: { fontSize: 17, fontWeight: "800", color: "#111111" },
  cardRating: { fontSize: 13, fontWeight: "700", color: "#F59E0B" },
  cardLocation: { fontSize: 13, color: "#888888", marginBottom: 10 },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  categoryBadge: {
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
  },
  categoryText: { fontSize: 11, fontWeight: "700", color: "#00b894" },
  cardPrice: { fontSize: 14, fontWeight: "800", color: "#00b894" },
});