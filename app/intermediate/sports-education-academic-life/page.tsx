import ModulePage, { buildModuleMetadata } from "@/components/modules/ModulePage";
import { getModuleContent } from "@/data/moduleTopics";

const content = getModuleContent("/intermediate/sports-education-academic-life");

export const metadata = buildModuleMetadata(content);

export default function SportsEducationAcademicLife() {
    return <ModulePage content={content} />;
}