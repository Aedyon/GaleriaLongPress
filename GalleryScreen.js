import React, { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { useEffect } from 'react';
import * as Haptics from 'expo-haptics';
import { View, Image, FlatList, Pressable, Modal, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';



export default function GalleryScreen({ navigation }) {
    useEffect(() => {
  Alert.alert('Dica 💡', 'Toque longo em uma imagem para excluir.');
}, []);

  const [images, setImages] = useState([
    { id: '1', uri: 'https://picsum.photos/300/300?1' },
    { id: '2', uri: 'https://picsum.photos/300/300?2' },
  ]);
  const [selected, setSelected] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleDelete = () => {
    setImages(prev => prev.filter(img => img.id !== selected));
    setShowModal(false);
  };

  // 🆕 Selecionar imagem da galeria
  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      alert('Permissão necessária para acessar a galeria!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      const newImage = {
        id: Date.now().toString(),
        uri: result.assets[0].uri,
      };
      setImages(prev => [...prev, newImage]);
    }
  };

  return (
    <View style={styles.container}>
      {/* Botão para adicionar imagem */}
<TouchableOpacity style={styles.addBtn} onPress={pickImage}>
  <Ionicons name="add-circle-outline" size={24} color="#fff" style={{ marginRight: 8 }} />
  <Text style={styles.addBtnText}>Adicionar Imagem</Text>
</TouchableOpacity>


      {/* Grade de imagens */}
      <FlatList
        data={images}
        numColumns={2}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
         <Pressable
  onPress={() => navigation.navigate('Imagem', { uri: item.uri })}
  onLongPress={() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSelected(item.id);
    setShowModal(true);
  }}
  style={({ pressed }) => [
    styles.imageWrapper,
    pressed && { opacity: 0.6 }, // escurece levemente ao pressionar
  ]}
>
  <Image source={{ uri: item.uri }} style={styles.image} resizeMode="cover" />
</Pressable>

        )}
      />

      {/* Modal de exclusão */}
      <Modal visible={showModal} transparent animationType="fade">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text>Excluir esta imagem?</Text>
            <View style={styles.buttons}>
              <TouchableOpacity onPress={handleDelete} style={styles.btnDelete}>
                <Text style={styles.textBtn}>Excluir</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setShowModal(false)} style={styles.btnCancel}>
                <Text style={styles.textBtn}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff' },

addBtn: {
  flexDirection: 'row',                 // para ícone + texto lado a lado
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#4a90e2',
  paddingVertical: 14,
  borderRadius: 10,
  marginBottom: 15,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.2,
  shadowRadius: 4,
},
addBtnText: {
  color: '#fff',
  fontWeight: 'bold',
  fontSize: 16,
},

  image: {
    width: '48%',
    aspectRatio: 1,
    margin: '1%',
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
  },

  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0008',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 12,
    width: '75%',
    alignItems: 'center',
    elevation: 5,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
    width: '100%',
  },
  btnDelete: {
    backgroundColor: '#e63946',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  btnCancel: {
    backgroundColor: '#457b9d',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  textBtn: { color: '#fff', fontWeight: 'bold' },
});
