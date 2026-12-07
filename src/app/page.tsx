export default function Home() {
  interface System {
    id: number;
    name: string;
    color: string;
  }
  const systemList: System[] = [
    {
      id: 1,
      name: "Arch linux",
      color: "#1793d1",
    },
  ];
  const system = systemList[0];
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
