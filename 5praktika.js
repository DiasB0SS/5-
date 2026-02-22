import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  SafeAreaView,
  Modal,
  Linking,
} from 'react-native';

export default function App() {
  const [selectedPlace, setSelectedPlace] = useState(null);

  // МОИ ИНТЕРЕСНЫЕ МЕСТА В ПАВЛОДАРЕ
  const locations = [
    {
      id: 1,
      title: 'Мешіт Mashhur Zhusup',
      description:
        'Бұл менің қаламдағы ең әдемі мешіттердің бірі. Туристер жиі келеді.',
      image:
        'https://upload.wikimedia.org/wikipedia/commons/5/5c/Mashkhur_Zhusup_Mosque_Pavlodar.jpg',
      top: '42%',
      left: '48%',
      lat: 52.283,
      lng: 76.967,
    },
    {
      id: 2,
      title: 'Ertis жағалауы',
      description:
        'Мен достарыммен серуендейтін сүйікті орын. Өте әдемі көрініс.',
      image:
        'https://upload.wikimedia.org/wikipedia/commons/7/7a/Pavlodar_Embankment.jpg',
      top: '60%',
      left: '25%',
      lat: 52.285,
      lng: 76.945,
    },
    {
      id: 3,
      title: 'Batyr Mall',
      description:
        'Павлодардағы үлкен сауда орталығы. Мұнда кинотеатр және дүкендер бар.',
      image:
        'https://upload.wikimedia.org/wikipedia/commons/0/0c/Batyr_Mall_Pavlodar.jpg',
      top: '30%',
      left: '70%',
      lat: 52.290,
      lng: 76.980,
    },
  ];

  // Маршрут ашу
  const openRoute = (place) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`;
    Linking.openURL(url);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mapContainer}>
        <Image
          source={{
            uri: 'https://cdn.travelask.ru/uploads/embedded_map_attachments/files/000/001/325/original/%D0%9F%D0%B0%D0%B2%D0%BB%D0%BE%D0%B4%D0%B0%D1%80.jpg',
          }}
          style={styles.mapBackground}
        />

        {locations.map((place) => (
          <TouchableOpacity
            key={place.id}
            style={[styles.marker, { top: place.top, left: place.left }]}
            onPress={() => setSelectedPlace(place)}>
            <View style={styles.markerPoint} />
            <Text style={styles.markerText}>{place.title}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Modal visible={selectedPlace !== null} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedPlace && (
              <>
                <Image
                  source={{ uri: selectedPlace.image }}
                  style={styles.placeImage}
                />
                <Text style={styles.modalTitle}>{selectedPlace.title}</Text>
                <Text style={styles.modalDesc}>
                  {selectedPlace.description}
                </Text>

                <TouchableOpacity
                  style={styles.routeBtn}
                  onPress={() => openRoute(selectedPlace)}>
                  <Text style={styles.btnText}>Маршрут ашу</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.closeBtn}
                  onPress={() => setSelectedPlace(null)}>
                  <Text>Жабу</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>

      <View style={styles.footer}>
        <Text style={styles.footerInfo}>
          Менің Павлодар картам (React Native жобасы)
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4ff' },
  mapContainer: { flex: 1 },
  mapBackground: { width: '100%', height: '100%' },

  marker: { position: 'absolute', alignItems: 'center' },
  markerPoint: {
    width: 18,
    height: 18,
    backgroundColor: '#ff3b30',
    borderRadius: 10,
  },
  markerText: {
    fontSize: 12,
    backgroundColor: '#fff',
    padding: 3,
    borderRadius: 5,
    marginTop: 3,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  placeImage: {
    width: '100%',
    height: 180,
    borderRadius: 10,
  },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginTop: 10 },
  modalDesc: { marginTop: 10, color: '#555' },

  routeBtn: {
    backgroundColor: '#2ecc71',
    padding: 12,
    borderRadius: 10,
    marginTop: 15,
    alignItems: 'center',
  },
  btnText: { color: '#fff', fontWeight: 'bold' },

  closeBtn: {
    backgroundColor: '#ddd',
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
    alignItems: 'center',
  },

  footer: {
    padding: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  footerInfo: { fontWeight: '600' },
});
