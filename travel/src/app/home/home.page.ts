import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage {

  popularPlaces = [
    { name: 'Tokyo', location: 'Japan', image: 'assets/tokiyo.jpg', category: 'most' },
    { name: 'Paris', location: 'France', image: 'assets/paris.jpg', category: 'nearby' },
    { name: 'New York', location: 'USA', image: 'assets/newyork.jpg', category: 'latest' },
    { name: 'London', location: 'UK', image: 'assets/london.jpg', category: 'most' },
    { name: 'Rome', location: 'Italy', image: 'assets/rome.jpg', category: 'nearby' },
    { name: 'Sydney', location: 'Australia', image: 'assets/sydney.jpg', category: 'latest' },
    { name: 'Dubai', location: 'UAE', image: 'assets/dubai.jpg', category: 'most' }
  ];

  constructor(private router: Router) {}

  // Navigate to details page with selected place
  goTo(placeName: string) {
    const selectedPlace = this.popularPlaces.find(
      p => p.name.toLowerCase() === placeName.toLowerCase()
    );
    if (selectedPlace) {
      this.router.navigate(['/details'], { state: { place: selectedPlace } });
    }
  }

  // Navigate to filtered category page
  goToCategory(category: string) {
    const filteredPlaces = this.popularPlaces.filter(p => p.category === category);
    this.router.navigate(['/category'], { state: { places: filteredPlaces, category } });
  }
}
