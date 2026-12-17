import View from "./View";
import { list } from "@/lib/school";

export default async function Page() {
  return (
    <View
      profile={(await list("profil"))[0]}
      timeline={(await list("sejarah")).sort((a, b) =>
        a.year.localeCompare(b.year),
      )}
    />
  );
}
