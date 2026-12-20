import ModulePage, { buildModuleMetadata } from "@/components/modules/ModulePage";
import { getModuleContent } from "@/data/moduleTopics";

const content = getModuleContent("/advanced/weather-sports-personal-skills");

export const metadata = buildModuleMetadata(content);

export default function WeatherSportsPersonalSkills() {
    return <ModulePage content={content} />;
}