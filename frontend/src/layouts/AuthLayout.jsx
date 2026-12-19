import { Outlet } from 'react-router-dom';
import { Zap } from 'lucide-react';

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <div className="mb-6 flex items-center gap-2.5">
        <div className="brand-gradient flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-lg shadow-[#00c996]/25">
          <Zap className="h-5 w-5" />
        </div>
        <span className="text-2xl font-bold tracking-tight text-white">
          Task<span className="text-[#00c996]">Flow</span>
        </span>
      </div>

      <main className="glass-card w-full max-w-md rounded-2xl p-6 sm:p-8">
        <Outlet />
      </main>
    </div>
  );
}
