import "./App.css";
import { Sidebar } from "./components/Sidebar/Sidebar";
import { CaseList } from "./components/CaseList/CaseList";
import { DocList } from "./components/DocList/DocList";
import { UploadDetails } from "./components/UploadDetails/UploadDetails";
import SplashCursor from "./components/ReactBits/SplashCursor/SplashCursor";
import Aurora from "./components/ReactBits/Aurora/Aurora";
import LightRays from "./components/ReactBits/LightRays/LightRays";
import Prism from "./components/ReactBits/Prism/Prism";

function App() {
  return (
    <>
      <SplashCursor />
      <div className="app">
        <Sidebar />
        <div className="work-zone">
          <CaseList />
          <div className="upload-zone">
            <UploadDetails />
            <DocList />
          </div>
        </div>
        {/* <Aurora
          colorStops={["#7cff67", "#b19eef", "#5227ff"]}
          blend={0.5}
          amplitude={1.0}
          speed={0.5}
        /> */}
        <LightRays raysColor="#bb88ff" saturation={2.0} rayLength={3} />
        {/* <Prism noise={0} animationType="3drotate" /> */}
      </div>
    </>
  );
}

export default App;
