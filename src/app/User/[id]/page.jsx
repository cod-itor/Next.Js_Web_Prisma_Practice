import DetailComponent from "../../component/DetailComponent";

export default async function UserDetailPage({ params }) {
  const { id } = await params;

  const res = await fetch(`http://localhost:3000/api/users/${id}`);
  const data = await res.json();

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <DetailComponent users={data.payload} />
    </div>
  );
}