
import { posts } from "../data/posts";
import { members } from "../data/members";
import BlogCard from "../components/BlogCard";
import "./Blog.css";

function Blog() {
  const publishedPosts = posts.filter(
    (post) =>
      post.slug &&
      post.title &&
      post.excerpt &&
      post.authorSlug &&
      post.date
  );

  return (
    <main className="blog-page">
      <h1>وبلاگ Pixelista</h1>
      <p className="blog-description">
        مقالات و تجربه‌های اعضای تیم Pixelista
      </p>

      {publishedPosts.length > 0 ? (
        <div className="blog-grid">
          {publishedPosts.map((post) => {
            const author = members.find(
              (member) => member.slug === post.authorSlug
            );

            return (
              <BlogCard
                key={post.slug}
                post={post}
                authorName={author?.name || "نویسنده"}
              />
            );
          })}
        </div>
      ) : (
        <p className="blog-empty">
          هنوز مقاله‌ای منتشر نشده است.
        </p>
      )}
    </main>
  );
}

export default Blog;
