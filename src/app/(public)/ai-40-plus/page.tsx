import { CourseOverview } from "@/components/CourseOverview";
import { programmes } from "@/lib/programmes";
import { pageMetadata } from "@/lib/site";
const id = "ai-40-plus";
export const metadata = pageMetadata(programmes[id].title, programmes[id].intro, "/" + id);
export default function Page() { return <CourseOverview id={id} />; }
