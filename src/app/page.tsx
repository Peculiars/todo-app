import { IconSidebar } from '@/components/layout/IconSidebar';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { BoardControls } from '@/components/board/BoardControls';
import { Board } from '@/components/board/Board';
import { SimpleTaskVisualizer } from '@/components/three/SimpleTaskVisualizer';

export default function Home() {
  return (
    <div className="home-container">
      <IconSidebar />
      <Sidebar />
      <div className="home-content-container">
        <Header />
        <main className="home-content-wrapper">
          <div className="home-content-inner">
            <SimpleTaskVisualizer />
            <Board />
          </div>
        </main>
      </div>
    </div>
  );
}