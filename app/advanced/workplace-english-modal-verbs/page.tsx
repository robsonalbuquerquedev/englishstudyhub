import ModulePage, { buildModuleMetadata } from "@/components/modules/ModulePage";
import { getModuleContent } from "@/data/moduleTopics";

const content = getModuleContent("/advanced/workplace-english-modal-verbs");

export const metadata = buildModuleMetadata(content);

export default function WorkplaceEnglishModalVerbs() {
    return <ModulePage content={content} />;
}