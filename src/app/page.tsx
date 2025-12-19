import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-24">
      <h1 className="text-4xl font-bold">Welcome to UI Test</h1>
      <p className="text-lg text-muted-foreground">
        Next.js with shadcn/ui
      </p>
      <div className="flex gap-4">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="destructive">Destructive</Button>
      </div>
      <Link href="/components">
        <Button variant="link" className="mt-4">
          View All Components →
        </Button>
      </Link>
    </div>
  );
}
