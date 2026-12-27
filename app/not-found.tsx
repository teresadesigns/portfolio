import Link from "next/link";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/section";

export default function NotFound() {
  return (
    <Container size="wide" padded>
      <PageHeader
        title="Page not found"
        lede="This page doesn’t exist or has moved."
      />
      <p className="page-note"><Link href="/work">See my work</Link></p>
    </Container>
  );
}
