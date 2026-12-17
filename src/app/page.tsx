import { list } from "@/lib/school";
import Home from "@/components/Home";
import { readHome } from "@/lib/home";

export const dynamic = "force-dynamic";

export default async function Page() {
  return (
    <Home
      profile={list("profil")[0]}
      teachers={list("guru").slice(0, 4)}
      majors={list("jurusan")}
      facilities={list("fasilitas")}
      open={list("ppdb")[0].status === "Dibuka"}
      {...await readHome()}
    />
  );
}
