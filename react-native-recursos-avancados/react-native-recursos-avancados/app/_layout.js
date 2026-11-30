import { Stack } from 'expo-router';
import * as Notifications from 'expo-notifications';
import { useNotificacoes } from '../src/hooks/useNotificacoes';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function RootLayout() {
  useNotificacoes();

  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Recursos avançados' }} />
      <Stack.Screen name="permissoes" options={{ title: 'Permissões' }} />
      <Stack.Screen name="notificacao-local" options={{ title: 'Notificação local' }} />
      <Stack.Screen name="push" options={{ title: 'Notificação push' }} />
      <Stack.Screen name="camera" options={{ title: 'Câmera' }} />
      <Stack.Screen name="qr-code" options={{ title: 'Leitor de QR Code' }} />
      <Stack.Screen name="mapa" options={{ title: 'Mapa e localização' }} />
      <Stack.Screen name="pedido" options={{ title: 'Pedido recebido' }} />
    </Stack>
  );
}
