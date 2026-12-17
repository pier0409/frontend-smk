import { list } from "@/lib/school";
import Home from "@/components/Home";
import { readHome } from "@/lib/home";

export const dynamic = "force-dynamic";

export default async function Page() {
  return (
    <Home
      profile={(await list("profil"))[0]}
      teachers={(await list("guru")).slice(0, 4)}
      majors={await list("jurusan")}
      facilities={await list("fasilitas")}
      open={(await list("ppdb"))[0].status === "Dibuka"}
      {...await readHome()}
    />
  );
}
