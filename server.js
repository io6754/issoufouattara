const express = require("express");
const bodyParser = require("body-parser");
const bcrypt = require("bcrypt");

const app = express();
app.use(bodyParser.json());

let users = []; // stockage en mémoire (à remplacer par une base de données réelle)

app.post("/signup", async (req, res) => {
  const { phone, password } = req.body;

  if (!phone || !password) {
    return res.status(400).json({ message: "Numéro et mot de passe requis" });
  }

  // Vérifier si le numéro existe déjà
  const existingUser = users.find(u => u.phone === phone);
  if (existingUser) {
    return res.status(400).json({ message: "Ce numéro est déjà inscrit" });
  }

  // Hasher le mot de passe
  const hashedPassword = await bcrypt.hash(password, 10);

  // Sauvegarder l'utilisateur
  users.push({ phone, password: hashedPassword });

  res.json({ message: "Inscription réussie !" });
});

app.listen(3000, () => {
  console.log("Serveur démarré sur http://localhost:3000");
});