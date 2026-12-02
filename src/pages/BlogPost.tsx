
import { Link, useParams } from "react-router-dom";
import { posts } from "../data/posts";
import { members } from "../data/members";
import "./BlogPost.css";

function BlogPost() {
  const { slug } = useParams();

  const post = posts.find((item) => item.slug === slug);

  if (!post) {
    return (
      <main className="blog-post-page">
        <h1>مقاله پیدا نشد!</h1>
        <Link to="/blog">بازگشت به وبلاگ</Link>
      </main>
    );
  }

  const author = members.find(
    (member) => member.slug === post.authorSlug
  );

  const otherPosts = posts.filter(
    (item) =>
      item.slug &&
      item.title &&
      item.slug !== post.slug
  );

  const wordCount = post.content.trim().split(/\s+/).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <main className="blog-post-page">
      <div className="blog-post-breadcrumb">
        <Link to="/blog">وبلاگ</Link>
        <span>›</span>
        <span>{post.tags[0] || "مقاله"}</span>
      </div>

      <article>
        <h1>{post.title}</h1>

        <div className="blog-post-info">
          {author && author.resume && author.resume !== "#" ? (
            <a href={author.resume} target="_blank" rel="noreferrer">
              {author.name}
            </a>
          ) : (
            <Link to={`/team/${post.authorSlug}`}>
              {author?.name || "نویسنده"}
            </Link>
          )}

          <span>{post.date}</span>
          <span>حدود {readingTime} دقیقه مطالعه</span>
        </div>

        <div className="blog-post-tags">
          {post.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="blog-post-content">
          {post.content}
        </div>
      </article>

      <section className="other-posts">
        <h2>نوشته‌های دیگر</h2>

        <div className="other-posts-list">
          {otherPosts.map((item) => {
            const itemAuthor = members.find(
              (member) => member.slug === item.authorSlug
            );

            return (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
              >
                {item.title} · {itemAuthor?.name || "نویسنده"}
              </Link>
            );
          })}
        </div>
      </section>

      <Link to="/blog" className="back-to-blog">
        بازگشت به وبلاگ
      </Link>
    </main>
  );
}

export default BlogPost;
