import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-950 p-4">
            <div className="text-center max-w-md">
                <div className="text-8xl mb-6">📱</div>
                <h1 className="text-6xl font-bold text-gray-900 dark:text-white mb-3">404</h1>
                <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-3">
                    Page Not Found
                </h2>
                <p className="text-gray-500 dark:text-gray-400 mb-8">
                    Looks like this page doesn&apos;t exist. Let&apos;s get you back to the store.
                </p>
                <div className="flex gap-3 justify-center">
                    <Link href="/">
                        <Button variant="default" className="gap-2">
                            <Home className="h-4 w-4" />
                            Go Home
                        </Button>
                    </Link>
                    <Link href="/catalog">
                        <Button variant="outline" className="gap-2">
                            <ArrowLeft className="h-4 w-4" />
                            Browse Phones
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
