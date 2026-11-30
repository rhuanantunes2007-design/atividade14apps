import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { Link } from 'expo-router';

const itens = [
  ['permissoes', '1. Componente de permissões', 'Verifica o acesso e oferece um plano B.'],
  ['notificacao-local', '2. Notificação local', 'Agenda um lembrete para daqui a 5 segundos.'],
  ['push', '3. Notificação push', 'Solicita permissão e gera o token do aparelho.'],
  ['camera', '4. Câmera e fotografia', 'Mostra o preview e permite tirar uma foto.'],
  ['qr-code', '5. Leitor de QR Code', 'Lê um QR Code e permite iniciar outra leitura.'],
  ['mapa', '6. Maps e localização', 'Mostra a posição atual em um mapa.'],
];

export default function Home() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.kicker}>REACT NATIVE · EXPO</Text>
      <Text style={styles.title}>Recursos avançados</Text>
      <Text style={styles.subtitle}>Exemplos do slide organizados em telas independentes.</Text>
      {itens.map(([route, title, description]) => (
        <Link key={route} href={`/${route}`} asChild>
          <Pressable style={styles.card}>
            <Text style={styles.cardTitle}>{title}</Text>
            <Text style={styles.description}>{description}</Text>
          </Pressable>
        </Link>
      ))}
      <Text style={styles.note}>Os exemplos de push remoto também precisam de um back-end. Consulte backend/ e o README.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 22, gap: 14, backgroundColor: '#f3f6f8', flexGrow: 1 },
  kicker: { color: '#087e98', fontWeight: '800', letterSpacing: 2, marginTop: 12 },
  title: { fontSize: 30, fontWeight: '800', color: '#142333' },
  subtitle: { fontSize: 16, color: '#536273', marginBottom: 8 },
  card: { backgroundColor: 'white', borderRadius: 14, padding: 18, borderWidth: 1, borderColor: '#dce4e9' },
  cardTitle: { fontSize: 18, fontWeight: '700', color: '#142333' },
  description: { marginTop: 6, color: '#5b6875' },
  note: { marginTop: 8, color: '#536273', lineHeight: 21 }
});
