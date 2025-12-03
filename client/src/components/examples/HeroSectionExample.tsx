import HeroSection from '../HeroSection';

export default function HeroSectionExample() {
  return <HeroSection onInquiryClick={() => console.log('Contact clicked')} />;
}
