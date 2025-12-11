const EntityService = require("../services/EntityService");

class EntityController {
  async create(req, res) {
    try {
      const { name } = req.body;

      if (!name) {
        return res.status(400).json({
          success: false,
          message: "Le nom est obligatoire",
        });
      }

      const entity = await EntityService.create(name);
      return res.status(201).json({
        success: true,
        message: "Entité créée avec succès",
        data: entity,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Erreur lors de la création de l'entité",
        error: error.message,
      });
    }
  }

  async getAll(req, res) {
    try {
      const entities = await EntityService.getAll();
      return res.status(200).json({
        success: true,
        data: entities,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Erreur lors de la récupération des entités",
        error: error.message,
      });
    }
  }

  async getById(req, res) {
    try {
      const { id } = req.params;
      const entity = await EntityService.getById(id);

      if (!entity) {
        return res.status(404).json({
          success: false,
          message: "Entité non trouvée",
        });
      }

      return res.status(200).json({
        success: true,
        data: entity,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Erreur lors de la récupération de l'entité",
        error: error.message,
      });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const { name } = req.body;

      if (!name) {
        return res.status(400).json({
          success: false,
          message: "Le nom est obligatoire",
        });
      }

      const entity = await EntityService.update(id, name);

      if (!entity) {
        return res.status(404).json({
          success: false,
          message: "Entité non trouvée",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Entité mise à jour avec succès",
        data: entity,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Erreur lors de la mise à jour de l'entité",
        error: error.message,
      });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const deleted = await EntityService.delete(id);

      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: "Entité non trouvée",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Entité supprimée avec succès",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Erreur lors de la suppression de l'entité",
        error: error.message,
      });
    }
  }
}

module.exports = new EntityController();
