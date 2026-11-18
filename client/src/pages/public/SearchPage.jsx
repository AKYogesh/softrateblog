import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { api } from '../../services/api';
import ArticleCard from '../../components/public/ArticleCard';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [inputVal, setInputVal] = useState(query);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setInputVal(query);
    const doSearch = async () => {
      setLoading(true);
      try {
        const res = await api.getPosts({ search: query, limit: 12 });
        if (res.success) {
          setPosts(res.data);
          setTotal(res.total);
        }
      } catch (err) {
        console.error('Search error:', err);
      } finally {
        setLoading(false);
      }
    };

    doSearch();
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearchParams(inputVal.trim() ? { q: inputVal.trim() } : {});
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
      <div className="max-w-3xl mb-10">
        <h1 className="font-headline-lg text-headline-lg text-editorial-navy mb-2 font-semibold">
          Search Technical Publications
        </h1>
        <p className="font-body-ui text-body-ui text-on-surface-variant mb-6">
          Query systems teardowns, CVEs, model benchmarks, and distributed infrastructure documentation.
        </p>

        <form onSubmit={handleSubmit} className="relative flex gap-3">
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-lg pointer-events-none">
              search
            </span>
            <input
              type="text"
              className="w-full bg-surface-container-lowest pl-10 pr-4 py-3 rounded-xl border border-crisp shadow-sm text-body-ui text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Search by topic, keyword, or author..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-primary text-on-primary rounded-xl font-label-md text-label-md font-medium hover:bg-editorial-navy transition-colors shrink-0 shadow-sm"
          >
            Search
          </button>
        </form>
      </div>

      <div className="pb-4 mb-8 border-b border-crisp flex items-center justify-between">
        <p className="font-label-md text-label-md text-outline">
          {query ? (
            <>
              Found <span className="font-semibold text-on-surface">{total}</span> publications matching <span className="text-primary font-medium">"{query}"</span>
            </>
          ) : (
            <>Showing all verified technical publications ({total})</>
          )}
        </p>
      </div>

      {loading ? (
        <div className="py-20 flex justify-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : posts.length === 0 ? (
        <div className="p-12 text-center bg-surface-container-lowest rounded-xl border border-crisp">
          <span className="material-symbols-outlined text-5xl text-outline mb-3">manage_search</span>
          <h3 className="font-headline-sm text-headline-sm text-editorial-navy mb-2 font-semibold">No Publications Matched</h3>
          <p className="font-body-ui text-body-ui text-on-surface-variant max-w-md mx-auto mb-6">
            We couldn't find any architectural papers matching your search term. Try searching for "LLM", "eBPF", "memory", or "Zero-Trust".
          </p>
          <Link to="/blogs" className="px-4 py-2 bg-primary text-on-primary rounded-lg font-label-md text-label-md font-medium">
            Browse All Articles
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <ArticleCard key={post._id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
