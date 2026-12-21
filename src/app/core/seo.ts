import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, Data, RouterStateSnapshot, TitleStrategy } from '@angular/router';

const SITE_NAME = 'Gabriel Yarbi';
const SITE_URL = 'https://gabrielyarbi.dev';
const DEFAULT_TITLE = `${SITE_NAME} · Desarrollador Full Stack`;
const DEFAULT_DESCRIPTION =
  'Desarrollador Full Stack con más de 5 años construyendo plataformas web en producción. Creador de MyCatalog.';
const OG_IMAGE = `${SITE_URL}/og-image.png`;

@Injectable({ providedIn: 'root' })
export class SeoTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const pageTitle = this.buildTitle(snapshot);
    const data = this.collectData(snapshot.root);
    const title = pageTitle ? `${pageTitle} · ${SITE_NAME}` : DEFAULT_TITLE;
    const description: string = data['description'] || DEFAULT_DESCRIPTION;
    const url = SITE_URL + snapshot.url.split(/[?#]/)[0];

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: SITE_NAME });
    this.meta.updateTag({ property: 'og:locale', content: 'es_AR' });
    this.meta.updateTag({ property: 'og:image', content: OG_IMAGE });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });

    if (data['robots']) {
      this.meta.updateTag({ name: 'robots', content: data['robots'] });
    } else {
      this.meta.removeTag("name='robots'");
    }

    this.setCanonical(url);
  }

  /** Junta el data de toda la cadena de rutas; el hijo pisa al padre. */
  private collectData(route: ActivatedRouteSnapshot | null): Data {
    let data: Data = {};
    while (route) {
      data = { ...data, ...route.data };
      route = route.firstChild;
    }
    return data;
  }

  private setCanonical(url: string): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}
