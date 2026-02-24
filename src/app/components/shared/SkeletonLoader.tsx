const SkeletonLoader = () => (
  <div className="animate-pulse space-y-4">
    <div className="h-48 bg-gradient-to-r from-stone-200 via-stone-100 to-stone-200 dark:from-stone-800 dark:via-stone-700 dark:to-stone-800 rounded-3xl bg-[length:200%_100%] animate-[shimmer_2s_infinite]" />
    <div className="h-6 bg-gradient-to-r from-stone-200 via-stone-100 to-stone-200 dark:from-stone-800 dark:via-stone-700 dark:to-stone-800 rounded-2xl w-3/4" />
    <div className="h-4 bg-gradient-to-r from-stone-200 via-stone-100 to-stone-200 dark:from-stone-800 dark:via-stone-700 dark:to-stone-800 rounded-2xl w-1/2" />
  </div>
);

export default SkeletonLoader;
