import type { Request, Response } from "express";
import type { PostService } from "../../service/post/post.types.js";
import type { ErrorResponse } from "../dto/errors.js";
import type { CreatePostRequest } from "../dto/requests.js";
import type { PostResponse } from "../dto/responses.js";

export function createPostHandler(service: PostService) {
	async function getPostsHandler(
		req: Request<{}, {}, CreatePostRequest>,
		res: Response<PostResponse[] | ErrorResponse>,
	) {
		const { take } = req.query;
		const { category } = req.query;

		let takeNumber: number | undefined = Number(take);
		let categoryStr: string | undefined = String(category);

		const posts = await service.getAllPosts(takeNumber, categoryStr);
		res.status(200).json(posts);
	}

	async function getPostByIdHandler(
		req: Request,
		res: Response<PostResponse | ErrorResponse>,
	) {
		const { id } = req.params;
		const postId = Number(id)

		const post = await service.getPostById(postId);

		if (!post) {
			res.status(404).json({ ok: false, description: "post not found" });
			return;
		}

		res.status(200).json(post);
	}

	async function createPostHandler(
		req: Request<{}, {}, any>,
		res: Response<PostResponse | ErrorResponse>,
	) {
		const { title, content, category } = req.body;
		const authorId = Number(res.locals.userId);

		try {
			const newPost = await service.createPost({
				title: title.trim(),
				content: content.trim(),
				authorId,
				category: category.trim(),
			});

			res.status(201).json(newPost);
		} catch (error: any) {
			if (error.message === "POST_ALREADY_EXISTS") {
				res
					.status(409)
					.json({
						ok: false,
						description: "Post with this title already exists",
					});
				return;
			}
			res
				.status(500)
				.json({
					ok: false,
					description: error.message || "Internal server error",
				});
		}
	}

	return { getPostsHandler, getPostByIdHandler, createPostHandler };
}
