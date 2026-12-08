# Cohérence des espacements de fin de page

## Intention

Rééquilibrer la transition FAQ → appel à l’action → footer sans modifier le contenu, la typographie ou le comportement de la landing.

## Approches

- **Correction ciblée retenue :** aligner les espacements de la fin de page sur les tokens existants. C’est le plus petit changement qui corrige le déséquilibre visible.
- **Audit global écarté :** les autres sections suivent déjà `--sec-pad`; les modifier augmenterait inutilement le risque de régression visuelle.

## Règles

- Desktop : le CTA et le footer utilisent chacun 64 px.
- Tablette et mobile : le CTA et le footer utilisent chacun 48 px.
- Rythme interne du CTA : 24 px entre label, titre et texte, puis 48 px avant le bouton, 32 px avant les conditions et 16 px avant l’adresse.
- La somme des espacements FAQ → CTA et CTA → footer doit être identique au rythme global : 128 px sur desktop et 96 px sur tablette et mobile.
- Aucun changement de contenu, de composant, d’animation ou de style hors espacements.

## Vérification

Mesurer les espacements calculés à 1440 px, 768 px et 375 px, comparer visuellement la fin de page, puis exécuter les tests, le lint et le build.
