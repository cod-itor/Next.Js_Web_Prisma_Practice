import CardComponent from "../component/CardComponent";

export default async function Page() {
  const res = await fetch("http://localhost:3000/api/users");
  const data = await res.json();


  return (
    <div className="flex flex-wrap gap-4">
      {data.payload.map((users) => (
        <CardComponent key={users.id} user={users} />
      ))}
    </div>
  );
}