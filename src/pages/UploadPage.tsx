import { useState } from 'react';
import api from '../api/client';
import { useUser } from '../context/UserContext';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Button } from '../components/ui/button';
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from '../components/ui/select';
import { Badge } from '../components/ui/badge';

interface UploadResponse {
  asset: {
    id: string;
    title: string;
    status: string;
    region: string;
    category: string;
  };
  similarity?: number;
  blocked: boolean;
  pointsAwarded: number;
  uploadsInLast24h: number;
  message?: string;
}

const UploadPage = () => {
  const { currentUser } = useUser();
  const [form, setForm] = useState({
    title: '',
    type: 'Document',
    tags: '',
    region: 'EU',
    category: 'Standard',
    projectId: '',
    clientName: '',
    sector: '',
    metadataRegion: 'EU',
    contentSummary: '',
  });
  const [response, setResponse] = useState<UploadResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!currentUser) return null;

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = async () => {
    setLoading(true);
    setError(null);
    setResponse(null);
    try {
      const payload = {
        title: form.title,
        type: form.type as 'Document' | 'Template',
        tags: form.tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        region: form.region,
        category: form.category as 'Standard' | 'ClientSensitive',
        metadata: {
          projectId: form.projectId,
          clientName: form.clientName,
          sector: form.sector,
          region: form.metadataRegion,
        },
        contentSummary: form.contentSummary,
        createdByUserId: currentUser.userId,
      };

      const res = await api.post<UploadResponse>('/assets/upload', payload);
      const msg =
        res.data.message ??
        (res.data.blocked
          ? 'Upload flagged for governance due to high similarity.'
          : res.data.pointsAwarded > 0
          ? 'Upload stored and points awarded.'
          : 'Upload stored (gamification cap reached).');

      setResponse({ ...res.data, message: msg });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (e: any) {
      setError(e.response?.data?.error || e.message);
    } finally {
      setLoading(false);
    }
  };

  const disabled =
    !form.title.trim() ||
    !form.projectId.trim() ||
    !form.clientName.trim() ||
    !form.sector.trim() ||
    !form.contentSummary.trim();

  return (
    <div className='space-y-4'>
      <Card className='border-slate-900 border-4'>
        <CardHeader>
          <CardTitle className='text-base'>
            Upload Project Deliverable
          </CardTitle>
          <CardDescription className='text-xs font-medium'>
            Contribute project artefacts to the Digital Knowledge Network.
            Assets will be checked for redundancy and, if needed, sent to
            Governance for review.
          </CardDescription>
        </CardHeader>
        <CardContent className='space-y-4'>
          {/* basic info */}
          <div className='grid gap-3 md:grid-cols-2'>
            <Input
              name='title'
              placeholder='Deliverable title'
              value={form.title}
              onChange={onChange}
              className='border-slate-700 focus-visible:ring-slate-900 focus-visible:ring-2'
            />
            <Select
              value={form.type}
              onValueChange={(v) => setForm((f) => ({ ...f, type: v }))}
            >
              <SelectTrigger className='border-slate-700'>
                <SelectValue placeholder='Type' />
              </SelectTrigger>
              <SelectContent className='border-slate-700'>
                <SelectItem value='Document'>Document</SelectItem>
                <SelectItem value='Template'>Template</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Input
            name='tags'
            placeholder='Tags (comma separated) e.g. Smart Manufacturing, Logistics'
            value={form.tags}
            onChange={onChange}
            className='border-slate-700 focus-visible:ring-slate-900 focus-visible:ring-2'
          />

          <div className='grid gap-3 md:grid-cols-3'>
            <Select
              value={form.region}
              onValueChange={(v) => setForm((f) => ({ ...f, region: v }))}
            >
              <SelectTrigger className='border-slate-700'>
                <SelectValue placeholder='Region' />
              </SelectTrigger>
              <SelectContent className='border-slate-700'>
                <SelectItem value='EU'>EU</SelectItem>
                <SelectItem value='APAC'>APAC</SelectItem>
                <SelectItem value='NA'>NA</SelectItem>
                <SelectItem value='LATAM'>LATAM</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={form.category}
              onValueChange={(v) => setForm((f) => ({ ...f, category: v }))}
            >
              <SelectTrigger className='border-slate-700'>
                <SelectValue placeholder='Category' />
              </SelectTrigger>
              <SelectContent className='border-slate-700'>
                <SelectItem value='Standard'>Standard</SelectItem>
                <SelectItem value='ClientSensitive'>
                  Client Sensitive
                </SelectItem>
              </SelectContent>
            </Select>

            <Input
              name='projectId'
              placeholder='Project ID'
              value={form.projectId}
              onChange={onChange}
              className='border-slate-700 focus-visible:ring-slate-900 focus-visible:ring-2'
            />
          </div>

          <div className='grid gap-3 md:grid-cols-2'>
            <Input
              name='clientName'
              placeholder='Client name'
              value={form.clientName}
              onChange={onChange}
              className='border-slate-700 focus-visible:ring-slate-900 focus-visible:ring-2'
            />
            <Input
              name='sector'
              placeholder='Sector (e.g. Logistics, Renewable Energy)'
              value={form.sector}
              onChange={onChange}
              className='border-slate-700 focus-visible:ring-slate-900 focus-visible:ring-2'
            />
          </div>

          <Textarea
            name='contentSummary'
            rows={4}
            placeholder='Brief description of the deliverable content'
            value={form.contentSummary}
            onChange={onChange}
            className='border-slate-700 focus-visible:ring-slate-900 focus-visible:ring-2'
          />

          <div className='flex justify-end'>
            <Button onClick={onSubmit} disabled={loading || disabled}>
              {loading ? 'Uploading...' : 'Upload'}
            </Button>
          </div>

          {error && <p className='text-sm text-rose-400'>{error}</p>}

          {response && (
            <div className='mt-3 space-y-1 text-sm text-slate-200'>
              <p>{response.message}</p>
              <p className='text-xs text-slate-400'>
                Similarity score:{' '}
                {response.similarity !== undefined
                  ? `${response.similarity.toFixed(1)}%`
                  : 'n/a'}
              </p>
              <p className='text-xs text-slate-400'>
                Uploads in last 24h: {response.uploadsInLast24h} · Points
                awarded: {response.pointsAwarded}
              </p>
              <p className='text-xs text-slate-400'>
                Status:{' '}
                <Badge
                  variant='outline'
                  className='border-sky-500/60 text-[10px]'
                >
                  {response.asset.status}
                </Badge>
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default UploadPage;
