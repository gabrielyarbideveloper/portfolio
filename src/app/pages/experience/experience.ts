import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EXPERIENCE } from '@data/experience.data';
import { CONTACT } from '@data/profile.data';
import { Icon } from '@shared/icon/icon';

@Component({
  selector: 'app-experience',
  imports: [RouterLink,Icon],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  protected readonly jobs = EXPERIENCE;
  protected readonly cvUrl = CONTACT.cvUrl;
}

