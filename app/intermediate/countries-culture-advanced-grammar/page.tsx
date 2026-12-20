import ModulePage, { buildModuleMetadata } from "@/components/modules/ModulePage";
import { getModuleContent } from "@/data/moduleTopics";

const content = getModuleContent("/intermediate/countries-culture-advanced-grammar");

export const metadata = buildModuleMetadata(content);

export default function CountriesCultureAdvancedGrammar() {
    return <ModulePage content={content} />;
}