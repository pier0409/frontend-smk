import View from "./View";
import { list } from "@/lib/school";

export default function Page() {
  return <View rows={list("jurusan")} photos={list("galeri")} />;
}
