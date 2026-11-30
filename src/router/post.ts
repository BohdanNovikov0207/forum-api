import type { RequestHandler } from "express";
import { Router } from "express";
import type { PostHandler } from "../transport/handler/post.types.js";
import { validate } from "../transport/middlewares/validate.js";
import { createPostSchema, productsQuerySchema } from "../transport/dto/requests.js";
import { IdParamsSchema } from "../transport/dto/common.js";

export function createPostRouter(
	handler: PostHandler,
	requireAuth: RequestHandler,
) {
	const postRouter = Router();

	postRouter.get("/", validate({ query: productsQuerySchema }), requireAuth, handler.getPostsHandler);
	postRouter.get("/:id", validate({ params: IdParamsSchema}), handler.getPostByIdHandler);
	postRouter.post("/create", validate({ body: createPostSchema }), requireAuth, handler.createPostHandler);

	return postRouter;
}