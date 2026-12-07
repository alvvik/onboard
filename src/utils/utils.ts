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
export function getUserSystem() {
  /*call to rust to get user system and send it to frontend
    now hardcoded until i will do rust (not soon ig)
    */
  return systemList[0];
}
