// src/pages/SearchPage.tsx
import { useState } from 'react';
import { useUser } from '../context/UserContext';
import api from '../api/client';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '../components/ui/card';
import { Badge } from '../components/ui/badge';

interface Asset {
  reasons: string[];
  id: string;
  title: string;
  tags: string[];
  region: string;
  status: string;
  contentSummary: string;
  metadata: {
    projectId: string;
    clientName: string;
    sector: string;
    region: string;
  };
}

interface SearchResponse {
  query: string;
  userId: string;
  results: Asset[];
}

const SearchPage = () => {
  const { currentUser } = useUser();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState(false);

  if (!currentUser) return null;

  const onSearch = async () => {
    if (!query.trim()) return;
    setTouched(true);
    setLoading(true);
    try {
      const res = await api.get<SearchResponse>('/search', {
        params: { q: query, userId: currentUser.userId },
      });
      setResults(res.data.results || (res.data as unknown as Asset[]));
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <div className='space-y-5'>
      <Card className='border-slate-800 border-4'>
        <CardHeader>
          <CardTitle className='text-base'>
            Search Knowledge Repository
          </CardTitle>
          <CardDescription className='text-xs text-slate-700'>
            Enter a topic, sector, or keyword to find relevant documents and
            templates personalised to your region and expertise.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className='flex gap-3'>
            <Input
              className='border-slate-700 focus-visible:ring-slate-900 focus-visible:ring-2'
              placeholder='e.g. Smart Manufacturing, Renewable Energy Logistics'
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <Button onClick={onSearch} disabled={loading || !query.trim()}>
              {loading ? 'Searching...' : 'Search'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {results.length > 0 && (
        <div className='space-y-3'>
          <h2 className='font-semibold'>Search Reults:</h2>
          {results.map((asset) => (
            <Card
              key={asset.id}
              className='border-slate-900 border-2 hover:bg-slate-100 cursor-pointer transition-colors'
            >
              <CardHeader className='pb-2'>
                {asset.reasons && asset.reasons.length > 0 && (
                  <p className='mt-1 text-[11px] text-slate-700'>
                    Personalised because: {asset.reasons.join('; ')}
                  </p>
                )}
                <div className='flex items-center justify-between'>
                  <div>
                    <CardTitle className='text-lg'>{asset.title}</CardTitle>
                    <p className='mt-1 font-medium text-sm text-slate-700'>
                      {asset.metadata.sector} · {asset.metadata.clientName} ·{' '}
                      {asset.region}
                    </p>
                  </div>
                  <Badge
                    variant='outline'
                    className='border-sky-900 border-2 text-[10px] font-medium text-sky-900'
                  >
                    {asset.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className='pt-0'>
                <p className='text-sm text-slate-700'>{asset.contentSummary}</p>
                <div className='mt-2 flex flex-wrap gap-2'>
                  {asset.tags?.map((tag) => (
                    <Badge
                      key={tag}
                      variant='secondary'
                      className='bg-slate-800 text-[10px] text-slate-200'
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Empty state */}
      {touched && !loading && results.length === 0 && query.trim() && (
        <p className='text-sm text-slate-400'>
          No results found for “{query}”. Try keywords like “Renewable” or
          “Smart”.
        </p>
      )}
    </div>
  );
};

export default SearchPage;
