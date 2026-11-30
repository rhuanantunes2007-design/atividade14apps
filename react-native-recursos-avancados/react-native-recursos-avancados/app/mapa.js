import { useEffect, useState } from 'react';
import { ActivityIndicator, View, Text, StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';

export default function Mapa() {
  const [posicao, setPosicao] = useState(null);
  const [erro, setErro] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setErro('Permissão de localização negada. Ative o acesso nos Ajustes.');
          return;
        }
        const { coords } = await Location.getCurrentPositionAsync({});
        setPosicao({ latitude: coords.latitude, longitude: coords.longitude });
      } catch (error) {
        setErro(`Não foi possível obter a localização: ${error.message}`);
      }
    })();
  }, []);

  if (erro) return <View style={styles.center}><Text>{erro}</Text></View>;
  if (!posicao) return <ActivityIndicator style={{ flex: 1 }} size="large" />;

  return (
    <MapView
      style={styles.map}
      showsUserLocation
      initialRegion={{ ...posicao, latitudeDelta: 0.01, longitudeDelta: 0.01 }}
    >
      <Marker coordinate={posicao} title="Você está aqui" />
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }
});
