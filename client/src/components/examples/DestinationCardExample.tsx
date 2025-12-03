import DestinationCard from '../DestinationCard';
import { destinations } from '@/data/mockData';

export default function DestinationCardExample() {
  return <DestinationCard destination={destinations[0]} />;
}
