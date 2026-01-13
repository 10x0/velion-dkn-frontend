import { useEffect, useState } from 'react';
import api from '../api/client';
import { useUser } from '../context/UserContext';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

interface AuditItem {
  id: string;
  assetId: string;
  assetTitle: string;
  sector: string;
  region: string;
  reason?: string;
  decision: 'Pending' | 'Approved' | 'Rejected';
}

const GovernancePage = () => {
  const { currentUser } = useUser();
  const [items, setItems] = useState<AuditItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPending = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get<AuditItem[]>('/governance/pending');
      setItems(res.data);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setError(err?.message || 'Failed to fetch pending items');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPending();
  }, []);

  const decide = async (id: string, decision: 'Approved' | 'Rejected') => {
    if (!currentUser) return;
    await api.post(`/governance/${id}/decide`, {
      decision,
      decisionByUserId: currentUser.userId,
      notes:
        decision === 'Approved'
          ? 'Content compliant'
          : 'Not compliant / duplicate',
    });
    await fetchPending();
  };

  if (!currentUser) return null;

  return (
    <div className='space-y-4'>
      <h1 className='text-lg font-semibold'>Governance Audit Queue</h1>
      {error && <p className='text-sm text-red-400'>Error: {error}</p>}
      {loading && <p className='text-sm text-slate-400'>Loading…</p>}
      {!loading && !error && items.length === 0 && (
        <p className='text-sm text-slate-400'>No pending items.</p>
      )}
      <div className='space-y-3'>
        {items.map((i) => (
          <Card key={i.id} className='border-slate-900 border-4'>
            <CardHeader className='flex flex-row items-center justify-between pb-2'>
              <div>
                <CardTitle className='text-md font-semibold'>
                  {i.assetTitle}
                </CardTitle>
                <p className='text-sm font-semibold text-slate-400'>
                  {i.sector} · {i.region}
                </p>
                {i.reason && (
                  <p className='mt-1 text-xs font-medium text-slate-500'>
                    Flagged because: {i.reason}
                  </p>
                )}
              </div>
              <Badge className='text-[10px]'>{i.decision}</Badge>
            </CardHeader>
            <CardContent className='flex gap-2 pt-0'>
              <Button
                size='sm'
                variant='outline'
                className='border-2 border-emerald-700 text-emerald-700 hover:bg-emerald-700 hover:text-white'
                onClick={() => decide(i.id, 'Approved')}
              >
                Approve
              </Button>
              <Button
                size='sm'
                variant='outline'
                className='border-2 border-rose-700 text-rose-700 hover:bg-rose-700 hover:text-white'
                onClick={() => decide(i.id, 'Rejected')}
              >
                Reject
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default GovernancePage;
