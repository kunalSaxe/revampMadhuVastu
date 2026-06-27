import { getInstagramPosts } from "@/lib/instagram";
import InstagramFeed from "./InstagramFeed";

export default async function InstagramSection() {
  const posts = await getInstagramPosts();
  const source =
    process.env.INSTAGRAM_ACCESS_TOKEN && process.env.INSTAGRAM_USER_ID
      ? "api"
      : "manual";

  return <InstagramFeed posts={posts} source={source} />;
}
