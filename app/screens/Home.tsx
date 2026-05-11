import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  ScrollView,
  StatusBar,
  Dimensions,
} from 'react-native';

import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { TabParamList } from '../types/navigation';

type Props = BottomTabScreenProps<TabParamList, 'Explorar'>;

const { width } = Dimensions.get('window');

// ===== DADOS MOCKADOS DOS PETS =====
const PETS_DATA = [
  {
    id: '1',
    nome: 'Bobi',
    especie: 'Cachorro',
    idade: '2 anos',
    porte: 'Médio',
    cidade: 'São Paulo, SP',
    cor: '#FFE8CC',
    emoji: '🐶',
    tags: ['Brincalhão', 'Vacinado'],
  },
  {
    id: '2',
    nome: 'Mel',
    especie: 'Gato',
    idade: '1 ano',
    porte: 'Pequeno',
    cidade: 'Campinas, SP',
    cor: '#E8F4E8',
    emoji: '🐱',
    tags: ['Tranquilo', 'Indoor'],
  },
  {
    id: '3',
    nome: 'Rex',
    especie: 'Cachorro',
    idade: '4 anos',
    porte: 'Grande',
    cidade: 'Santos, SP',
    cor: '#EDE8FF',
    emoji: '🦮',
    tags: ['Protetor', 'Adestrado'],
  },
  {
    id: '4',
    nome: 'Nina',
    especie: 'Coelha',
    idade: '8 meses',
    porte: 'Pequeno',
    cidade: 'São Paulo, SP',
    cor: '#FFE8F0',
    emoji: '🐰',
    tags: ['Delicada', 'Sociável'],
  },
  {
    id: '5',
    nome: 'Thor',
    especie: 'Cachorro',
    idade: '3 anos',
    porte: 'Grande',
    cidade: 'Guarulhos, SP',
    cor: '#FFF3E0',
    emoji: '🐕',
    tags: ['Energético', 'Ativa'],
  },
];

export default function Home({ route, navigation }: Props) {
  // ===== OBTÉM NOME DO USUÁRIO =====
  const usuario = route.params?.usuario || 'Visitante';

  // ===== ANIMAÇÕES =====
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  // ===== ANIMAÇÕES DE ENTRADA =====
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),

      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // ===== FUNÇÃO PARA NAVEGAR PARA DETALHES =====
  const handlePetPress = (pet: typeof PETS_DATA[0]) => {
    navigation.navigate('PetDetalhes', { 
      petId: pet.id, 
      nomePet: pet.nome 
    });
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />

      {/* ===== HEADER ===== */}
      <Animated.View
        style={[
          styles.header,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <Text style={styles.greeting}>Olá, {usuario}! 👋</Text>
        <Text style={styles.subtitle}>
          Encontre seu novo melhor amigo
        </Text>
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ===== GRID DE PETS ===== */}
        <Animated.View
          style={[styles.petsGrid, { opacity: fadeAnim }]}
        >
          {PETS_DATA.map((pet) => (
            <TouchableOpacity
              key={pet.id}
              style={[
                styles.petCard,
                { backgroundColor: pet.cor },
              ]}
              onPress={() => handlePetPress(pet)}
              activeOpacity={0.9}
            >
              {/* Emoji */}
              <View style={styles.petEmojiContainer}>
                <Text style={styles.petEmoji}>{pet.emoji}</Text>
              </View>

              {/* Info */}
              <View style={styles.petInfo}>
                <Text style={styles.petNome}>{pet.nome}</Text>

                <Text style={styles.petDetalhes}>
                  {pet.especie} · {pet.porte} · {pet.idade}
                </Text>

                <Text style={styles.petCidade}>
                  📍 {pet.cidade}
                </Text>
              </View>

              {/* Tags */}
              <View style={styles.petTags}>
                {pet.tags.slice(0, 2).map((tag, i) => (
                  <View key={i} style={styles.tag}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))}
              </View>
            </TouchableOpacity>
          ))}
        </Animated.View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

// ===== ESTILOS =====
const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FDF6EE',
  },

  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 16,
  },

  greeting: {
    fontSize: 28,
    fontWeight: '800',
    color: '#3D2314',
    letterSpacing: -0.6,
  },

  subtitle: {
    fontSize: 16,
    color: '#9A7A6A',
    marginTop: 4,
    fontStyle: 'italic',
  },

  scrollContent: {
    paddingHorizontal: 20,
  },

  petsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    paddingTop: 8,
  },

  petCard: {
    width: (width - 56) / 2,
    borderRadius: 20,
    padding: 16,

    shadowColor: '#3D2314',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,

    elevation: 4,
  },

  petEmojiContainer: {
    alignItems: 'center',
    marginBottom: 12,
  },

  petEmoji: {
    fontSize: 40,
  },

  petInfo: {
    alignItems: 'center',
    marginBottom: 12,
  },

  petNome: {
    fontSize: 18,
    fontWeight: '800',
    color: '#3D2314',
    marginBottom: 4,
    textAlign: 'center',
  },

  petDetalhes: {
    fontSize: 12,
    color: '#7A5A4A',
    textAlign: 'center',
    marginBottom: 4,
  },

  petCidade: {
    fontSize: 11,
    color: '#9A7A6A',
    fontWeight: '600',
  },

  petTags: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },

  tag: {
    backgroundColor: 'rgba(61,35,20,0.15)',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },

  tagText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#3D2314',
  },
});