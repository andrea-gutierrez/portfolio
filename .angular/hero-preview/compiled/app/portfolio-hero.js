import { DOCUMENT } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import * as i0 from "@angular/core";
const copy = {
    en: {
        introduction: "Hi, I'm",
        role: 'Senior Frontend Engineer',
        tagline: 'Building scalable digital experiences.',
        bio: 'Electronic Engineer with 6+ years of experience building software solutions, specializing in Angular, TypeScript, frontend architecture and enterprise applications.',
        linkedin: 'View LinkedIn profile',
        language: 'Page language',
    },
    es: {
        introduction: 'Hola, soy',
        role: 'Ingeniera frontend sénior',
        tagline: 'Creo experiencias digitales escalables.',
        bio: 'Ingeniera electrónica con más de 6 años de experiencia desarrollando soluciones de software, especializada en Angular, TypeScript, arquitectura frontend y aplicaciones empresariales.',
        linkedin: 'Ver perfil de LinkedIn',
        language: 'Idioma de la página',
    },
};
export class PortfolioHero {
    document = inject(DOCUMENT);
    title = inject(Title);
    name = 'Andrea Gutierrez';
    language = signal('en', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "language" }] : /* istanbul ignore next */ []));
    content = computed(() => copy[this.language()], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "content" }] : /* istanbul ignore next */ []));
    constructor() {
        this.setLanguage('en');
    }
    setLanguage(language) {
        this.language.set(language);
        this.document.documentElement.lang = language;
        this.title.setTitle(`${this.name} | ${copy[language].role}`);
    }
    static ɵfac = function PortfolioHero_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || PortfolioHero)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: PortfolioHero, selectors: [["app-portfolio-hero"]], decls: 23, vars: 9, consts: [["aria-labelledby", "hero-title", 1, "hero"], [1, "hero-frame"], [1, "hero-tools"], ["role", "group", 1, "language-picker"], ["type", "button", "lang", "en", "aria-label", "English", 3, "click"], ["type", "button", "lang", "es", "aria-label", "Espa\u00F1ol", 3, "click"], [1, "hero-content"], ["id", "hero-title"], [1, "introduction"], [1, "role"], [1, "hero-details"], [1, "summary"], [1, "tagline"], [1, "bio"], ["href", "https://www.linkedin.com/in/maribel-gutierrez/", 1, "linkedin"]], template: function PortfolioHero_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "main", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "button", 4);
            i0.ɵɵdomListener("click", function PortfolioHero_Template_button_click_4_listener() { return ctx.setLanguage("en"); });
            i0.ɵɵtext(5, " EN ");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(6, "button", 5);
            i0.ɵɵdomListener("click", function PortfolioHero_Template_button_click_6_listener() { return ctx.setLanguage("es"); });
            i0.ɵɵtext(7, " ES ");
            i0.ɵɵdomElementEnd()()();
            i0.ɵɵdomElementStart(8, "div", 6)(9, "h1", 7)(10, "span", 8);
            i0.ɵɵtext(11);
            i0.ɵɵdomElementEnd();
            i0.ɵɵtext(12);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(13, "p", 9);
            i0.ɵɵtext(14);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(15, "div", 10)(16, "div", 11)(17, "p", 12);
            i0.ɵɵtext(18);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(19, "p", 13);
            i0.ɵɵtext(20);
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(21, "a", 14);
            i0.ɵɵtext(22);
            i0.ɵɵdomElementEnd()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(3);
            i0.ɵɵattribute("aria-label", ctx.content().language);
            i0.ɵɵadvance();
            i0.ɵɵattribute("aria-pressed", ctx.language() === "en");
            i0.ɵɵadvance(2);
            i0.ɵɵattribute("aria-pressed", ctx.language() === "es");
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.content().introduction);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.name, ". ");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1("", ctx.content().role, ".");
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.content().tagline);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.content().bio);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1(" ", ctx.content().linkedin, " ");
        } }, styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n\n.hero[_ngcontent-%COMP%] {\n  --%NS%ink: #101c2a;\n  --%NS%ivory: #f4f0e7;\n  --%NS%muted: #c1cdd7;\n  --%NS%accent: #b3e0c8;\n  --%NS%rule: #425768;\n\n  min-block-size: 100svh;\n  padding-inline: clamp(1.25rem, 6vw, 6rem);\n  background: radial-gradient(ellipse at 88% 0%, #223b47 0%, transparent 61%), var(--%NS%ink);\n  color: var(--%NS%ivory);\n}\n\n.hero-frame[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-rows: auto 1fr;\n  min-block-size: inherit;\n  max-inline-size: 75rem;\n  margin-inline: auto;\n}\n\n.hero-tools[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  padding-block: clamp(1.25rem, 4vw, 3.25rem);\n}\n\n.language-picker[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.25rem;\n}\n\n.language-picker[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  min-inline-size: 2.75rem;\n  min-block-size: 2.75rem;\n  padding: 0.25rem 0.65rem;\n  border: 1px solid transparent;\n  border-radius: 0.25rem;\n  background: transparent;\n  color: var(--%NS%muted);\n  font: inherit;\n  font-size: 0.875rem;\n  font-weight: 700;\n  cursor: pointer;\n}\n\n.language-picker[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%ivory);\n}\n\n.language-picker[_ngcontent-%COMP%]   button[aria-pressed='true'][_ngcontent-%COMP%] {\n  border-color: var(--%NS%rule);\n  color: var(--%NS%accent);\n}\n\n.hero-content[_ngcontent-%COMP%] {\n  align-self: center;\n  padding-block: clamp(2rem, 5vw, 4.5rem) clamp(3rem, 9vw, 8rem);\n}\n\nh1[_ngcontent-%COMP%], \np[_ngcontent-%COMP%] {\n  margin: 0;\n}\n\nh1[_ngcontent-%COMP%] {\n  font-size: clamp(2.5rem, 7vw, 6rem);\n  font-weight: 750;\n  line-height: 1.03;\n  letter-spacing: -0.04em;\n  text-wrap: balance;\n}\n\n.introduction[_ngcontent-%COMP%] {\n  display: block;\n  margin-block-end: 0.65rem;\n  color: var(--%NS%muted);\n  font-size: clamp(1.2rem, 2.2vw, 1.7rem);\n  font-weight: 550;\n  line-height: 1.35;\n  letter-spacing: 0;\n}\n\n.role[_ngcontent-%COMP%] {\n  margin-block-start: 1rem;\n  font-size: clamp(1.45rem, 3.2vw, 2.8rem);\n  font-weight: 580;\n  line-height: 1.2;\n  letter-spacing: -0.025em;\n}\n\n.hero-details[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto;\n  align-items: end;\n  gap: 1.75rem clamp(2rem, 7vw, 7rem);\n  margin-block-start: clamp(2rem, 5vw, 3.75rem);\n  padding-block-start: clamp(1.25rem, 3vw, 2rem);\n  border-block-start: 1px solid var(--%NS%rule);\n}\n\n.tagline[_ngcontent-%COMP%] {\n  margin-block-end: 0.5rem;\n  color: var(--%NS%ivory);\n  font-size: clamp(1.125rem, 2vw, 1.375rem);\n  font-weight: 650;\n}\n\n.bio[_ngcontent-%COMP%] {\n  max-inline-size: 64ch;\n  color: var(--%NS%muted);\n  font-size: 1rem;\n  line-height: 1.7;\n}\n\n.linkedin[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-self: start;\n  min-block-size: 3rem;\n  padding: 0.65rem 1.125rem;\n  border-radius: 0.25rem;\n  background: var(--%NS%accent);\n  color: var(--%NS%ink);\n  font-weight: 750;\n  text-decoration: none;\n}\n\n.linkedin[_ngcontent-%COMP%]:hover {\n  background: #c9eedb;\n  text-decoration: underline;\n  text-underline-offset: 0.2em;\n}\n\nbutton[_ngcontent-%COMP%]:focus-visible, \na[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%accent);\n  outline-offset: 4px;\n}\n\n[_ngcontent-%COMP%]::selection {\n  background: var(--%NS%accent);\n  color: var(--%NS%ink);\n}\n\n@media (max-width: 40rem) {\n  .hero-tools[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n  }\n\n  .hero-content[_ngcontent-%COMP%] {\n    align-self: start;\n  }\n\n  .hero-details[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(PortfolioHero, [{
        type: Component,
        args: [{ selector: 'app-portfolio-hero', template: "<main class=\"hero\" aria-labelledby=\"hero-title\">\n  <div class=\"hero-frame\">\n    <div class=\"hero-tools\">\n      <div class=\"language-picker\" role=\"group\" [attr.aria-label]=\"content().language\">\n        <button\n          type=\"button\"\n          lang=\"en\"\n          aria-label=\"English\"\n          [attr.aria-pressed]=\"language() === 'en'\"\n          (click)=\"setLanguage('en')\"\n        >\n          EN\n        </button>\n        <button\n          type=\"button\"\n          lang=\"es\"\n          aria-label=\"Espa\u00F1ol\"\n          [attr.aria-pressed]=\"language() === 'es'\"\n          (click)=\"setLanguage('es')\"\n        >\n          ES\n        </button>\n      </div>\n    </div>\n\n    <div class=\"hero-content\">\n      <h1 id=\"hero-title\">\n        <span class=\"introduction\">{{ content().introduction }}</span>\n        {{ name }}.\n      </h1>\n      <p class=\"role\">{{ content().role }}.</p>\n\n      <div class=\"hero-details\">\n        <div class=\"summary\">\n          <p class=\"tagline\">{{ content().tagline }}</p>\n          <p class=\"bio\">{{ content().bio }}</p>\n        </div>\n\n        <a class=\"linkedin\" href=\"https://www.linkedin.com/in/maribel-gutierrez/\">\n          {{ content().linkedin }}\n        </a>\n      </div>\n    </div>\n  </div>\n</main>\n", styles: [":host {\n  display: block;\n}\n\n.hero {\n  --ink: #101c2a;\n  --ivory: #f4f0e7;\n  --muted: #c1cdd7;\n  --accent: #b3e0c8;\n  --rule: #425768;\n\n  min-block-size: 100svh;\n  padding-inline: clamp(1.25rem, 6vw, 6rem);\n  background: radial-gradient(ellipse at 88% 0%, #223b47 0%, transparent 61%), var(--ink);\n  color: var(--ivory);\n}\n\n.hero-frame {\n  display: grid;\n  grid-template-rows: auto 1fr;\n  min-block-size: inherit;\n  max-inline-size: 75rem;\n  margin-inline: auto;\n}\n\n.hero-tools {\n  display: flex;\n  justify-content: flex-end;\n  padding-block: clamp(1.25rem, 4vw, 3.25rem);\n}\n\n.language-picker {\n  display: flex;\n  gap: 0.25rem;\n}\n\n.language-picker button {\n  min-inline-size: 2.75rem;\n  min-block-size: 2.75rem;\n  padding: 0.25rem 0.65rem;\n  border: 1px solid transparent;\n  border-radius: 0.25rem;\n  background: transparent;\n  color: var(--muted);\n  font: inherit;\n  font-size: 0.875rem;\n  font-weight: 700;\n  cursor: pointer;\n}\n\n.language-picker button:hover {\n  color: var(--ivory);\n}\n\n.language-picker button[aria-pressed='true'] {\n  border-color: var(--rule);\n  color: var(--accent);\n}\n\n.hero-content {\n  align-self: center;\n  padding-block: clamp(2rem, 5vw, 4.5rem) clamp(3rem, 9vw, 8rem);\n}\n\nh1,\np {\n  margin: 0;\n}\n\nh1 {\n  font-size: clamp(2.5rem, 7vw, 6rem);\n  font-weight: 750;\n  line-height: 1.03;\n  letter-spacing: -0.04em;\n  text-wrap: balance;\n}\n\n.introduction {\n  display: block;\n  margin-block-end: 0.65rem;\n  color: var(--muted);\n  font-size: clamp(1.2rem, 2.2vw, 1.7rem);\n  font-weight: 550;\n  line-height: 1.35;\n  letter-spacing: 0;\n}\n\n.role {\n  margin-block-start: 1rem;\n  font-size: clamp(1.45rem, 3.2vw, 2.8rem);\n  font-weight: 580;\n  line-height: 1.2;\n  letter-spacing: -0.025em;\n}\n\n.hero-details {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto;\n  align-items: end;\n  gap: 1.75rem clamp(2rem, 7vw, 7rem);\n  margin-block-start: clamp(2rem, 5vw, 3.75rem);\n  padding-block-start: clamp(1.25rem, 3vw, 2rem);\n  border-block-start: 1px solid var(--rule);\n}\n\n.tagline {\n  margin-block-end: 0.5rem;\n  color: var(--ivory);\n  font-size: clamp(1.125rem, 2vw, 1.375rem);\n  font-weight: 650;\n}\n\n.bio {\n  max-inline-size: 64ch;\n  color: var(--muted);\n  font-size: 1rem;\n  line-height: 1.7;\n}\n\n.linkedin {\n  display: inline-flex;\n  align-items: center;\n  justify-self: start;\n  min-block-size: 3rem;\n  padding: 0.65rem 1.125rem;\n  border-radius: 0.25rem;\n  background: var(--accent);\n  color: var(--ink);\n  font-weight: 750;\n  text-decoration: none;\n}\n\n.linkedin:hover {\n  background: #c9eedb;\n  text-decoration: underline;\n  text-underline-offset: 0.2em;\n}\n\nbutton:focus-visible,\na:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 4px;\n}\n\n::selection {\n  background: var(--accent);\n  color: var(--ink);\n}\n\n@media (max-width: 40rem) {\n  .hero-tools {\n    justify-content: flex-start;\n  }\n\n  .hero-content {\n    align-self: start;\n  }\n\n  .hero-details {\n    grid-template-columns: 1fr;\n  }\n}\n"] }]
    }], () => [], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(PortfolioHero, { className: "PortfolioHero", filePath: "app/portfolio-hero.ts", lineNumber: 31 }); })();
