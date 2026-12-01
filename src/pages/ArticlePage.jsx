import { useParams } from 'react-router-dom';
import { DEMOS } from '../data/demosData';
import usePageTitle from '../hooks/usePageTitle';
import ArticleHeadphones from '../components/article/ArticleHeadphones';
import ArticleRing from '../components/article/ArticleRing';
import ArticleWatch from '../components/article/ArticleWatch';
import ArticleSpeaker from '../components/article/ArticleSpeaker';
import ArticleEbike from '../components/article/ArticleEbike';
import NotFoundPage from './NotFoundPage';

/*
 * Journal article. Each demo has its own article layout; the shared body
 * (src/components/article/ArticleBody.jsx) is composed from the product data,
 * or from an optional `body: ['paragraph', ...]` on the post.
 */
const ARTICLE_VARIANTS = {
  headphones: ArticleHeadphones,
  'smart-ring': ArticleRing,
  smartwatch: ArticleWatch,
  speaker: ArticleSpeaker,
  ebike: ArticleEbike,
};

export default function ArticlePage({ demoKey = 'headphones' }) {
  const { slug } = useParams();
  const demo = DEMOS[demoKey] || DEMOS.headphones;
  const posts = demo.journalPosts ?? [];
  const post = posts.find((p) => p.slug === slug);
  usePageTitle(post ? post.title : 'Article not found', post?.excerpt);

  if (!post) return <NotFoundPage />;

  const Layout = ARTICLE_VARIANTS[demo.id] ?? ArticleHeadphones;
  return <Layout key={post.slug} demo={demo} post={post} posts={posts} />;
}
