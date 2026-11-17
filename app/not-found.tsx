import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-16 sm:px-6 sm:py-24 md:grid-cols-2">
      <div className="max-w-max mx-auto text-center">
        <main className="sm:flex">
          <p className="text-4xl font-extrabold text-sky-600 sm:text-6xl tracking-tight">404</p>
          <div className="sm:ml-6 sm:border-l sm:border-slate-300 sm:pl-6 text-left">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Page Not Found / Хуудас олдсонгүй / ページが見つかりません
            </h1>
            <p className="mt-2 text-base text-slate-600">
              The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>
            <div className="mt-6 flex space-x-3 sm:border-l sm:border-transparent">
              <Link
                href="/"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors"
              >
                Go back home
              </Link>
              <Link
                href="/devices"
                className="inline-flex items-center px-4 py-2 border border-slate-300 text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors"
              >
                Browse Devices
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
