import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import fm from 'front-matter';
import { ArrowRight, Calendar, Pin } from 'lucide-react';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

type Post = {
  title?: string;
  excerpt?: string;
  date?: string;
  pinned?: boolean;
  featured?: boolean;
  slug: string;
};

const MAX_POSTS = 3;

const toTime = (d?: string) => {
  const t = typeof d === 'string' ? new Date(d.replace(/-/g, '/')).getTime() : NaN;
  return Number.isNaN(t) ? 0 : t;
};

const formatDate = (d?: string) =>
  toTime(d) ? new Date(toTime(d)).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '';

const FeaturedPosts = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const files = import.meta.glob('../posts/*.md', { query: '?raw', import: 'default' });
    Promise.all(
      Object.entries(files).map(async ([filePath, loader]) => {
        const parsed = fm(await (loader as () => Promise<string>)());
        return {
          ...(parsed.attributes as Partial<Post>),
          slug: filePath.split('/').pop()!.replace('.md', ''),
        } as Post;
      })
    ).then((loaded) => {
      // Pinned posts first, then newest; fill up to MAX_POSTS
      loaded = loaded.filter((p) => p.featured !== false);
      loaded.sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned) || toTime(b.date) - toTime(a.date));
      setPosts(loaded.slice(0, MAX_POSTS));
    });
  }, []);

  if (posts.length === 0) return null;

  return (
    <section className="container mx-auto px-4 pt-12 pb-12">
      <div className="flex items-baseline justify-between mb-6">
        <h2 className="text-2xl font-bold">Featured Posts</h2>
        <Link to="/blog" className="text-sm text-muted-foreground hover:text-primary inline-flex items-center">
          All posts <ArrowRight className="h-3 w-3 ml-1" />
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <Link key={post.slug} to={`/blog/${post.slug}`} className="group">
            <Card className="h-full hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                  {post.pinned && <Pin className="h-3 w-3" />}
                  {formatDate(post.date) && (
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> {formatDate(post.date)}
                    </span>
                  )}
                </div>
                <CardTitle className="text-lg line-clamp-2 group-hover:text-primary transition-colors">
                  {post.title}
                </CardTitle>
                <CardDescription className="line-clamp-3">{post.excerpt}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default FeaturedPosts;
