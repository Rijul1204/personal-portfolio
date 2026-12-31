import { articleMetadata, BlogPost, type SlugParams } from "@/components/Article";
import { readPosts } from "@/posts";

export const dynamicParams = false;
export const generateStaticParams = () => readPosts("blog").map(({ slug }) => ({ slug }));
export const generateMetadata = (props: SlugParams) => articleMetadata("blog", props);

export default BlogPost;
