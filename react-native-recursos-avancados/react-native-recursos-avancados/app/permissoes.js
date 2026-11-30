import { View, Text, StyleSheet } from 'react-native';
import { ComPermissao } from '../src/components/ComPermissao';
import { CameraView } from 'expo-camera';

export default function Permissoes() {
  return (
    <ComPermissao>
      <View style={styles.container}>
        <Text style={styles.text}>Acesso à câmera liberado.</Text>
        <CameraView style={styles.camera} facing="back" />
      </View>
    </ComPermissao>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, gap: 12 },
  text: { fontSize: 18, fontWeight: '600' },
  camera: { flex: 1, borderRadius: 12, overflow: 'hidden' }
});
