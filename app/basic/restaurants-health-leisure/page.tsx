import ModulePage, { buildModuleMetadata } from "@/components/modules/ModulePage";
import { getModuleContent } from "@/data/moduleTopics";

const content = getModuleContent("/basic/restaurants-health-leisure");

export const metadata = buildModuleMetadata(content);

export default function RestaurantsHealthLeisure() {
    return <ModulePage content={content} />;
}