import { useState } from 'react';
import { Button, Text, View, StyleSheet, ActivityIndicator } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function LeitorQR() {
  const [permission, requestPermission] = useCameraPermissions();
  const [lido, setLido] = useState(null);

  if (!permission) return <ActivityIndicator style={{ flex: 1 }} />;
  if (!permission.granted) {
    return <View style={styles.center}><Text>Precisamos da câmera para ler QR Codes.</Text><Button title="Permitir câmera" onPress={requestPermission} /></View>;
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        onBarcodeScanned={lido ? undefined : ({ data }) => setLido(data)}
      />
      {lido ? (
        <View style={styles.result}>
          <Text style={styles.label}>Conteúdo lido:</Text>
          <Text selectable>{lido}</Text>
          <Button title="Ler outro" onPress={() => setLido(null)} />
        </View>
      ) : (
        <Text style={styles.hint}>Aponte a câmera para um QR Code.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, gap: 12 },
  camera: { flex: 1, minHeight: 280, borderRadius: 12, overflow: 'hidden' },
  result: { padding: 14, backgroundColor: '#eef3f6', borderRadius: 10, gap: 8 },
  label: { fontWeight: '800' },
  hint: { textAlign: 'center', padding: 8, color: '#536273' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 14, padding: 24 }
});
