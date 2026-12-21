import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BIO, PROFILE_FACTS, SKILLS } from '@data/profile.data';
import { Icon } from '@shared/icon/icon';

@Component({
  selector: 'app-about',
  imports: [RouterLink, Icon],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly bio = BIO;
  protected readonly skills = SKILLS;
  protected readonly facts = PROFILE_FACTS;
}
