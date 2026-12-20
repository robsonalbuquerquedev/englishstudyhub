import ModulePage, { buildModuleMetadata } from "@/components/modules/ModulePage";
import { getModuleContent } from "@/data/moduleTopics";

const content = getModuleContent("/basic/daily-routine-food-clothing");

export const metadata = buildModuleMetadata(content);

export default function DailyRoutineFoodClothing() {
    return <ModulePage content={content} />;
}