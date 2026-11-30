import { useRef, useState } from 'react';
import { Button, Image, View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function Camera() {
  const [permission, requestPermission] = useCameraPermissions();
  const [foto, setFoto] = useState(null);
  const [erro, setErro] = useState('');
  const camera = useRef(null);

  if (!permission) return <ActivityIndicator style={{ flex: 1 }} />;
  if (!permission.granted) {
    return <View style={styles.center}><Text style={styles.text}>Precisamos da câmera para tirar uma foto.</Text><Button title="Permitir câmera" onPress={requestPermission} /></View>;
  }

  async function tirarFoto() {
    try {
      const resultado = await camera.current?.takePictureAsync({ quality: 0.7 });
      if (resultado?.uri) {
        setFoto(resultado.uri);
        setErro('');
      }
    } catch (error) {
      setErro(`Erro ao tirar foto: ${error.message}`);
    }
  }

  return (
    <View style={styles.container}>
      <CameraView ref={camera} style={styles.preview} facing="back" />
      <Button title="Tirar foto" onPress={tirarFoto} />
      {erro ? <Text>{erro}</Text> : null}
      {foto ? <Image source={{ uri: foto }} style={styles.thumbnail} /> : <Text style={styles.text}>A miniatura aparecerá aqui depois da captura.</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, gap: 10 },
  preview: { flex: 1, minHeight: 260, borderRadius: 12, overflow: 'hidden' },
  thumbnail: { height: 160, resizeMode: 'contain' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 14 },
  text: { textAlign: 'center', color: '#536273' }
});
