import ModulePage, { buildModuleMetadata } from "@/components/modules/ModulePage";
import { getModuleContent } from "@/data/moduleTopics";

const content = getModuleContent("/advanced/real-life-conversations-situations");

export const metadata = buildModuleMetadata(content);

export default function RealLifeConversationsSituations() {
    return <ModulePage content={content} />;
}