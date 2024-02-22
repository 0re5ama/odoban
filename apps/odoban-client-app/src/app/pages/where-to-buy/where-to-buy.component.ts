import {Component, OnInit} from '@angular/core';

@Component({
  selector: 'odoban-web-experience-where-to-buy',
  templateUrl: './where-to-buy.component.html',
  styleUrls: ['./where-to-buy.component.scss'],
})

export class WhereToBuyComponent implements OnInit {
  imageUrls: string[] = [
    'assets/homeDepot.png',
    'assets/samsClub.png',
    'assets/walmart.png',
    'assets/valley-fresh.png',
    'assets/job-lot.png',
    'assets/bomgaas.png',
    'assets/chewy.png',
    'assets/ta.png',
    'assets/homeDepot.png',
    'assets/samsClub.png',
    'assets/walmart.png',
    'assets/valley-fresh.png',
    'assets/job-lot.png',
    'assets/bomgaas.png',
    'assets/chewy.png',
    'assets/ta.png',
    // Add as many image URLs as you want dynamically
  ];


  ngOnInit() {
    // You can perform additional initialization here if needed
  }
}
