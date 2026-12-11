import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <PageHeader title="This page isn't here" intro="The link may be old or mistyped. Head back home or look through the projects.">
      <div className="flex flex-wrap gap-4">
        <Button href="/" arrow>
          Go home
        </Button>
        <Button href="/projects" variant="light">
          See projects
        </Button>
      </div>
    </PageHeader>
  );
}
