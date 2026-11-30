import { useCameraPermissions } from 'expo-camera';
import { Button, Linking, Text, View, StyleSheet } from 'react-native';

export function ComPermissao({ children }) {
  const [permission, requestPermission] = useCameraPermissions();

  if (!permission) return null;
  if (permission.granted) return children;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Precisamos da câmera para executar este exemplo.</Text>
      {permission.canAskAgain ? (
        <Button title="Permitir" onPress={requestPermission} />
      ) : (
        <Button title="Abrir ajustes" onPress={() => Linking.openSettings()} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 16 },
  text: { fontSize: 17, textAlign: 'center' }
});
