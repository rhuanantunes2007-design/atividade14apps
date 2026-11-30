import { useState } from 'react';
import { View, Text, Button, StyleSheet, ScrollView } from 'react-native';
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';

export default function Push() {
  const [mensagem, setMensagem] = useState('Ainda não foi gerado um token.');

  async function gerarToken() {
    try {
      if (!Device.isDevice) {
        setMensagem('Push remoto deve ser testado em um aparelho físico.');
        return;
      }

      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        setMensagem('Permissão para notificações não concedida.');
        return;
      }

      const projectId =
        Constants.easConfig?.projectId ??
        Constants.expoConfig?.extra?.eas?.projectId;

      if (!projectId || projectId === 'SUBSTITUA_PELO_PROJECT_ID_DO_EAS') {
        setMensagem('Configure o projectId: execute eas init e atualize app.json.');
        return;
      }

      const { data: token } = await Notifications.getExpoPushTokenAsync({ projectId });
      setMensagem(token);
    } catch (error) {
      setMensagem(`Não foi possível gerar o token: ${error.message}`);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Notificação push</Text>
      <Text>O token identifica a instalação do aplicativo. Em seguida, o app deve enviá-lo ao seu back-end.</Text>
      <Button title="Gerar Expo Push Token" onPress={gerarToken} />
      <Text selectable style={styles.token}>{mensagem}</Text>
      <Text style={styles.note}>O envio remoto é feito pelo servidor. Há um exemplo de back-end na pasta backend/.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 24, justifyContent: 'center', gap: 18 },
  title: { fontSize: 25, fontWeight: '800' },
  token: { padding: 14, backgroundColor: '#eef3f6', borderRadius: 10, color: '#142333' },
  note: { color: '#596978', lineHeight: 21 }
});
