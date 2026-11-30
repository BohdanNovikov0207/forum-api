import z from "zod"

export const createPostSchema = z.object({
	title: z.string().trim().min(1).max(200),
	content: z.string().trim().min(1),
	author: z.string().trim().min(1),
	category: z.string().trim().min(1),
})

export type CreatePostRequest = z.infer<typeof createPostSchema>

export const productsQuerySchema = z.object({
	take: z.coerce.number().min(1).positive().int().optional(),
	category: z.string().trim().min(1).optional(),
})

export type ProductsQuery = z.infer<typeof productsQuerySchema>