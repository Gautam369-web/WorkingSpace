// Jab slow-demo/page.js server par wait kar raha hota hai,
// Next.js automatically ye loading.js file screen par dikhata hai!
export default function LoadingSlowDemo() {
  return (
    <div className="rounded-xl border border-blue-200 bg-white p-6 space-y-4 animate-pulse">
      <div className="h-4 w-40 rounded bg-blue-200" />
      <div className="h-7 w-72 rounded bg-slate-200" />
      <div className="space-y-2">
        <div className="h-4 w-full rounded bg-slate-100" />
        <div className="h-4 w-5/6 rounded bg-slate-100" />
      </div>
      <p className="text-sm font-medium text-blue-600">
        Loading UI active (`loading.js`) — Server se data stream ho raha hai...
      </p>
    </div>
  );
}
