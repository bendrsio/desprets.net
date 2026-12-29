import { ProjectArticle, getProjectMetadata } from "@/components/project-article";

export const metadata = getProjectMetadata("bananas");

export default function BananasPage() {
  return <ProjectArticle slug="bananas" />;
}
