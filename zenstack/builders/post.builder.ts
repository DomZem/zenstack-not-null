import { type DbClient } from '@/db';
import type { PostCreateArgs } from '../input';
import { faker } from '@faker-js/faker';

export class PostBuilder {
	private readonly db: DbClient;

	constructor({ db }: { db: DbClient }) {
		this.db = db;
	}

	public async build(data: Partial<PostCreateArgs['data']> = {}) {
		const author = await this.db.user.findFirstOrThrow({
			select: {
				id: true,
			},
		});

		// Types of property author are incompatible
		// But it should allow, because by default author is provided
		return await this.db.post.create({
			data: {
				title: faker.commerce.productName(),
				content: faker.commerce.productDescription(),
				authorId: author.id,
				...data,
			},
		});
	}

	public buildPublished(data: Partial<PostCreateArgs['data']> = {}) {
		return this.build({
			published_at: new Date(),
			...data,
		});
	}
}
