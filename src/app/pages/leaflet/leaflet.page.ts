import { Component, OnInit, AfterViewInit } from '@angular/core';
import { MapaService } from 'src/app/servicios/mapa';

@Component({
  selector: 'app-leaflet',
  templateUrl: './leaflet.page.html',
  styleUrls: ['./leaflet.page.scss'],
  standalone: false
})
export class LeafletPage implements OnInit, AfterViewInit {

  constructor(private mapaService: MapaService) { }

  ngOnInit() {
  }

  ngAfterViewInit(): void {
    this.mapaService.crearMapa();
  }

}