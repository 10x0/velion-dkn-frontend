// src/pages/LeaderboardPage.tsx
import { useEffect, useState } from 'react';
import api from '../api/client';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import { useUser } from '../context/UserContext';

interface LeaderboardRow {
  userId: string;
  name: string;
  role: string;
  region: string;
  points: number;
}

const LeaderboardPage = () => {
  const [rows, setRows] = useState<LeaderboardRow[]>([]);
  const { currentUser } = useUser();

  useEffect(() => {
    api.get('/leaderboard').then((res) => setRows(res.data));
  }, []);

  return (
    <>
      <h1 className='mb-4 text-xl font-bold'>Knowledge Leaderboard</h1>
      <Table className='border-4 border-slate-800 text-sm'>
        <TableHeader>
          <TableRow className='border-slate-800'>
            <TableHead className='w-12 text-center'>#</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Region</TableHead>
            <TableHead className='text-right'>Points</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r, index) => {
            const isCurrent = currentUser?.userId === r.userId;
            return (
              <TableRow
                key={r.userId}
                className={
                  'border-slate-800' + (isCurrent ? ' bg-sky-900/40' : '')
                }
              >
                <TableCell className='text-center'>{index + 1}</TableCell>
                <TableCell>{r.name}</TableCell>
                <TableCell>{r.role}</TableCell>
                <TableCell>{r.region}</TableCell>
                <TableCell className='text-right font-semibold'>
                  {r.points}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </>
  );
};

export default LeaderboardPage;
