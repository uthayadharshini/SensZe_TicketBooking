import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './details.page.html',
  styleUrls: ['./details.page.scss'],
})
export class DetailsPage {

  place: any;

  constructor(private router: Router) {
    // Use bracket notation to satisfy TS
    const nav = this.router.getCurrentNavigation();
    this.place = nav?.extras.state?.['place'] || {
      name: 'Unknown',
      location: 'Unknown',
      image: 'assets/default.jpg',
      description: 'No description available'
    };
  }

  // Heart / favorite button
  toggleFavorite() {
    console.log(`${this.place.name} added to favorites!`);
  }

  // Share button
  sharePlace() {
    console.log(`Sharing ${this.place.name}`);
    if (navigator.share) {
      navigator.share({
        title: this.place.name,
        text: `Check out this amazing place: ${this.place.name}`,
        url: window.location.href,
      })
      .then(() => console.log('Successful share'))
      .catch((error) => console.log('Error sharing', error));
    } else {
      alert('Share not supported on this browser');
    }
  }
}
