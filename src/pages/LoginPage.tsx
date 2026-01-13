// src/pages/SignInPage.tsx
import { useEffect, useState } from 'react';
import api from '../api/client';
import { useUser, type UserProfile } from '../context/UserContext';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '../components/ui/card';
import { Avatar, AvatarFallback } from '../components/ui/avatar';

interface UserWithProfile {
  id: string;
  email: string;
  profile: UserProfile;
}

const LoginPage = () => {
  const { setCurrentUser } = useUser();
  const [users, setUsers] = useState<UserWithProfile[]>([]);

  useEffect(() => {
    api.get('/users').then((res) => setUsers(res.data));
  }, []);

  const initials = (name: string) =>
    name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

  const handleSelect = (p: UserProfile) => {
    setCurrentUser(p);
  };

  return (
    <div className='flex min-h-screen flex-col items-center justify-center'>
      {/* “Logo” top */}
      <button className='mb-6 rounded bg-sky-700 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white'>
        Velion DKN
      </button>

      <Card className='w-full max-w-md border-slate-900 border-4'>
        <CardHeader className='items-center text-center'>
          <CardTitle className='text-base'>Choose an account</CardTitle>
          <p className='mt-1 text-xs'>
            to sign in to the Velion Digital Knowledge Network
          </p>
        </CardHeader>
        <CardContent className='space-y-2'>
          {users.map((u) => (
            <button
              key={u.id}
              className='flex w-full items-center justify-between rounded-lg px-2 py-2 hover:bg-slate-200 cursor-pointer'
              onClick={() => handleSelect(u.profile)}
            >
              <div className='flex items-center gap-3'>
                <Avatar className='h-8 w-8'>
                  <AvatarFallback className='bg-sky-600 text-xs text-white'>
                    {initials(u.profile.name)}
                  </AvatarFallback>
                </Avatar>
                <div className='flex flex-col items-start'>
                  <span className='text-sm font-medium'>{u.profile.name}</span>
                  <span className='text-xs'>{u.email}</span>
                  <span className='text-xs text-slate-500'>
                    {u.profile.role} · {u.profile.region}
                  </span>
                </div>
              </div>
              {/* no X icon here */}
            </button>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginPage;
