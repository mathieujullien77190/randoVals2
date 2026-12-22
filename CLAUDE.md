# Quand je demande une modification

1. Lire les fichiers concernés avant de modifier.
2. Faire uniquement la modification demandée.
3. Respecter la structure existante :
   - un composant par dossier dans `src/components/` (`Composant.tsx`, `UI.tsx`, `helpers.ts`, `constants.ts`, `types.ts`, `index.ts`) ;
   - fonctions fléchées et imports avec l'alias `@/` ;
   - classes Tailwind réutilisées dans `constants.ts`.
4. Vérifier avec `npm run typecheck` et `npm test` (couverture de 100 % à conserver : ajouter les tests dans `tests/`).
5. Commiter (message en français) puis pousser sur `main`, sans me redemander.

## À ne pas faire

- Ne pas tester via Claude Chrome : je teste moi-même.
- Ne jamais toucher aux fichiers Excel / Google Sheets : les modifications portent uniquement sur le site. Les tableaux sont en lecture seule.
