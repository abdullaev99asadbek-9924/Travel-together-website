import TourCard from '../TourCard';
import { tours } from '@/data/mockData';

export default function TourCardExample() {
  return <TourCard tour={tours[0]} />;
}
