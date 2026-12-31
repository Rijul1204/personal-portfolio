import { articleMetadata, ProjectPage, type SlugParams } from "@/components/Article";
import { readPosts } from "@/posts";

export const dynamicParams = false;
export const generateStaticParams = () => readPosts("projects").map(({ slug }) => ({ slug }));
export const generateMetadata = (props: SlugParams) => articleMetadata("projects", props);

export default ProjectPage;
