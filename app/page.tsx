import { db } from '@/db';

async function getPublishedPosts() {
	const posts = await db.post.findMany({
		where: {
			published_at: {
				not: null,
			},
		},
	});

	return posts;
}

export default async function Home() {
	const publishedPosts = await getPublishedPosts();

	console.log('publishedPosts', publishedPosts);

	return (
		<div>
			{publishedPosts.map((post) => (
				<div key={post.id}>
					<h2>{post.title}</h2>
					<p>{post.content}</p>
				</div>
			))}
		</div>
	);
}
