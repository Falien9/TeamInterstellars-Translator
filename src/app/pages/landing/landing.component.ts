import {Component, inject} from '@angular/core';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import {RouterLink, RouterOutlet} from '@angular/router';
import {TranslocoPipe, TranslocoService} from '@jsverse/transloco';
import {arrowForward} from 'ionicons/icons';
import {addIcons} from 'ionicons';
import {LogoComponent} from '../../components/logo/logo.component';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    RouterLink,
    IonButton,
    TranslocoPipe,
    IonButtons,
    IonIcon,
    RouterOutlet,
    LogoComponent,
  ],
})
export class LandingComponent {
  constructor() {
    addIcons({arrowForward});
  }

  // TODO: remove this when i18n is supported
  private transloco = inject(TranslocoService);
  lastActiveLang = this.transloco.getActiveLang();

  ionViewWillEnter() {
    this.transloco.setActiveLang('en');
  }

  ionViewWillLeave() {
    this.transloco.setActiveLang(this.lastActiveLang);
  }
}
