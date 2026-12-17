import View from "./View";
import { list } from "@/lib/school";

export default function Page() {
  return <View contact={list("kontak")[0]} />;
}
