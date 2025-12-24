import { useState } from "react";
import { useStations, useTrains } from "@/hooks/use-railway";
import { TrainMap } from "@/components/TrainMap";
import { TrainList } from "@/components/TrainList";
import { TrainDetail } from "@/components/TrainDetail";
import { LayoutDashboard, Settings, Bell, Search, Menu } from "lucide-react";

export default function Dashboard() {
  const [selectedTrainId, setSelectedTrainId] = useState<number | null>(null);
  const [filter, setFilter] = useState<string>("");
  
  const { data: stations = [] } = useStations();
  const { data: trains = [], isLoading } = useTrains();

  const filteredTrains = trains.filter(t => 
    t.name.toLowerCase().includes(filter.toLowerCase()) || 
    t.trainNumber.toLowerCase().includes(filter.toLowerCase())
  );

  const selectedTrain = trains.find(t => t.id === selectedTrainId);

  return (
    <div className="h-screen w-full bg-[#0B1121] text-foreground flex overflow-hidden font-body">
      {/* Sidebar Navigation */}
      <nav className="w-16 md:w-20 border-r border-white/5 bg-secondary/10 flex flex-col items-center py-6 gap-6 z-20">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="16" x="4" y="3" rx="2"/><path d="M4 11h16"/><path d="M12 3v8"/><path d="m8 19-2 3"/><path d="m18 22-2-3"/><path d="M8 15h0"/><path d="M16 15h0"/></svg>
        </div>
        
        <button className="p-3 rounded-xl bg-primary/10 text-primary transition-colors">
          <LayoutDashboard className="w-6 h-6" />
        </button>
        <button className="p-3 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-colors">
          <Bell className="w-6 h-6" />
        </button>
        <button className="p-3 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-colors">
          <Settings className="w-6 h-6" />
        </button>
        
        <div className="mt-auto">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-accent border border-white/20" />
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col md:flex-row h-full relative">
        
        {/* Left Panel: Train List */}
        <div className="w-full md:w-80 lg:w-96 border-r border-white/5 bg-[#0f172a] flex flex-col z-10">
          <div className="p-6 border-b border-white/5">
            <h1 className="text-xl font-display font-bold text-white mb-4">Active Trains</h1>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search train or number..." 
                className="w-full bg-secondary/30 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            <TrainList 
              trains={filteredTrains} 
              selectedTrainId={selectedTrainId}
              onSelect={setSelectedTrainId}
              isLoading={isLoading}
            />
          </div>

          <div className="p-4 border-t border-white/5 bg-secondary/5 text-xs text-slate-500 flex justify-between">
            <span>{trains.length} trains active</span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Live System
            </span>
          </div>
        </div>

        {/* Center: Map View */}
        <div className="flex-1 relative bg-black/50">
          <TrainMap 
            stations={stations} 
            trains={trains} 
            selectedTrainId={selectedTrainId}
            onSelectTrain={setSelectedTrainId}
          />
          
          {/* Floating Stats Overlay */}
          <div className="absolute top-6 left-6 right-6 z-[1000] pointer-events-none flex justify-between">
            <div className="glass-panel px-4 py-2 rounded-lg flex items-center gap-3">
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 uppercase tracking-wider">Network Status</span>
                <span className="text-sm font-bold text-emerald-400">Optimal</span>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 uppercase tracking-wider">Avg Delay</span>
                <span className="text-sm font-bold text-white">2.5 min</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel: Detail View (Sliding/Fixed) */}
        {selectedTrain && (
          <div className="w-full md:w-80 lg:w-[400px] bg-[#0f172a] border-l border-white/5 shadow-2xl absolute right-0 top-0 bottom-0 z-20 transform transition-transform duration-300 translate-x-0">
             <TrainDetail train={selectedTrain} stations={stations} />
             
             <button 
               onClick={() => setSelectedTrainId(null)}
               className="absolute top-4 right-4 p-2 text-slate-500 hover:text-white md:hidden"
             >
               ✕
             </button>
          </div>
        )}
      </main>
    </div>
  );
}
