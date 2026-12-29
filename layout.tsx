import type { Metadata } from 'next';
import './style.css';
export const metadata: Metadata = { title: 'MEXITALIA | Mexican × Italian Kitchen', description: 'Explore the MEXITALIA menu and order at your table.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
