const { Router } = require("express");
const DishsController = require("../controllers/dishsController");

const dishsRoutes = Router();

const dishsController = new DishsController(); 

dishsRoutes.post("/", dishsController.create);
dishsRoutes.get("/", dishsController.index);
dishsRoutes.get("/:id", dishsController.show);
dishsRoutes.delete("/:id", dishsController.delete);
dishsRoutes.put("/:id", dishsController.update);

module.exports = dishsRoutes;