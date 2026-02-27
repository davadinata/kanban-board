import KanbanBoard from "./components/KanbanBoard";
import Header from "./components/Header";

export default function App() {
  return (
    <main className="min-h-screen bg-background bg-gray-50">

      <Header/>
      <div className="flex h-screen overflow-hidden">
        <main className="flex-1 overflow-y-auto p-6">
        <div className="min-h-screen flex items-center justify-center ">
          <KanbanBoard />
          </div>
        </main>
      </div>
      {/* Footer? */}
    </main>
  );
}
