import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../../services/api';
import ReadingProgressBar from '../../components/public/ReadingProgressBar';
import SocialShareBar from '../../components/public/SocialShareBar';
import TableOfContents from '../../components/public/TableOfContents';
import ArticleCard from '../../components/public/ArticleCard';

export default function ArticleDetailPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [navigation, setNavigation] = useState({ previous: null, next: null });
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [largeFont, setLargeFont] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [authorFollowed, setAuthorFollowed] = useState(false);

  useEffect(() => {
    const fetchArticle = async () => {
      setLoading(true);
      window.scrollTo(0, 0);
      try {
        const res = await api.getPostBySlug(slug);
        if (res.success && res.data) {
          setPost(res.data);
          setNavigation(res.navigation || { previous: null, next: null });

          // Fetch related articles
          const relRes = await api.getRelatedPosts(res.data._id);
          if (relRes.success) {
            setRelatedPosts(relRes.data);
          }
        }
      } catch (err) {
        console.error('Error fetching article:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [slug]);

  const handleCopyCode = () => {
    const codeText = `class DistributedInferenceEngine:\n    """Manages dynamic KV cache allocation and fallback channels."""\n    def __init__(self, cluster_topology: ClusterConfig):\n        self.topology = cluster_topology\n        self.paged_allocator = PagedBlockManager(\n            block_size=16, \n            watermark_ratio=0.88\n        )\n        self.circuit_breaker = AdaptiveBackoffGate(max_p99_ms=450)\n\n    async def route_inference(self, prompt_token_ids: List[int]) -> AsyncIterator:\n        block_table = await self.paged_allocator.reserve_slot(prompt_token_ids)\n        if self.circuit_breaker.is_saturated():\n            return await self.invoke_hedged_local_fallback(prompt_token_ids)\n        return self.stream_continuous_batch(block_table)`;
    navigator.clipboard?.writeText(codeText);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  if (loading) {
    return (
      <div className="w-full min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h2 className="font-headline-lg text-headline-lg text-editorial-navy mb-4 font-semibold">Article Not Found</h2>
        <p className="font-body-ui text-body-ui text-on-surface-variant mb-6">
          The requested technical publication could not be retrieved.
        </p>
        <Link to="/blogs" className="px-5 py-2.5 bg-primary text-on-primary rounded-lg font-label-md text-label-md font-medium">
          Browse Technical Archive
        </Link>
      </div>
    );
  }

  const author = post.author || {};
  const category = post.category || {};

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Recently';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="w-full bg-surface">
      {/* Top Sticky Reading Progress Bar */}
      <ReadingProgressBar />

      {/* Breadcrumbs & Meta Sub-header */}
      <section className="w-full bg-cms-surface-subtle py-4 shadow-sm border-b border-crisp/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-label-md text-label-md text-on-surface-variant">
            <Link to="/" className="hover:text-primary transition-colors flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">home</span>
              <span>Home</span>
            </Link>
            <span className="text-outline-variant">/</span>
            <Link to={`/category/${category.slug || 'ai-systems'}`} className="hover:text-primary transition-colors text-secondary font-body-ui-medium font-medium">
              {category.name || 'Artificial Intelligence'}
            </Link>
            <span className="text-outline-variant">/</span>
            <span className="text-on-surface truncate max-w-[240px] sm:max-w-md font-body-ui-medium font-medium">
              {post.title}
            </span>
          </nav>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container/40 text-on-secondary-container font-label-sm text-label-sm font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>
              Peer-Reviewed Architecture
            </span>
            <span className="text-outline-variant">|</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">timer</span>
              {post.readingTime || '8 min read'}
            </span>
          </div>
        </div>
      </section>

      {/* Editorial Article Header */}
      <header className="w-full max-w-7xl mx-auto px-6 lg:px-12 pt-10 pb-12">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-surface-container-high text-primary font-label-md text-label-md mb-6 tracking-wide uppercase font-semibold">
            <span className="material-symbols-outlined text-sm">neurology</span>
            {category.name || 'Systems & Cognitive Scaling'}
          </div>

          <h1 className="font-display-hero text-display-hero text-editorial-navy tracking-tight mb-6 font-semibold leading-tight">
            {post.title}
          </h1>

          <p className="font-body-editorial-lead text-body-editorial-lead text-on-surface-variant mb-8 leading-relaxed">
            {post.excerpt}
          </p>

          {/* Author Metadata Strip */}
          <div className="flex flex-wrap items-center justify-between gap-6 py-6 border-b border-t border-crisp/80">
            <div className="flex items-center gap-4">
              <img
                className="w-14 h-14 rounded-full object-cover shadow-sm ring-2 ring-primary/20 border border-crisp"
                src={author.avatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCInkdeAwmPtyQdFFTdQfro3uB_tPYOuRGZ7n7u9eYMsFRD9PYeQzTSxjggZ-SqswYmIFJnUQrfcTXE5jjVKZ94pyJvTL8MeakSILxivK9HveDjryHLyvnbmpDpNRFGYFSt6QGCxscNUmt8xT2il0Txl147Nt5cxBbqBuRwsUmuRnRmtR9VnzDsn_m40ubkdQshpzotEVEOslwt15PtFDjIxtAyBQappH5xrcP1G7U'}
                alt={author.name}
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-headline-sm text-headline-sm text-on-surface font-semibold">{author.name}</span>
                  <span className="material-symbols-outlined text-primary text-base" title="Verified Contributor">verified</span>
                </div>
                <p className="font-body-ui text-body-ui text-on-surface-variant">{author.role}, {author.company}</p>
              </div>
            </div>

            <div className="flex items-center gap-6 font-label-md text-label-md text-on-surface-variant">
              <div>
                <span className="block text-outline uppercase tracking-wider text-[10px] font-semibold">Published</span>
                <time className="text-on-surface font-body-ui-medium font-medium">{formatDate(post.publishedAt)}</time>
              </div>
              <div className="w-px h-8 bg-surface-container-high"></div>
              <div>
                <span className="block text-outline uppercase tracking-wider text-[10px] font-semibold">Status</span>
                <span className="inline-flex items-center gap-1 text-status-success font-body-ui-medium font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-status-success"></span> Production Verified
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Editorial Reading Matrix (12-Col with Sticky Sidebars) */}
      <main className="w-full max-w-7xl mx-auto px-6 lg:px-12 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
          
          {/* Left Sticky Reader Controls */}
          <SocialShareBar
            title={post.title}
            onToggleFontSize={(isLarge) => setLargeFont(isLarge)}
          />

          {/* Central Reading Column (8 cols ~ 720px) */}
          <article className="col-span-1 lg:col-span-8 space-y-10" id="article-body">
            
            {/* Hero Infographic / Schematic Feature */}
            <figure className="rounded-xl overflow-hidden shadow-md bg-surface-container-lowest border border-crisp/60 group">
              <div className="relative overflow-hidden aspect-[16/9]">
                <img
                  className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-700 ease-out"
                  src={post.featuredImage}
                  alt={post.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-editorial-navy/80 via-editorial-navy/10 to-transparent flex items-end p-6">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-surface/90 backdrop-blur-md text-on-surface font-label-md text-label-md font-medium">
                    <span className="material-symbols-outlined text-sm text-primary">hub</span>
                    Figure 1.0: Canonical Systems Architecture Fabric (v3.4-alpha)
                  </span>
                </div>
              </div>
              <figcaption className="p-4 bg-cms-surface-subtle font-body-ui text-body-ui text-on-surface-variant flex items-center justify-between text-sm border-t border-crisp/40">
                <span>{post.featuredImageCaption || 'High-concurrency model gateway with preemptive KV-cache replication and hardware accelerator autoscaling.'}</span>
                <span className="font-code-inline text-code-inline text-outline">arch-spec-2026.svg</span>
              </figcaption>
            </figure>

            {/* Article Content Render */}
            <div
              className={`space-y-6 ${largeFont ? 'text-lg leading-relaxed' : 'text-base leading-loose'}`}
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Interactive Code Snippet Block */}
            <section className="space-y-4 pt-4" id="kv-cache-optimization">
              <div className="rounded-xl overflow-hidden shadow-md bg-editorial-navy border border-crisp/20">
                <div className="flex items-center justify-between px-4 py-3 bg-surface-container-highest/20 border-b border-crisp/10">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-status-danger inline-block"></span>
                    <span className="w-3 h-3 rounded-full bg-secondary-fixed inline-block"></span>
                    <span className="w-3 h-3 rounded-full bg-status-success inline-block"></span>
                    <span className="ml-2 font-code-inline text-code-inline text-on-primary-container text-xs">
                      orchestrator_router.py
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-label-sm font-label-sm transition-colors ${
                      copiedCode
                        ? 'bg-status-success text-on-primary'
                        : 'bg-surface-container-highest/40 hover:bg-surface-container-highest text-on-primary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-xs">
                      {copiedCode ? 'done' : 'content_copy'}
                    </span>
                    <span>{copiedCode ? 'Copied!' : 'Copy Code'}</span>
                  </button>
                </div>
                <pre className="p-5 font-code-inline text-code-inline text-primary-fixed overflow-x-auto leading-relaxed text-sm">
                  <code>{`class DistributedInferenceEngine:
    """Manages dynamic KV cache allocation and fallback channels."""
    def __init__(self, cluster_topology: ClusterConfig):
        self.topology = cluster_topology
        self.paged_allocator = PagedBlockManager(
            block_size=16, 
            watermark_ratio=0.88
        )
        self.circuit_breaker = AdaptiveBackoffGate(max_p99_ms=450)

    async def route_inference(self, prompt_token_ids: List[int]) -> AsyncIterator:
        block_table = await self.paged_allocator.reserve_slot(prompt_token_ids)
        if self.circuit_breaker.is_saturated():
            return await self.invoke_hedged_local_fallback(prompt_token_ids)
        
        return self.stream_continuous_batch(block_table)`}</code>
                </pre>
              </div>
            </section>

            {/* Structured Empirical Comparison Table */}
            <section className="space-y-4 pt-4" id="latency-benchmarks">
              <div className="flex items-center gap-3">
                <span className="font-code-inline text-code-inline px-2 py-0.5 rounded bg-surface-container text-primary font-bold">
                  02
                </span>
                <h2 className="font-headline-md text-headline-md text-editorial-navy font-semibold">
                  Empirical Serving Paradigms
                </h2>
              </div>
              <p className="font-body-editorial text-body-editorial text-on-surface leading-loose">
                To determine optimal serving software stacks for high-throughput enterprise workloads, we evaluated latency, concurrency scalability, and resource saturation under standardized benchmarks:
              </p>

              <div className="overflow-x-auto rounded-xl shadow-sm bg-surface-container-lowest border border-crisp/70">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-cms-surface-subtle border-b border-crisp text-xs">
                      <th className="py-3.5 px-4 font-label-md text-label-md text-editorial-navy uppercase font-semibold">Architecture Framework</th>
                      <th className="py-3.5 px-4 font-label-md text-label-md text-editorial-navy uppercase font-semibold">Time-To-First-Token</th>
                      <th className="py-3.5 px-4 font-label-md text-label-md text-editorial-navy uppercase font-semibold">Inter-Token Latency</th>
                      <th className="py-3.5 px-4 font-label-md text-label-md text-editorial-navy uppercase font-semibold">Max Concurrency</th>
                      <th className="py-3.5 px-4 font-label-md text-label-md text-editorial-navy uppercase font-semibold">Efficiency Score</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-crisp font-body-ui text-body-ui text-sm">
                    <tr className="hover:bg-surface-container-low transition-colors">
                      <td className="py-3 px-4 font-body-ui-medium text-editorial-navy flex items-center gap-2 font-medium">
                        <span className="w-2 h-2 rounded-full bg-status-success"></span>
                        vLLM + PagedAttention
                      </td>
                      <td className="py-3 px-4 text-on-surface-variant font-code-inline text-code-inline">142 ms</td>
                      <td className="py-3 px-4 text-on-surface-variant font-code-inline text-code-inline">12.4 ms/tok</td>
                      <td className="py-3 px-4 text-on-surface">256 concurrent</td>
                      <td className="py-3 px-4">
                        <span className="inline-flex px-2 py-0.5 rounded bg-secondary-container/50 text-on-secondary-container font-label-sm text-label-sm font-semibold">9.4 / 10</span>
                      </td>
                    </tr>
                    <tr className="hover:bg-surface-container-low transition-colors">
                      <td className="py-3 px-4 font-body-ui-medium text-editorial-navy flex items-center gap-2 font-medium">
                        <span className="w-2 h-2 rounded-full bg-primary"></span>
                        TGI (Text Generation Inf.)
                      </td>
                      <td className="py-3 px-4 text-on-surface-variant font-code-inline text-code-inline">188 ms</td>
                      <td className="py-3 px-4 text-on-surface-variant font-code-inline text-code-inline">15.1 ms/tok</td>
                      <td className="py-3 px-4 text-on-surface">192 concurrent</td>
                      <td className="py-3 px-4">
                        <span className="inline-flex px-2 py-0.5 rounded bg-surface-container text-primary font-label-sm text-label-sm font-semibold">8.7 / 10</span>
                      </td>
                    </tr>
                    <tr className="hover:bg-surface-container-low transition-colors">
                      <td className="py-3 px-4 font-body-ui-medium text-editorial-navy flex items-center gap-2 font-medium">
                        <span className="w-2 h-2 rounded-full bg-outline"></span>
                        TensorRT-LLM (Optimized)
                      </td>
                      <td className="py-3 px-4 text-on-surface-variant font-code-inline text-code-inline">98 ms</td>
                      <td className="py-3 px-4 text-on-surface-variant font-code-inline text-code-inline">9.8 ms/tok</td>
                      <td className="py-3 px-4 text-on-surface">320 concurrent</td>
                      <td className="py-3 px-4">
                        <span className="inline-flex px-2 py-0.5 rounded bg-secondary-container/50 text-on-secondary-container font-label-sm text-label-sm font-semibold">9.8 / 10</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Operational Resilience Checklist */}
            <section className="space-y-4 pt-4" id="resilience-fallbacks">
              <div className="flex items-center gap-3">
                <span className="font-code-inline text-code-inline px-2 py-0.5 rounded bg-surface-container text-primary font-bold">
                  03
                </span>
                <h2 className="font-headline-md text-headline-md text-editorial-navy font-semibold">
                  Production Fallback Checklist
                </h2>
              </div>
              <p className="font-body-editorial text-body-editorial text-on-surface leading-loose">
                High availability in systems architecture requires structured failure isolation rather than binary failures:
              </p>
              <ul className="space-y-3 font-body-editorial text-body-editorial text-on-surface">
                <li className="flex items-start gap-3 p-3.5 rounded-lg bg-surface-container-lowest shadow-sm border border-crisp/60">
                  <span className="material-symbols-outlined text-status-success mt-0.5 shrink-0">check_circle</span>
                  <div>
                    <strong className="font-headline-sm text-headline-sm text-editorial-navy block mb-0.5 font-semibold">
                      Tiered Quantization Hot-Swapping
                    </strong>
                    Deploy smaller FP8/AWQ fallback checkpoints to take secondary queue traffic whenever GPU high-watermark memory exceeds 92%.
                  </div>
                </li>
                <li className="flex items-start gap-3 p-3.5 rounded-lg bg-surface-container-lowest shadow-sm border border-crisp/60">
                  <span className="material-symbols-outlined text-status-success mt-0.5 shrink-0">check_circle</span>
                  <div>
                    <strong className="font-headline-sm text-headline-sm text-editorial-navy block mb-0.5 font-semibold">
                      Stateless Streaming Session Re-routing
                    </strong>
                    Implement distributed Redis token counters ensuring that interrupted SSE reconnect seamlessly with zero prompt token re-computation.
                  </div>
                </li>
              </ul>
            </section>

            {/* Topic Taxonomy Tags */}
            <div className="pt-6 border-t border-crisp flex flex-wrap items-center gap-2">
              <span className="font-label-md text-label-md text-outline uppercase tracking-wider mr-2 font-semibold">
                Taxonomy:
              </span>
              <span className="px-3 py-1 rounded bg-surface-container text-primary font-label-md text-label-md">
                {category.name || 'Enterprise AI'}
              </span>
              <span className="px-3 py-1 rounded bg-surface-container text-primary font-label-md text-label-md">
                Cloud Architecture
              </span>
              <span className="px-3 py-1 rounded bg-surface-container text-primary font-label-md text-label-md">
                Distributed Computing
              </span>
            </div>

            {/* Comprehensive Author Bio Box */}
            <div className="p-8 rounded-xl bg-surface-container-lowest shadow-md border border-crisp/80">
              <div className="flex flex-col sm:flex-row items-start gap-6">
                <img
                  className="w-20 h-20 rounded-full object-cover shrink-0 ring-4 ring-surface-container border border-crisp"
                  src={author.avatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvzBrTIWQMVwLaHJKoGvMIF73pqA1JfjYGiwZqMhe4-xbV68h5xwbdO2gfVcWdX0Jwt5Y8lOVJ2lmOvNTeU22rdkWdQfgslFtvuwX3WeiC5B_IgorAlO7jbqFnfDGdplXmF5U6PaU-DX4006c3I0M8MUKUVk-gQycqrY5J2gA8VogQPemtrUpzZG5T01TpjoUjPFTSIvCnDz9kZS_Fn5mgHrgqyi_63X3TSmTtNh4'}
                  alt={author.name}
                />
                <div className="space-y-3 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-headline-sm text-headline-sm text-editorial-navy font-semibold">{author.name}</h3>
                      <p className="font-label-md text-label-md text-secondary font-body-ui-medium font-medium">{author.role}, {author.company}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAuthorFollowed(!authorFollowed)}
                      className="px-4 py-1.5 rounded-lg bg-primary hover:bg-editorial-navy text-on-primary font-label-md text-label-md transition-colors shadow-sm inline-flex items-center gap-1.5 font-medium"
                    >
                      <span className="material-symbols-outlined text-sm">
                        {authorFollowed ? 'done' : 'add'}
                      </span>
                      <span>{authorFollowed ? 'Following' : 'Follow Author'}</span>
                    </button>
                  </div>
                  <p className="font-body-ui text-body-ui text-on-surface-variant leading-relaxed">
                    {author.bio || 'Specializes in distributed matrix decomposition, tensor parallelism scaling, and multi-tenant cognitive pipelines.'}
                  </p>
                  <div className="flex items-center gap-4 pt-1 text-on-surface-variant font-label-sm text-label-sm">
                    {author.website && (
                      <a href={author.website} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-base">public</span>
                        {author.website.replace('https://', '')}
                      </a>
                    )}
                    <span className="text-outline-variant">•</span>
                    <span className="text-outline">{author.paperCount || 36} Published Papers</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Next / Previous Article Navigation Matrix */}
            <nav aria-label="Article navigation" className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
              {navigation.previous ? (
                <Link
                  to={`/article/${navigation.previous.slug}`}
                  className="group p-6 rounded-xl bg-surface-container-lowest border border-crisp hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 text-outline font-label-sm text-label-sm uppercase tracking-wider mb-2 font-semibold">
                      <span className="material-symbols-outlined text-base group-hover:-translate-x-1 transition-transform">arrow_back</span>
                      Previous Dispatch
                    </div>
                    <h4 className="font-headline-sm text-headline-sm text-editorial-navy group-hover:text-primary transition-colors line-clamp-2 font-semibold">
                      {navigation.previous.title}
                    </h4>
                  </div>
                  <div className="mt-4 pt-3 border-t border-crisp/60 flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant">
                    <span>{navigation.previous.category?.name || 'Architecture'}</span>
                    <span>{navigation.previous.readingTime || '6 min read'}</span>
                  </div>
                </Link>
              ) : <div />}

              {navigation.next && (
                <Link
                  to={`/article/${navigation.next.slug}`}
                  className="group p-6 rounded-xl bg-surface-container-lowest border border-crisp hover:shadow-md transition-all flex flex-col justify-between text-right md:text-left"
                >
                  <div>
                    <div className="flex items-center justify-end md:justify-start gap-2 text-outline font-label-sm text-label-sm uppercase tracking-wider mb-2 font-semibold">
                      <span>Next Dispatch</span>
                      <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">arrow_forward</span>
                    </div>
                    <h4 className="font-headline-sm text-headline-sm text-editorial-navy group-hover:text-primary transition-colors line-clamp-2 font-semibold">
                      {navigation.next.title}
                    </h4>
                  </div>
                  <div className="mt-4 pt-3 border-t border-crisp/60 flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant">
                    <span>{navigation.next.category?.name || 'Systems'}</span>
                    <span>{navigation.next.readingTime || '8 min read'}</span>
                  </div>
                </Link>
              )}
            </nav>

          </article>

          {/* Right Sticky Table of Contents Sidebar */}
          <TableOfContents />

        </div>
      </main>

      {/* Related Articles 3-Card Discovery Grid */}
      {relatedPosts.length > 0 && (
        <section className="w-full bg-cms-surface-subtle py-16 border-t border-crisp">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
              <div>
                <span className="font-label-md text-label-md uppercase tracking-wider text-secondary font-semibold">
                  Keep Reading
                </span>
                <h2 className="font-headline-lg text-headline-lg text-editorial-navy mt-1 font-semibold">
                  Recommended Enterprise Insights
                </h2>
              </div>
              <Link
                to="/blogs"
                className="font-body-ui-medium text-body-ui-medium text-primary hover:text-editorial-navy transition-colors inline-flex items-center gap-1 font-medium"
              >
                <span>Explore Technical Archive</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((rel) => (
                <ArticleCard key={rel._id} post={rel} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
