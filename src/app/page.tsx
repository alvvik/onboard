import { getUserSystem } from "@/utils/utils";
export default function Home() {
  const system = getUserSystem();
  return (
    <main className="flex min-h-screen  items-center justify-between p-24">
      <div>
        <h1 className="text-4xl font-bold">Hello! 👋</h1>
        <h2 className="text-2xl mt-4">
          Welcome on your{" "}
          <span style={{ color: system.color }} className="font-bold">
            {system.name}
          </span>
        </h2>
      </div>
    </main>
  );
}
