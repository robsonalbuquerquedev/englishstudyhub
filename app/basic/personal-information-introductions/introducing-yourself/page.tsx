import TopicHubPage, { buildTopicHubMetadata } from "@/components/modules/TopicHubPage";
import { getTopicHub } from "@/data/topicHubs";

const hub = getTopicHub("/basic/personal-information-introductions/introducing-yourself");

export const metadata = buildTopicHubMetadata(hub);

export default function IntroducingYourselfPage() {
    return <TopicHubPage hub={hub} />;
}