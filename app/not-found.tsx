import Link from "next/link";
import { PageHeader } from "@/components/page-header";

export const metadata = { title: "Page not found", description: "This page doesn’t exist, or it has moved." };

export default function NotFound() {
  return (
    <div className="wrap">
      <PageHeader title="Page not found" lede={<>This page doesn’t exist, or it has moved. You can <Link href="/work">see my work</Link>.</>} />
    </div>
  );
}
