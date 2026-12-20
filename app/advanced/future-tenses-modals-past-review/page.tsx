import ModulePage, { buildModuleMetadata } from "@/components/modules/ModulePage";
import { getModuleContent } from "@/data/moduleTopics";

const content = getModuleContent("/advanced/future-tenses-modals-past-review");

export const metadata = buildModuleMetadata(content);

export default function FutureTensesModalsPastReview() {
    return <ModulePage content={content} />;
}