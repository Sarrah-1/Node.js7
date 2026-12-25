# LAB 7 — Authentification JWT (Node.js + Express + MySQL)

API REST : inscription, connexion, JWT (valable 1 h), hachage bcrypt et rôles `USER` / `ADMIN`.

## 1. Prérequis

| N° | Outil | Vérification |
|---|---|---|
| 1 | **Node.js 18 ou plus** | `node -v` |
| 2 | **MySQL Server** démarré | MySQL Workbench / XAMPP / WAMP |
| 3 | **Postman** (pour tester l'API) | — |
| 4 | VS Code (facultatif) | — |

---

## 2. Installation pas à pas

### Étape 1 — Décompresser le ZIP
Décompressez `LAB7-JWT-Node-Express.zip`, puis ouvrez le dossier dans VS Code.

### Étape 2 — Ouvrir un terminal dans ce dossier
Dans VS Code : `Terminal > New Terminal`. Vérifiez que vous êtes bien dans `LAB7-JWT-Node-Express`.

### Étape 3 — Installer les dépendances
```bash
npm install
```

### Étape 4 — Créer le fichier `.env`
Copiez `.env.example` et nommez la copie `.env` :

- **Windows (CMD) :** `copy .env.example .env`
- **Mac / Linux :** `cp .env.example .env`

Ouvrez ensuite `.env` et modifiez-le :

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=VOTRE_MOT_DE_PASSE_MYSQL
DB_NAME=lab6_products
JWT_SECRET=une_longue_chaine_secrete_d_au_moins_32_caracteres
JWT_EXPIRES_IN=1h
CORS_ORIGIN=*
```

> ⚠️ `JWT_SECRET` doit contenir **au moins 32 caractères**, sinon l'application refuse de démarrer.
> ⚠️ Si votre MySQL n'a pas de mot de passe, laissez `DB_PASSWORD=` vide.

### Étape 5 — Créer la base de données
Dans **MySQL Workbench** (ou phpMyAdmin), copiez **tout** le contenu du fichier :

```
database/schema.sql
```

puis exécutez-le. Cela crée la base `lab6_products` avec les tables `users` et `products`.

Ou depuis le terminal :
```bash
mysql -u root -p < database/schema.sql
```

### Étape 6 — Démarrer le serveur
```bash
npm run dev
```
ou
```bash
npm start
```

Si tout va bien, vous verrez :
```
Server running: http://localhost:3000
```
Ouvrez `http://localhost:3000` dans le navigateur, vous devez obtenir :
```json
{ "message": "LAB 7 API - JWT Authentication is running" }
```

✅ **L'installation est terminée !**

---

## 3. Tests avec Postman

### A) Register — créer un compte
- `POST` → `http://localhost:3000/api/auth/register`
- Body → raw → JSON :
```json
{
  "username": "marouane",
  "email": "user@test.com",
  "password": "123456"
}
```
- Résultat attendu : `201 Created` (rôle par défaut : `USER`)

### B) Login — obtenir le token
- `POST` → `http://localhost:3000/api/auth/login`
- Body :
```json
{ "email": "user@test.com", "password": "123456" }
```
- Résultat attendu : `200 OK` avec un `token`. **Copiez-le.**

### C) Profil (route protégée)
- `GET` → `http://localhost:3000/api/auth/me`
- Onglet **Authorization** → type **Bearer Token** → collez le token.
- Résultat attendu : `200 OK` avec les informations du compte (sans le mot de passe).

### D) Passer ADMIN
Dans MySQL, exécutez :
```sql
USE lab6_products;
UPDATE users SET role = 'ADMIN' WHERE email = 'user@test.com';
```
**Reconnectez-vous** (Login) pour obtenir un nouveau token contenant le rôle `ADMIN`.

### E) Produits
Toutes les routes nécessitent un token Bearer.

| Méthode | Route | Accès |
|---|---|---|
| GET | `/api/products` | USER ou ADMIN |
| GET | `/api/products/:id` | USER ou ADMIN |
| POST | `/api/products` | ADMIN uniquement |
| PUT | `/api/products/:id` | ADMIN uniquement |
| DELETE | `/api/products/:id` | ADMIN uniquement |

Exemple de création (POST) :
```json
{ "name": "Clavier", "price": 199.90, "stock": 15 }
```
En-tête : `Authorization: Bearer VOTRE_TOKEN`

### Résultats attendus
- Sans token sur `/api/products` → `401 Unauthorized`
- Token USER sur POST/PUT/DELETE → `403 Forbidden`
- Token ADMIN sur POST → `201 Created`
- Token expiré ou invalide → `401 Unauthorized`

---

## 4. Problèmes fréquents

| Problème | Solution |
|---|---|
| `JWT_SECRET is missing or too short` | `.env` absent, ou `JWT_SECRET` de moins de 32 caractères |
| `Access denied for user 'root'` | `DB_USER` / `DB_PASSWORD` incorrects dans `.env` |
| `Unknown database 'lab6_products'` | `database/schema.sql` n'a pas été exécuté |
| `ECONNREFUSED` (port 3306) | MySQL n'est pas démarré : lancez-le (Services / XAMPP) |
| `EADDRINUSE :3000` | Le port 3000 est déjà utilisé : mettez `PORT=3001` dans `.env` |
| Échec de `npm install` avec `bcrypt` | Vérifiez Node 18+ ; essayez `npm install --force` ou mettez Node à jour |
| `Too many login attempts` | Maximum 10 tentatives par 15 minutes : patientez |
| `403` avec un token ADMIN | Reconnectez-vous après avoir changé le rôle en SQL |

---

## 5. Structure du projet
```text
LAB7-JWT-Node-Express/
├── app.js                       # point d'entrée
├── package.json
├── .env.example                 # modèle de configuration
├── database/schema.sql          # création de la BD et des tables
└── src/
    ├── config/db.js             # connexion MySQL
    ├── controllers/             # logique métier (auth, produits)
    ├── middleware/              # authentification JWT + validation
    ├── routes/                  # routes de l'API
    └── utils/password.js        # hachage bcrypt
```

## Screens
<img width="938" height="418" alt="2" src="https://github.com/user-attachments/assets/acff29d6-3de8-4ded-9f8d-b32ea4992828" />
<img width="912" height="590" alt="1" src="https://github.com/user-attachments/assets/499252fb-e4c3-4bdc-97f7-6db2e360d5a3" />
<img width="964" height="575" alt="3" src="https://github.com/user-attachments/assets/6758b410-408c-48a6-b480-7a1a83ed7d0b" />
<img width="947" height="536" alt="5" src="https://github.com/user-attachments/assets/d1572637-39d9-4309-93d8-71810e41b574" />
<img width="967" height="532" alt="6" src="https://github.com/user-attachments/assets/e2ad99ee-1918-4ad6-aa77-8edca3b49e06" />
<img width="956" height="543" alt="4" src="https://github.com/user-attachments/assets/e201d280-f6f8-43d9-9118-41ae97e34b98" />
<img width="1021" height="538" alt="7" src="https://github.com/user-attachments/assets/cb6affc4-7dab-47c1-bd50-e848ed8bee6b" />
