import { ZenStackClient } from '@zenstackhq/orm';
import { PostgresDialect } from '@zenstackhq/orm/dialects/postgres';
import { schema } from './schema';
import { Pool } from 'pg';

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

	await db.post.deleteMany();
	await db.user.deleteMany();

	const createdUser = await db.user.create({
		data: {
			email: 'user@a.bc',
		},
	});

	// await db.post.createMany({
	// 	data: Array.from({ length: 20 }).map(() => {
	// 		return {
	// 			title: 'title',
	// 			content: 'content',
	// 			authorId: createdUser.id,
	// 		};
	// 	}),
	// });

	await db.post.createMany({
		data: [
			{
				title: 'published',
				content: 'content1',
				authorId: createdUser.id,
				published_at: new Date(),
			},
			{
				title: 'not published',
				content: 'content2',
				authorId: createdUser.id,
			},
		],
	});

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
