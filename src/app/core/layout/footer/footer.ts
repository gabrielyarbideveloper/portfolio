import { Component } from '@angular/core';
import { CONTACT } from '@data/profile.data';
import { Icon } from '@shared/icon/icon';

interface FooterLink {
  label: string;
  url: string;
}

@Component({
  selector: 'app-footer',
  imports: [Icon],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly email = CONTACT.email;
  protected readonly emailChars = [...this.email];
  protected readonly year = new Date().getFullYear();

  protected readonly links: FooterLink[] = [
    { label: 'LinkedIn', url: CONTACT.linkedin },
    { label: 'MyCatalog', url: 'https://www.mycatalog.com.ar' },
  ];
}
