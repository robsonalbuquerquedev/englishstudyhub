import ModulePage, { buildModuleMetadata } from "@/components/modules/ModulePage";
import { getModuleContent } from "@/data/moduleTopics";

const content = getModuleContent("/basic/adjectives-travel-experiences");

export const metadata = buildModuleMetadata(content);

export default function AdjectivesTravelExperiences() {
    return <ModulePage content={content} />;
}