import {Component, OnInit} from '@angular/core';

@Component({
  selector: 'odoban-web-experience-where-to-buy',
  templateUrl: './where-to-buy.component.html',
  styleUrls: ['./where-to-buy.component.scss'],
})

export class WhereToBuyComponent implements OnInit {
  imageUrls: string[] = [
    'assets/our-story-profile.png',
    'assets/our-story-profile.png',
    'assets/our-story-profile.png',
    'assets/our-story-profile.png',
    'assets/our-story-profile.png',
    'assets/our-story-profile.png',
    'assets/our-story-profile.png',
    'assets/our-story-profile.png',
    'assets/our-story-profile.png',
    'assets/our-story-profile.png',
    'assets/our-story-profile.png',
    'assets/our-story-profile.png',
    // Add as many image URLs as you want dynamically
  ];


  ngOnInit() {
    // You can perform additional initialization here if needed
  }
}
