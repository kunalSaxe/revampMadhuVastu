import { instagramManualPosts } from "./data";

export type InstagramMediaType = "image" | "reel" | "video" | "carousel";

export interface InstagramPost {
  id: string;
  imageUrl: string;
  permalink: string;
  caption?: string;
  type: InstagramMediaType;
  videoUrl?: string;
}

interface GraphMediaChild {
  media_type: string;
  media_url?: string;
  thumbnail_url?: string;
}

interface GraphMediaItem {
  id: string;
  caption?: string;
  media_type: string;
  media_product_type?: string;
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
  children?: { data?: GraphMediaChild[] };
}

function isReel(item: GraphMediaItem): boolean {
  return (
    item.media_product_type === "REELS" ||
    item.permalink.includes("/reel/")
  );
}

function mapGraphItem(item: GraphMediaItem): InstagramPost | null {
  const reel = isReel(item);
  const video = item.media_type === "VIDEO";
  const carousel = item.media_type === "CAROUSEL_ALBUM";

  let imageUrl = item.media_url ?? "";
  let videoUrl: string | undefined;

  if (reel || video) {
    imageUrl = item.thumbnail_url ?? item.media_url ?? "";
    videoUrl = item.media_url;
  }

  if (carousel && item.children?.data?.length) {
    const first = item.children.data[0];
    imageUrl =
      first.media_type === "VIDEO"
        ? (first.thumbnail_url ?? first.media_url ?? "")
        : (first.media_url ?? "");
    if (first.media_type === "VIDEO") {
      videoUrl = first.media_url;
    }
  }

  if (!imageUrl && !reel) return null;

  let type: InstagramMediaType = "image";
  if (reel) type = "reel";
  else if (video) type = "video";
  else if (carousel) type = "carousel";

  return {
    id: item.id,
    caption: item.caption,
    imageUrl,
    permalink: item.permalink,
    type,
    videoUrl,
  };
}

export function getEmbedUrl(permalink: string): string {
  const clean = permalink.replace(/\/$/, "").split("?")[0];
  return `${clean}/embed`;
}

export async function getInstagramPosts(): Promise<InstagramPost[]> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  const userId = process.env.INSTAGRAM_USER_ID;

  if (token && userId) {
    try {
      const params = new URLSearchParams({
        fields:
          "id,caption,media_type,media_product_type,media_url,thumbnail_url,permalink,children{media_type,media_url,thumbnail_url}",
        limit: "24",
        access_token: token,
      });

      const res = await fetch(
        `https://graph.instagram.com/${userId}/media?${params}`,
        { next: { revalidate: 1800 } }
      );

      if (!res.ok) {
        throw new Error(`Instagram API responded with ${res.status}`);
      }

      const json = (await res.json()) as { data?: GraphMediaItem[] };

      if (json.data?.length) {
        const posts = json.data
          .map(mapGraphItem)
          .filter((p): p is InstagramPost => p !== null);

        // Reels first, then other posts
        return [
          ...posts.filter((p) => p.type === "reel"),
          ...posts.filter((p) => p.type !== "reel"),
        ];
      }
    } catch (error) {
      console.error("[instagram] API fetch failed, using manual posts:", error);
    }
  }

  return instagramManualPosts.map((p) => ({
    ...p,
    type: p.type ?? (p.permalink.includes("/reel/") ? "reel" : "image"),
  }));
}

export function splitPosts(posts: InstagramPost[]) {
  const reels = posts.filter((p) => p.type === "reel");
  const others = posts.filter((p) => p.type !== "reel");
  return { reels, others };
}
