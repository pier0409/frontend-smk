import View from "./View";
import { list } from "@/lib/school";

export default function Page() {
  return (
    <View
      profile={list("profil")[0]}
      timeline={list("sejarah").sort((a, b) => a.year.localeCompare(b.year))}
    />
  );
}
