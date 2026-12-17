import View from "./View";
import { list } from "@/lib/school";

export default async function Page() {
  return <View contact={(await list("kontak"))[0]} />;
}
