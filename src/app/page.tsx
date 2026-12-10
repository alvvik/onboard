import { getUserSystem } from "@/utils/utils";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
export default function Home() {
  const system = getUserSystem();
  return (
    <main className="flex min-h-screen  items-center justify-between p-24">
      <div>
        <h1 className="text-9xl font-bold">👋</h1>
      </div>
      <div className="flex justify-center items-center flex-col gap-6">
        <h2 className="text-2xl font-bold">
          Welcome on your {" "}
          <span style={{ color: system.color }} className="font-black">
            {system.name}
          </span>
        </h2>
        <Link
          className=" text-xl btn btn-soft btn-primary flex justify-center items-center gap-2"
          href={"/"}
        >
          Next
          <ChevronRight className="size-5" />
        </Link>
      </div>
    </main>
  );
}
