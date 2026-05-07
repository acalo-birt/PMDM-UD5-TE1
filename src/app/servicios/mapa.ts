import { Injectable } from '@angular/core';
import * as L from 'leaflet';
import 'leaflet-routing-machine';

@Injectable({
  providedIn: 'root'
})
export class MapaService {

  // Variable para almacenar el mapa
  private mapa!: L.Map;

  // Variable para almacenar el marker del destino
  private markerDestino?: L.Marker;

  // Variable para almacenar el icono del marker
  private iconoMarker!: L.Icon;

  // Variable para almacenar el control de la ruta
  private rutaControl: any;

  // Coordenadas de Madrid
  private madrid: L.LatLngExpression = [40.4168, -3.7038];

  constructor() { }

  crearMapa() {

    // Icono personalizado para el marker
    this.iconoMarker = L.icon({
      iconUrl: 'assets/marker-icon.png',
      shadowUrl: 'assets/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41]
    });

    // Crear mapa
    this.mapa = L.map('mapa').setView(this.madrid, 7);

    // Capa del mapa
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(this.mapa);

    // Marker de Madrid
    L.marker(this.madrid, { icon: this.iconoMarker })
      .addTo(this.mapa)
      .bindPopup('Madrid')
      .openPopup();

    // Evento para marcar destino al hacer clic en el mapa
    this.mapa.on('click', (evento: L.LeafletMouseEvent) => {
      this.marcarDestino(evento.latlng);
    });

    // Para que cargue bien el mapa al mostrar la página
    setTimeout(() => {
      this.mapa.invalidateSize();
    }, 300);
  }

  // Función para marcar el destino y mostrar la ruta
  private marcarDestino(destino: L.LatLng) {
    if (this.markerDestino) {
      this.mapa.removeLayer(this.markerDestino);
    }

    // Agregar marker del destino
    this.markerDestino = L.marker(destino, { icon: this.iconoMarker })
      .addTo(this.mapa)
      .bindPopup('Destino seleccionado')
      .openPopup();

    // Mostrar ruta desde Madrid al destino
    if (this.rutaControl) {
      this.mapa.removeControl(this.rutaControl);
    }

    // Crear control de ruta con Leaflet Routing Machine
    this.rutaControl = (L as any).Routing.control({
      waypoints: [
        L.latLng(40.4168, -3.7038),
        destino
      ],
      routeWhileDragging: false,
      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      show: false,
      lineOptions: {
        styles: [
          { color: 'blue', opacity: 0.8, weight: 6 }
        ]
      },
      createMarker: () => null
    }).addTo(this.mapa);
  }

}