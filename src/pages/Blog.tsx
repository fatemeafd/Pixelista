import BlogCard from "../components/BlogCard";
import { members } from "../data/members";
import { posts } from "../data/posts";
import "./Blog.css";

function Blog() {
  return (
    <main className="blog-page">
      <h1>وبلاگ Pixelista</h1>
      <p className="blog-description">مقالات و تجربه‌های اعضای تیم Pixelista</p>

      <div className="blog-grid">
        {posts.map((post) => {
          const author = members.find(
            (member) => member.slug === post.authorSlug,
          );

          return <BlogCard key={post.slug} post={post} author={author} />;
        })}
      </div>
    </main>
  );
}

export default Blog;
