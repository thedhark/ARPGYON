import React from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import Animated, { ZoomIn } from 'react-native-reanimated';

interface MapComponentProps {
  region: {
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  };
  markers: Array<{
    id: string | number;
    latitude: number;
    longitude: number;
    title?: string;
    isEmergency?: boolean;
    image?: string;
  }>;
  onMarkerPress?: (marker: any) => void;
  mapStyle?: any;
  customMarkerRenderer?: (marker: any) => React.ReactNode;
}

export default function MapComponent({
  region,
  markers,
  onMarkerPress,
  mapStyle,
  customMarkerRenderer,
}: MapComponentProps) {
  return (
    <MapView
      provider={PROVIDER_GOOGLE}
      style={styles.map}
      initialRegion={region}
      customMapStyle={mapStyle}
    >
      {markers.map((marker) => (
        <Marker
          key={marker.id}
          coordinate={{ latitude: marker.latitude, longitude: marker.longitude }}
          onPress={() => onMarkerPress?.(marker)}
        >
          {customMarkerRenderer ? (
            customMarkerRenderer(marker)
          ) : (
            <View style={styles.defaultMarker} />
          )}
        </Marker>
      ))}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: { flex: 1 },
  defaultMarker: { width: 20, height: 20, borderRadius: 10, backgroundColor: 'red' },
});
