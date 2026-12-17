import View from "./View";
import { list } from "@/lib/school";

export default async function Page() {
  return <View rows={await list("prestasi")} />;
}
