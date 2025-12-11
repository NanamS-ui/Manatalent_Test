require('dotenv').config();
const express = require("express");
const cors = require("cors"); 
const entityRoutes = require("./src/routes/entityRoutes");
const userRoutes = require("./src/routes/userRoutes");
const userEntityRoutes = require("./src/routes/userEntityRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware CORS
app.use(cors({
  origin: process.env.FRONTEND_URL, 
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/entities", entityRoutes);
app.use("/users", userRoutes);
app.use("/user-entities", userEntityRoutes);

// Route principale
app.get("/", (req, res) => {
  res.json({ message: "API Manatalent" });
});

// Gestion des routes non trouvées
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route non trouvée",
  });
});

// Lancer le serveur
app.listen(PORT, () => {
  console.log(`Serveur en cours d'exécution sur le port ${PORT}`);
});

module.exports = app;
