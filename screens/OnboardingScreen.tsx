// src/screens/OnboardingScreen.tsx
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StatusBar,
  StyleSheet,
  FlatList,
  Image,
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  TouchableOpacity,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const slides = [
  {
    id: '1',
    title: 'Track Your Skills',
    description:
      'Log your daily calisthenics work so you never guess your progress again.',
    image: require('../assets/image1.jpg'),
  },
  {
    id: '2',
    title: 'Measure Every Set',
    description:
      'Reps, hold time, form, and difficulty – all captured in a few taps.',
    image: require('../assets/image2.jpg'),
  },
  {
    id: '3',
    title: 'See Your Progress',
    description:
      'We turn your training data into clean analytics and PR tracking.',
    image: require('../assets/image3.jpg'),
  },
];

type Props = {
  onDone: () => void;
};

const OnboardingScreen: React.FC<Props> = ({ onDone }) => {
  const [index, setIndex] = useState<number>(0);

  const onScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = e.nativeEvent.contentOffset.x;
    const newIndex = Math.round(offsetX / width);
    setIndex(newIndex);
  };

  const isLast = index === slides.length - 1;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <FlatList
        data={slides}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScrollEnd}
        renderItem={({ item }) => (
          <View style={{ width, flex: 1, backgroundColor: '#000' }}>
            <Image
              source={item.image}
              style={styles.onboardImage}
              resizeMode="contain"
            />
            <View style={styles.onboardContent}>
              <Text style={styles.onboardTitle}>{item.title}</Text>
              <Text style={styles.onboardText}>{item.description}</Text>
            </View>
          </View>
        )}
      />

      <View style={styles.onboardFooter}>
        <View style={styles.dotsRow}>
          {slides.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                i === index && styles.dotActive,
              ]}
            />
          ))}
        </View>

        {isLast && (
          <TouchableOpacity style={styles.getStartedButton} onPress={onDone}>
            <Text style={styles.getStartedText}>Get Started</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#050509',
  },
  onboardImage: {
    width,
    height: height * 0.65,
    backgroundColor: '#000',
  },
  onboardContent: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  onboardTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 12,
  },
  onboardText: {
    color: '#ccc',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  onboardFooter: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  dotsRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#444',
    marginHorizontal: 4,
  },
  dotActive: {
    width: 18,
    borderRadius: 5,
    backgroundColor: '#E2493D',
  },
  getStartedButton: {
    paddingHorizontal: 40,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: '#E2493D',
  },
  getStartedText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
});
