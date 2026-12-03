import "./BlogCard.css";
import type { Post } from "../types/post";
import type { Member } from "../types/member";
import { Link } from "react-router-dom";

type BlogCardProps = {
  post: Post;
  author?: Member;
};

function BlogCard({ post, author }: BlogCardProps) {
  return (
    <article className="blog-card">
      <h2>
        <Link to={`/blog/${post.slug}`}>
          {post.title}
        </Link>
      </h2>

      <p className="blog-card-excerpt">
        {post.excerpt}
      </p>

      <div className="blog-card-info">
        {author ? (
          <Link to={`/team/${author.slug}`}>
            {author.name}
          </Link>
        ) : (
          <span>{post.authorSlug}</span>
        )}

        <span>{post.date}</span>

        <div className="blog-card-tags">
          {post.tags.map((tag) => (
        <span className="blog-card-tag" key={tag}>
          {tag}
        </span>
        ))}
        </div>
      </div>
    </article>
  );
}

export default BlogCard;