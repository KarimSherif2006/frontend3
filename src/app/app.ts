import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { HeroSection } from './hero-section/hero-section';
import { AboutSection } from './about-section/about-section';
import { FeaturesSection } from './features-section/features-section';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, Footer, HeroSection, AboutSection, FeaturesSection],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'clothing-store';
}
