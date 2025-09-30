import { ElementInspector } from "element-prompt-builder";
import CRMDashboard from './components/CRMDashboard';

function App() {
  return (
    <div className="min-h-screen bg-background">
      {import.meta.env.DEV && <ElementInspector />}
      <CRMDashboard />
    </div>
  )
}

export default App
