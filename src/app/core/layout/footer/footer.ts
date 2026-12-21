import { Component } from '@angular/core';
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
  protected readonly email = 'gabrielyarbi.developer@gmail.com';
  protected readonly emailChars = [...this.email];
  protected readonly year = new Date().getFullYear();

  protected readonly links: FooterLink[] = [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/gabriel-horacio-yarbi-185954211' },
    { label: 'MyCatalog', url: 'https://www.mycatalog.com.ar' },
  ];
}
