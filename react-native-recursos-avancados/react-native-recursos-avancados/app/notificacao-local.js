import { useState } from 'react';
import { View, Text, Button, StyleSheet, Alert } from 'react-native';
import * as Notifications from 'expo-notifications';


export default function NotificacaoLocal() {
  const [status, setStatus] = useState('Nenhuma notificação agendada.');

  async function agendarLembrete() {
    try {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'Lembretes',
        importance: Notifications.AndroidImportance.HIGH,
      });

      const { status: permissao } = await Notifications.requestPermissionsAsync();
      if (permissao !== 'granted') {
        setStatus('Permissão não concedida. Não foi possível agendar.');
        return;
      }

      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Hora de estudar',
          body: 'Revise o módulo 2.',
          data: { url: '/pedido' },
        },
        trigger: { type: 'timeInterval', seconds: 5 },
      });

      setStatus('Lembrete agendado. Aguarde 5 segundos.');
    } catch (error) {
      setStatus(`Erro ao agendar: ${error.message}`);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notificação local</Text>
      <Text style={styles.text}>Toque no botão para agendar um aviso que aparecerá em 5 segundos.</Text>
      <Button title="Agendar lembrete" onPress={agendarLembrete} />
      <Text style={styles.status}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center', gap: 18 },
  title: { fontSize: 25, fontWeight: '800' },
  text: { fontSize: 16, lineHeight: 23 },
  status: { color: '#087e98', fontWeight: '600' }
});
