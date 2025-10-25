import { Header } from "./components/Header";
import { HeroBanner } from "./components/HeroBanner";
import { FeaturedClasses } from "./components/FeaturedClasses";
import { SubjectAreas } from "./components/SubjectAreas";
import { StudentProgress } from "./components/StudentProgress";
import { RecentSimulations } from "./components/RecentSimulations";
import { ProjectTimeline } from "./components/ProjectTimeline";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroBanner />
        <FeaturedClasses />
        <SubjectAreas />
        <StudentProgress />
        <RecentSimulations />
        <ProjectTimeline />
      </main>
      <Footer />
    </div>
  );
}