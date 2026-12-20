import ModulePage, { buildModuleMetadata } from "@/components/modules/ModulePage";
import { getModuleContent } from "@/data/moduleTopics";

const content = getModuleContent("/intermediate/movies-stories-life-experiences");

export const metadata = buildModuleMetadata(content);

export default function MoviesStoriesLifeExperiences() {
    return <ModulePage content={content} />;
}