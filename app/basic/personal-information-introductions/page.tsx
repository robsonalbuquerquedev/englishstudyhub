import ModulePage, { buildModuleMetadata } from "@/components/modules/ModulePage";
import { getModuleContent } from "@/data/moduleTopics";

const content = getModuleContent("/basic/personal-information-introductions");

export const metadata = buildModuleMetadata(content);

export default function PersonalInformationIntroductions() {
    return <ModulePage content={content} />;
}