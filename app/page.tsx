import { db } from '@/db';

async function getPosts() {
	const posts = await db.post.findMany({
		where: {
			// published_at: {
			// 	not: null,
			// },
		},
	});

	return posts;
}

export default async function Home() {
	const posts = await getPosts();

	console.log('posts', posts);

	return (
		<div>
			{posts.map((post) => (
				<div key={post.id}>
					<h2>{post.title}</h2>
					<p>{post.content}</p>
				</div>
			))}
		</div>
	);
}
