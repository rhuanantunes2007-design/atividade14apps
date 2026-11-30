import { View, Text, StyleSheet } from 'react-native';

export default function Pedido() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pedido enviado!</Text>
      <Text>Esta tela demonstra a navegação quando o usuário toca em uma notificação com data.url = /pedido.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 12 },
  title: { fontSize: 26, fontWeight: '800' }
});
