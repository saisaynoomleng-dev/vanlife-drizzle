import Link from 'next/link';
import BrandLogo from './BrandLogo';
import { SignedIn, UserButton, SignedOut, SignInButton } from '@clerk/nextjs';

const MainNavLink = [
  { name: 'Home', url: '/' },
  { name: 'About', url: '/about' },
  { name: 'Vans', url: '/vans' },
  { name: 'Dashboard', url: '/dashboard' },
];

const Header = () => {
  return (
    <header className="flex justify-between gap-16 py-5 px-8 items-center">
      <Link href="/">
        <BrandLogo />
      </Link>

      <nav className="flex justify-around items-center gap-3">
        {MainNavLink.map((link) => (
          <Link href={link.url} key={link.url} className="">
            {link.name}
          </Link>
        ))}
        <SignedIn>
          <UserButton />
        </SignedIn>
        <SignedOut>
          <SignInButton>Login</SignInButton>
        </SignedOut>
      </nav>
    </header>
  );
};

export default Header;
