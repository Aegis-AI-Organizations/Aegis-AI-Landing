# Suivi UTM des campagnes

La landing capture les paramètres `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` et `utm_term`.

## Fonctionnement

- L’attribution est conservée uniquement dans `sessionStorage` pendant la session courante.
- Une visite attribuée est enregistrée lors de la première vue d’une page pour cette campagne.
- Un clic sur un bouton « Démarrer un pilote » est enregistré comme conversion.
- Les événements sont stockés dans la collection Payload `attribution-events`.
- Aucune adresse IP, donnée personnelle ou cookie persistant n’est stocké.

Les résultats agrégés sont visibles dans le backoffice : `/admin/analytics`.

## Formulaires et réservations

Pour joindre l’attribution au payload d’un futur formulaire ou d’une réservation :

```ts
import { attributionFieldsForSubmission } from "@/lib/attribution";

const payload = {
  ...formValues,
  attribution: attributionFieldsForSubmission(),
};
```

## Convention LinkedIn

```text
utm_source=linkedin
utm_medium=social
utm_campaign=beta-2026
utm_content=<identifiant-du-post>
```

Exemple :

```text
https://aegis-ai.fr/fr?utm_source=linkedin&utm_medium=social&utm_campaign=beta-2026&utm_content=post-01
```
