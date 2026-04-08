import { ZenStackClient } from '@zenstackhq/orm';
import { PostgresDialect } from '@zenstackhq/orm/dialects/postgres';
import { schema } from './schema';
import { Pool } from 'pg';
import { PostBuilder } from './builders/post.builder';
import { faker } from '@faker-js/faker';

console.log('process.env.DATABASE_URL', process.env.DATABASE_URL);

const pool = new Pool({
	connectionString: process.env.DATABASE_URL,
});

const db = new ZenStackClient(schema, {
	dialect: new PostgresDialect({
		pool,
	}),
});

async function main() {
	console.log('seeding db...');

	// clearing
	await db.post.deleteMany();
	await db.user.deleteMany();

	// seeding
	const postBuilder = new PostBuilder({ db });

	await db.user.create({
		data: {
			email: faker.internet.email(),
		},
	});

	// build random post
	const randomPost = await postBuilder.build();
	console.log('random post', randomPost);

	const user = await db.user.create({
		data: {
			email: faker.internet.email(),
		},
	});

	// build post with provided user
	await postBuilder.build({
		authorId: user.id,
	});

	// build post with provided content
	const customPost = await postBuilder.build({
		title: 'Custom title',
		content: 'Custom content',
	});
	console.log('custom post', customPost);

	// build published post
	const publishedPost = await postBuilder.buildPublished({
		title: 'Published title',
		content: 'Published content',
	});
	console.log('published post', publishedPost);

	// build published post but with null
	const publishedPostWithNull = await postBuilder.buildPublished({
		title: 'Published title with null',
		published_at: null,
	});
	console.log('published post with null', publishedPostWithNull);

	console.log('Database has been seeded 🌱');
}

main()
	.then(async () => {
		await pool.end();
	})
	.catch(async (e) => {
		console.error(e);
		await pool.end();
		process.exit(1);
	});
