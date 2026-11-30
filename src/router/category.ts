import { Router } from "express";
import { validate } from "../transport/middlewares/validate";
import { createCategorySchema } from "../transport/dto/category/requests";
import { IdParamsSchema } from "../transport/dto/common";

export function createCategoryRouter(handler: any) {
	const router = Router();

	router.get("/", handler.getCategoriesHandler);
	router.get("/:id", validate({ params: IdParamsSchema }), handler.getCategoryByIdHandler);
	router.post("/", validate({ body: createCategorySchema }), handler.createCategoryHandler);

	return router;
}
