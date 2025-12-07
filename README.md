# String Ending Checker — JavaScript Substring Methods

Ce projet est un exercice pratique permettant de vérifier si une chaîne de caractères se termine par une autre chaîne, **sans utiliser la méthode** `.endsWith()`.
L’objectif est d’apprendre à manipuler les chaînes de caractères en JavaScript grâce aux méthodes comme `slice()`.

---

## Description du projet

Le projet consiste à implémenter une fonction appelée `confirmEnding()`.
Cette fonction prend deux paramètres :

- **string_check** – la chaîne principale à analyser
- **string_check_against** – la chaîne à vérifier en fin de string
La fonction retourne :
- `true` si la première chaîne **se termine** par la seconde ;
- `false` sinon.

L’exercice met en pratique la manipulation des substrings, l’utilisation des indices négatifs et le raisonnement logique.

---

## Objectifs du projet

- Créer une fonction nommée confirmEnding().
- Comparer la fin d’une chaîne en utilisant une méthode substring (`slice()`), et pas `.endsWith()`.
- Retourner un booléen (`true` ou `false`).
- Comprendre comment extraire une portion d’une chaîne à partir de sa fin.


---

## Aperçu du résultat

Voici un aperçu du résultat visible dans la console :
![Aperçu du projet](demo.PNG)


---

## Compétences acquises
  
- Utiliser **slice()** avec des index négatifs.
- Travailler avec les **longueurs de chaînes**.
- Effectuer des **comparaisons de substrings**.
- Structurer une fonction propre et réutilisable.
- Tester plusieurs cas dans la console.

---

## Technologies utilisées

| Technologie | Description |
|--------------|-------------|
| **JavaScript (ES6+)** | Langage utilisé pour le script |
| **Node.js** | Environnement d’exécution |
| **VS Code** | Éditeur de code utilisé |

---

##  Lancer le projet

1. **Cloner le dépôt GitHub :**
   ```bash
   git clone https://github.com/idriss-enone/string-ending-checker.git 

2. **Ouvrir le projet :**

  - Ouvrir le dossier dans **VS Code**.
  - Ouvrir le fichier `script.js`.

3. **Exécuter le code :**
    - Via la console du navigateur dans une page HTML liée au script ;
    - Ou via Node.js :
      ```bash
      node script.js
