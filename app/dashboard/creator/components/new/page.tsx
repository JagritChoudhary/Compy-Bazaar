import { CreateComponent } from "@/Components/CreateComponent"; 

export default function NewComponentPage() {
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">New component</h1>
      <CreateComponent />
    </div>
  );
}