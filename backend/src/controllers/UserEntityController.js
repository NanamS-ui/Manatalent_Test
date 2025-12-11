const UserEntityService = require("../services/UserEntityService");

class UserEntityController {
  async create(req, res) {
    try {
      const { id_user, id_entity } = req.body;

      if (!id_user || !id_entity) {
        return res.status(400).json({
          success: false,
          message: "Les champs id_user et id_entity sont obligatoires",
        });
      }

      const userEntity = await UserEntityService.create(id_user, id_entity);
      return res.status(201).json({
        success: true,
        message: "Association créée avec succès",
        data: userEntity,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Erreur lors de la création de l'association",
        error: error.message,
      });
    }
  }

  async getAll(req, res) {
    try {
      const userEntities = await UserEntityService.getAll();
      return res.status(200).json({
        success: true,
        data: userEntities,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Erreur lors de la récupération des associations",
        error: error.message,
      });
    }
  }

  async getById(req, res) {
    try {
      const { id } = req.params;
      const [id_entity, id_user] = id.split("-");

      if (!id_entity || !id_user) {
        return res.status(400).json({
          success: false,
          message: "Format invalide. Utilisez /user-entities/:id_entity-:id_user",
        });
      }

      const userEntity = await UserEntityService.getById(id_entity, id_user);

      if (!userEntity) {
        return res.status(404).json({
          success: false,
          message: "Association non trouvée",
        });
      }

      return res.status(200).json({
        success: true,
        data: userEntity,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Erreur lors de la récupération de l'association",
        error: error.message,
      });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const { id_user, id_entity } = req.body;

      const [id_entity_old, id_user_old] = id.split("-");

      if (!id_entity_old || !id_user_old) {
        return res.status(400).json({
          success: false,
          message: "Format invalide. Utilisez /user-entities/:id_entity-:id_user",
        });
      }

      if (!id_user || !id_entity) {
        return res.status(400).json({
          success: false,
          message: "Les champs id_user et id_entity sont obligatoires",
        });
      }

      const userEntity = await UserEntityService.update(
        id_entity_old,
        id_user_old,
        id_entity,
        id_user
      );

      if (!userEntity) {
        return res.status(404).json({
          success: false,
          message: "Association non trouvée",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Association mise à jour avec succès",
        data: userEntity,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Erreur lors de la mise à jour de l'association",
        error: error.message,
      });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const [id_entity, id_user] = id.split("-");

      if (!id_entity || !id_user) {
        return res.status(400).json({
          success: false,
          message: "Format invalide. Utilisez /user-entities/:id_entity-:id_user",
        });
      }

      const deleted = await UserEntityService.delete(id_entity, id_user);

      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: "Association non trouvée",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Association supprimée avec succès",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Erreur lors de la suppression de l'association",
        error: error.message,
      });
    }
  }
}

module.exports = new UserEntityController();
