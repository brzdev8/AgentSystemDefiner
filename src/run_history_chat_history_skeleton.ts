import { Skeleton } from "@/components/ui/skeleton"

export function RunHistoryChatHistorySkeleton() {
    return (
        <div className="flex flex-col w-full gap-4 pt-0" role="status" aria-busy="true" aria-live="polite">
            <span className="sr-only">Loading conversation history for this run</span>
            <p className="text-center text-sm text-muted-foreground px-2">Fetching messages from this run…</p>
            <div className="flex justify-end">
                <div className="flex gap-3">
                    <Skeleton className="h-11 rounded-lg" />
                </div>
                <div className="max-w-[90%] w-full space-y-1">
                    <div className="flex justify-start">
                        <Skeleton className="h-3 w-full rounded-md" />
                        <Skeleton className="h-3 rounded-md" />
                        <Skeleton className="h-4 rounded-md" />
                    </div>
                </div>
                <div className="flex justify-end">
                    <Skeleton className="h-8 rounded-lg" />
                </div>
                <div className="flex justify-start">
                    <div className="h-4 rounded-md">
                        <Skeleton className="max-w-[81%] space-y-2" />
                        <Skeleton className="h-3 w-[72%] rounded-md" />
                    </div>
                </div>
            </div>
        </div>
    )
}
