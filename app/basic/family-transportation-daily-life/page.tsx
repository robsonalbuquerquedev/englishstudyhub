import ModulePage, { buildModuleMetadata } from "@/components/modules/ModulePage";
import { getModuleContent } from "@/data/moduleTopics";

const content = getModuleContent("/basic/family-transportation-daily-life");

export const metadata = buildModuleMetadata(content);

export default function FamilyTransportationDailyLife() {
    return <ModulePage content={content} />;
}