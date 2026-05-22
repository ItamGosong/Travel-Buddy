import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createContext, useContext, useState } from "react";
import DetailScreen from "./screens/DetailScreen";
import FavoritesScreen from "./screens/FavoritesScreen";
import HomeScreen from "./screens/HomeScreen";
import SearchScreen from "./screens/SearchScreen";

// Global Favorites Context
export const FavoritesContext = createContext();

export function useFavorites() {
  return useContext(FavoritesContext);
}

const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();
const SearchStack = createNativeStackNavigator();

function HomeStackNavigator() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="Home" component={HomeScreen} />
      <HomeStack.Screen name="Detail" component={DetailScreen} />
    </HomeStack.Navigator>
  );
}

function SearchStackNavigator() {
  return (
    <SearchStack.Navigator screenOptions={{ headerShown: false }}>
      <SearchStack.Screen name="Search" component={SearchScreen} />
      <SearchStack.Screen name="Detail" component={DetailScreen} />
    </SearchStack.Navigator>
  );
}

export default function App() {
  const [favorites, setFavorites] = useState([]);

  const addFavorite = (item) => {
    setFavorites((prev) => {
      const exists = prev.find((f) => f.id === item.id);
      if (exists) return prev.filter((f) => f.id !== item.id);
      return [...prev, item];
    });
  };

  const isFavorite = (id) => favorites.some((f) => f.id === id);

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, isFavorite }}>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarActiveTintColor: "#00b894",
            tabBarInactiveTintColor: "#AAAAAA",
            tabBarStyle: {
              backgroundColor: "#FFFFFF",
              borderTopColor: "#EEEEEE",
              paddingBottom: 6,
              paddingTop: 6,
              height: 60,
            },
            tabBarLabelStyle: { fontSize: 11, fontWeight: "700" },
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;
              if (route.name === "HomeTab") {
                iconName = focused ? "home" : "home-outline";
              } else if (route.name === "SearchTab") {
                iconName = focused ? "search" : "search-outline";
              } else if (route.name === "FavoritesTab") {
                iconName = focused ? "heart" : "heart-outline";
              }
              return <Ionicons name={iconName} size={size} color={color} />;
            },
          })}
        >
          <Tab.Screen
            name="HomeTab"
            component={HomeStackNavigator}
            options={{ tabBarLabel: "Home" }}
          />
          <Tab.Screen
            name="SearchTab"
            component={SearchStackNavigator}
            options={{ tabBarLabel: "Search" }}
          />
          <Tab.Screen
            name="FavoritesTab"
            component={FavoritesScreen}
            options={({ navigation }) => ({
              tabBarLabel: "Favorites",
              tabBarBadge: undefined,
            })}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </FavoritesContext.Provider>
  );
}