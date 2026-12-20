import ModulePage, { buildModuleMetadata } from "@/components/modules/ModulePage";
import { getModuleContent } from "@/data/moduleTopics";

const content = getModuleContent("/intermediate/conditionals-media-language");

export const metadata = buildModuleMetadata(content);

export default function ConditionalsMediaLanguage() {
    return <ModulePage content={content} />;
}