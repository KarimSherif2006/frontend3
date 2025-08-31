import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { HeroSection } from '../hero-section/hero-section';
import { AboutSection } from '../about-section/about-section';
import { FeaturesSection } from '../features-section/features-section';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Header, Footer, HeroSection, AboutSection, FeaturesSection],
  templateUrl: './home.component.html',
})
export class HomeComponent {}
