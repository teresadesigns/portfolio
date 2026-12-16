import Link from "next/link";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/section";

export default function NotFound() {
  return (
    <Container size="wide" padded>
      <PageHeader
        meta={["Teresa Yeh", "404"]}
        title="Page not found"
        lede="This page doesn't exist or has moved."
      />
      <p style={{ marginTop: "28px" }}>
        <Link href="/work" className="sec-link" style={{ borderBottom: "none" }}>
          See my work →
        </Link>
      </p>
    </Container>
  );
}
