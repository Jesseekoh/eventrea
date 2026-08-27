import { AuthSlideshow } from "./auth-slideshow";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] lg:w-[1000px] lg:h-[1000px] bg-blue-500/30 rounded-full blur-[120px] animate-blob mix-blend-screen" />
        <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] lg:w-[1000px] lg:h-[1000px] bg-orange-500/30 rounded-full blur-[120px] animate-blob-2 mix-blend-screen" />
        <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] lg:w-[1000px] lg:h-[1000px] bg-indigo-500/20 rounded-full blur-[120px] animate-blob-3 mix-blend-screen" />
      </div>
      <div className="hidden lg:block relative m-4 rounded-2xl overflow-hidden bg-muted/50 backdrop-blur-sm z-20">
        <AuthSlideshow />
      </div>
      <div className="relative flex items-center justify-center px-4 py-12 lg:p-8">
        <div className="relative z-10 w-full">{children}</div>
      </div>
    </div>
  );
}
