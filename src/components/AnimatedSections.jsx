import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import FlightPathProgress from './FlightPathProgress';
import ExplorerSection from './ExplorerSection';
import EquipmentSection from './EquipmentSection';
import MissionsSection from './MissionsSection';
import CommunitySection from './CommunitySection';
import DestinationsSection from './DestinationsSection';
import MissionControlSection from './MissionControlSection';

export default function AnimatedSections() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <FlightPathProgress />
        <ExplorerSection />
        <EquipmentSection />
        <MissionsSection />
        <CommunitySection />
        <DestinationsSection />
        <MissionControlSection />
      </MotionConfig>
    </LazyMotion>
  );
}
