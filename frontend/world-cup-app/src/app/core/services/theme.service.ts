import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { TeamTheme } from '../models/team.interface';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private currentThemeSubject = new BehaviorSubject<TeamTheme | null>(null);
  public currentTheme$: Observable<TeamTheme | null> = this.currentThemeSubject.asObservable();

  applyTheme(theme: TeamTheme): void {
    this.setThemeVariables(theme);
    this.currentThemeSubject.next(theme);
  }

  private setThemeVariables(theme: TeamTheme): void {
    const root = document.documentElement;
    
    root.style.setProperty('--team-primary', theme.primary);
    root.style.setProperty('--team-secondary', theme.secondary);
    root.style.setProperty('--team-accent', theme.accent);
    root.style.setProperty('--team-dark', theme.dark);
    root.style.setProperty('--team-text-light', theme.textLight);
    root.style.setProperty('--team-text-dark', theme.textDark);
    
    root.style.setProperty('--team-highlight', this.hexToRgba(theme.primary, 0.12));
  }

  private hexToRgba(hex: string, alpha: number): string {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  getCurrentTheme(): TeamTheme | null {
    return this.currentThemeSubject.value;
  }
}