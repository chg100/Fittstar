import { useMemo, useState, type CSSProperties } from "react";

const currency = (n: number) =>
  new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(n || 0);

const TIERS = [
  { name: "Bronze", min: 0, color: "#b45309" },
  { name: "Silver", min: 25, color: "#9ca3af" },
  { name: "Gold", min: 100, color: "#eab308" },
  { name: "Platinum", min: 250, color: "#38bdf8" },
  { name: "Diamond", min: 1000, color: "#6366f1" },
];
const likeTier = (likes: number) => [...TIERS].reverse().find((t) => likes >= t.min) || TIERS[0];

type Item = { id: string; name: string; store: string; url: string; price: number };
type Post = {
  id: string;
  user: { name: string; handle: string; avatar: string };
  image: string;
  caption: string;
  tags: string[];
  likes: number;
  items: Item[];
  createdAt: number;
};

const seedPosts: Post[] = [
  {
    id: "1",
    user: { name: "Ava", handle: "@avafit", avatar: "https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=300&auto=format&fit=crop" },
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
    caption: "Leg day look — comfy but sharp",
    tags: ["athleisure", "sneakers", "minimal"],
    likes: 87,
    items: [
      { id: "i1", name: "Seamless Crop Top", store: "GymPro", url: "https://example.com/croptop", price: 29.99 },
      { id: "i2", name: "High-Rise Leggings", store: "Lithe", url: "https://example.com/leggings", price: 59.0 },
      { id: "i3", name: "Nimbus Runners", store: "Stride", url: "https://example.com/shoes", price: 120.0 },
    ],
    createdAt: Date.now() - 1000 * 60 * 60 * 22,
  },
  {
    id: "2",
    user: { name: "Noah", handle: "@noahmoves", avatar: "https://images.unsplash.com/photo-1549351512-c5e12b12-31f?q=80&w=300&auto=format&fit=crop" },
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1200&auto=format&fit=crop",
    caption: "Morning run fit",
    tags: ["running", "layered"],
    likes: 12,
    items: [
      { id: "i4", name: "Windbreaker", store: "Track&Co", url: "https://example.com/windbreaker", price: 89.5 },
      { id: "i5", name: "Tempo Shorts", store: "Track&Co", url: "https://example.com/shorts", price: 39.0 },
    ],
    createdAt: Date.now() - 1000 * 60 * 60 * 3,
  },
];

const styles: Record<string, CSSProperties> = {
  page: { fontFamily: "system-ui, sans-serif", background: "#fafafa", minHeight: "100vh", margin: 0 },
  header: { position: "sticky", top: 0, background: "#fff", borderBottom: "1px solid #eee", padding: "12px 16px", zIndex: 10 },
  title: { fontSize: 22, fontWeight: 800, margin: 0 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16, padding: 20 },
  card: { background: "#fff", border: "1px solid #e5e7eb", borderRadius: 16, overflow: "hidden", boxShadow: "0 1px 2px rgba(0,0,0,0.05)" },
  btn: { borderRadius: 12, border: "1px solid #e5e7eb", padding: "8px 12px", background: "#111", color: "#fff", cursor: "pointer" },
  pill: { borderRadius: 9999, background: "#f3f4f6", padding: "4px 10px", fontSize: 12, marginRight: 6 },
};

function ItemRow({ item }: { item: Item }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", border: "1px solid #eee", borderRadius: 10, padding: 8 }}>
      <div>
        <div style={{ fontWeight: 600 }}>{item.name}</div>
        <div style={{ fontSize: 12, color: "#666" }}>{item.store}</div>
      </div>
      <a href={item.url} target="_blank" rel="noreferrer" style={{ ...styles.btn, background: "#fff", color: "#111", fontSize: 12 }}>
        Buy
      </a>
    </div>
  );
}

function OutfitCard({ post, onLike }: { post: Post; onLike: (id: string) => void }) {
  const tier = likeTier(post.likes);
  const total = useMemo(() => post.items.reduce((s, i) => s + (i.price || 0), 0), [post.items]);
  return (
    <div style={styles.card}>
      <img src={post.image} alt={post.caption} style={{ width: "100%", height: 220, objectFit: "cover" }} />
      <div style={{ padding: 12 }}>
        <h3 style={{ margin: "4px 0", fontWeight: 700 }}>
          {post.user.name} <span style={{ fontSize: 12, color: "#666", fontWeight: 400 }}>({tier.name})</span>
        </h3>
        <p style={{ fontSize: 14, margin: "4px 0" }}>{post.caption}</p>
        <div>
          {post.tags.map((t) => (
            <span key={t} style={styles.pill}>#{t}</span>
          ))}
        </div>
        <hr style={{ margin: "10px 0", borderColor: "#eee" }} />
        {post.items.map((i) => <ItemRow key={i.id} item={i} />)}
        <div style={{ marginTop: 10, fontSize: 12, color: "#666" }}>
          Total: <b>{currency(total)}</b>
        </div>
        <button onClick={() => onLike(post.id)} style={{ ...styles.btn, marginTop: 10 }}>
          ❤️ {post.likes}
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [posts, setPosts] = useState<Post[]>(seedPosts);
  const like = (id: string) => setPosts((ps) => ps.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p)));

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h1 style={styles.title}>Fittstar 👟</h1>
      </header>
      <main style={styles.grid}>
        {posts.map((p) => (
          <OutfitCard key={p.id} post={p} onLike={like} />
        ))}
      </main>
    </div>
  );
}
