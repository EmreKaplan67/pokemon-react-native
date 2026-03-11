import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { PokemonDetails, colorsByType } from "../lib/pokemon";

export default function Details() {
  const params = useLocalSearchParams();
  const [pokemon, setPokemon] = useState<PokemonDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchPokemonByName(params.name as string);
  }, []);

  async function fetchPokemonByName(name: string) {
    try {
      setIsLoading(true);
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
      const data = await response.json();
      if (__DEV__) {
        await new Promise((resolve) => setTimeout(resolve, 900));
      }
      setPokemon(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  const mainType = pokemon?.types?.[0]?.type?.name;
  const accentColor = mainType ? colorsByType[mainType] : "#6B7280";

  return (
    <>
      <Stack.Screen
        options={{
          title: params.name as string,
        }}
      />
      <ScrollView contentContainerStyle={styles.container}>
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={accentColor} />
            <Text style={styles.loadingText}>Loading Pokémon...</Text>
          </View>
        ) : !pokemon ? (
          <Text style={styles.errorText}>
            Pokémon details could not be loaded.
          </Text>
        ) : (
          <View style={[styles.card, { borderColor: accentColor }]}>
            <Text style={styles.name}>{pokemon.name}</Text>

            <Image
              source={{ uri: pokemon.sprites.front_default }}
              style={styles.image}
            />

            <View style={styles.chipsContainer}>
              {pokemon.types.map((pokemonType) => {
                const typeName = pokemonType.type.name;
                return (
                  <View
                    key={typeName}
                    style={[
                      styles.typeChip,
                      {
                        backgroundColor:
                          (colorsByType[typeName] || "#6B7280") + "30",
                      },
                    ]}
                  >
                    <Text style={styles.typeChipText}>{typeName}</Text>
                  </View>
                );
              })}
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statCard}>
                <Text style={styles.statLabel}>Height</Text>
                <Text style={styles.statValue}>{pokemon.height}</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statLabel}>Weight</Text>
                <Text style={styles.statValue}>{pokemon.weight}</Text>
              </View>
            </View>

            <View style={styles.abilitiesContainer}>
              <Text style={styles.sectionTitle}>Abilities</Text>
              {pokemon.abilities.map((item) => (
                <Text key={item.ability.name} style={styles.abilityText}>
                  • {item.ability.name}
                </Text>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  loadingContainer: {
    marginTop: 40,
    alignItems: "center",
    gap: 12,
  },
  loadingText: {
    fontSize: 16,
    color: "#6B7280",
  },
  errorText: {
    marginTop: 40,
    textAlign: "center",
    color: "#DC2626",
    fontWeight: "600",
  },
  card: {
    borderWidth: 2,
    borderRadius: 24,
    padding: 18,
    backgroundColor: "#FFFFFF",
    gap: 16,
  },
  name: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    textTransform: "capitalize",
  },
  image: {
    width: 180,
    height: 180,
    alignSelf: "center",
  },
  chipsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 8,
  },
  typeChip: {
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  typeChipText: {
    fontWeight: "700",
    textTransform: "capitalize",
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
  },
  statCard: {
    flex: 1,
    borderRadius: 14,
    backgroundColor: "#F3F4F6",
    padding: 12,
    alignItems: "center",
  },
  statLabel: {
    color: "#6B7280",
    fontWeight: "600",
  },
  statValue: {
    marginTop: 6,
    fontSize: 22,
    fontWeight: "700",
  },
  abilitiesContainer: {
    gap: 6,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  abilityText: {
    color: "#374151",
    textTransform: "capitalize",
  },
});
