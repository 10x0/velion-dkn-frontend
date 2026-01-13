// src/components/Navbar.tsx
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

const navItems = [
  { label: 'Search', path: '/search' },
  { label: 'Upload', path: '/upload' },
  { label: 'Leaderboard', path: '/leaderboard' },
  { label: 'Governance', path: '/governance' },
];

export const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, setCurrentUser } = useUser();

  const handleLogoClick = () => {
    navigate('/search');
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    navigate('/');
  };

  const initials = (name: string) =>
    name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

  return (
    <header className='border-b'>
      <div className='mx-auto flex max-w-6xl items-center justify-between px-4 py-3'>
        <div className='flex items-center gap-6'>
          <button
            onClick={handleLogoClick}
            className='rounded bg-sky-700 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white hover:bg-sky-600'
          >
            Velion DKN
          </button>

          <nav className='flex gap-5 text-sm font-medium'>
            {navItems.map((item) => {
              const active = location.pathname === item.path;
              return (
                <div key={item.path} className='flex flex-col items-center'>
                  <Link
                    to={item.path}
                    className={
                      'transition-colors hover:text-sky-500' +
                      (active ? ' text-sky-900' : '')
                    }
                  >
                    {item.label}
                  </Link>
                  <div
                    className={
                      'mt-1 h-1 w-1 rounded-full transition-opacity' +
                      (active ? ' bg-sky-900 opacity-100' : ' opacity-0')
                    }
                  />
                </div>
              );
            })}
          </nav>
        </div>

        <div>
          {currentUser && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant='ghost'
                  className='flex items-center gap-2 px-2 py-1 text-xs'
                >
                  <Avatar className='h-7 w-7'>
                    <AvatarFallback className='bg-sky-600 text-[10px] text-white'>
                      {initials(currentUser.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className='flex flex-col items-start'>
                    <span>{currentUser.name}</span>
                    <span className='text-[10px] text-slate-600'>
                      {currentUser.role} · {currentUser.region}
                    </span>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align='end' className='w-40 text-xs'>
                <DropdownMenuItem
                  onClick={handleSignOut}
                  className='cursor-pointer'
                >
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </header>
  );
};
