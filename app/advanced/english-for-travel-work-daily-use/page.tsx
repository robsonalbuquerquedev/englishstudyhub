import ModulePage, { buildModuleMetadata } from "@/components/modules/ModulePage";
import { getModuleContent } from "@/data/moduleTopics";

const content = getModuleContent("/advanced/english-for-travel-work-daily-use");

export const metadata = buildModuleMetadata(content);

export default function EnglishForTravelWorkDailyUse() {
    return <ModulePage content={content} />;
}