# Site vitrine Lunacode

Site statique destiné à être publié sur GitHub Pages, dépôt `Lunacodedev/lunacodedev.github.io`, domaine `lunacode.app`.

Ce dossier est déjà la racine du site (pas d’étape de compilation). Ne pas pousser le dossier `previews/` s’il est présent : ce sont seulement des captures de relecture.

## Publier (à faire depuis l’ordinateur qui a accès au dépôt GitHub, pas depuis cette box)

1. Copier le contenu de ce dossier (sauf `previews/` et éventuellement `_tools/`) vers le dépôt `Lunacodedev/lunacodedev.github.io`, puis pousser la branche `main`.
2. Dans le dépôt, Settings → Pages : source `Deploy from a branch`, branche `main`, dossier `/ (root)`.
3. Custom domain : `lunacode.app` (le fichier `CNAME` est déjà inclus). Cocher ensuite « Enforce HTTPS » dès que le certificat est prêt (obligatoire pour un domaine `.app`).
4. Chez OVHcloud, zone DNS de `lunacode.app` :
   - Enregistrements **A** à l’apex (`lunacode.app`) :
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - Enregistrements **AAAA** (recommandés) à l’apex :
     - `2606:50c0:8000::153`
     - `2606:50c0:8001::153`
     - `2606:50c0:8002::153`
     - `2606:50c0:8003::153`
   - **CNAME** : `www` → `lunacodedev.github.io.`
5. Au moment de la mise en ligne, mettre à jour dans la Play Console (et AdMob si besoin) :
   - le champ « Site Web » de l’éditeur vers `https://lunacode.app` ;
   - les URL de politique de confidentialité vers `https://lunacode.app/politique-de-confidentialite/` (la page d’accueil remplacera l’ancienne URL `https://lunacodedev.github.io/`) ;
   - la vérification `app-ads.txt`, désormais servi à `https://lunacode.app/app-ads.txt`.

Les URL `https://lunacodedev.github.io/...` continueront de servir les mêmes fichiers (GitHub Pages redirige souvent vers le domaine personnalisé une fois celui-ci actif).

## Activer le formulaire de contact (Web3Forms)

1. Ouvrir https://web3forms.com et créer une clé d’accès en indiquant l’adresse **Lunacode.dev@proton.me** (c’est cette boîte qui recevra les messages).
2. Confirmer l’adresse depuis le courriel envoyé par Web3Forms.
3. Copier la clé (Access Key) et, dans `js/config.js`, remplacer uniquement la valeur `WEB3FORMS_ACCESS_KEY` :
   `web3formsAccessKey: "votre-clé-ici"`
4. Tant que le libellé `WEB3FORMS_ACCESS_KEY` est encore en place, le formulaire affiche un message d’attente et n’envoie rien.
5. Dans le tableau de bord Web3Forms, la protection anti-spam du service est active ; on peut aussi y activer un captcha (hCaptcha / Turnstile) si besoin. Le site inclut déjà un champ honeypot (`botcheck`).
