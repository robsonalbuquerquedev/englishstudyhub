import ModulePage, { buildModuleMetadata } from "@/components/modules/ModulePage";
import { getModuleContent } from "@/data/moduleTopics";

const content = getModuleContent("/advanced/causative-tag-questions-indirect-speech");

export const metadata = buildModuleMetadata(content);

export default function CausativeTagQuestionsIndirectSpeech() {
    return <ModulePage content={content} />;
}