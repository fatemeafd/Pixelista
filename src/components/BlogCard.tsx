
import "./BlogCard.css";
import type { Post } from "../types/post";
import { Link } from "react-router-dom";

type BlogCardProps = {
  post: Post;
  authorName: string;
};

function BlogCard({ post, authorName }: BlogCardProps) {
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
        <Link to={`/team/${post.authorSlug}`}>
          {authorName}
        </Link>

        <span>{post.date}</span>

        <div className="blog-card-tags">
          {post.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default BlogCard;
