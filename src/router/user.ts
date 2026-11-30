import type { RequestHandler } from "express";
import { Router } from "express";
import type { UserHandler } from "../transport/handler/user/user.types";
import { validate } from "../transport/middlewares/validate";
import { loginSchema, registerSchema } from "../transport/dto/auth/requests";

export function createUserRouter(
	handler: UserHandler,
	requireAuth: RequestHandler,
) {
	const router = Router();

	router.post("/register", validate({ body: registerSchema }), handler.register);
	router.post("/login", validate({ body: loginSchema }), handler.login);
	router.post("/refresh", handler.refresh);
	router.get("/me", requireAuth, handler.me);
	router.post("/logout", handler.logout);
	return router;
}
