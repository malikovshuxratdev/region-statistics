import { Skeleton } from '@/shared/ui'

export function DashboardSkeleton() {
  return (
    <div aria-busy="true" className="flex flex-col gap-8 pt-10">
      <Skeleton className="h-4 w-48" />
      <Skeleton className="h-12 w-full max-w-2xl" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-32" />
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_380px]">
        <Skeleton className="h-[460px]" />
        <Skeleton className="h-[460px]" />
      </div>
    </div>
  )
}
