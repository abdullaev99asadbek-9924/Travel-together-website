import Navbar from '../layout/Navbar';

export default function NavbarExample() {
  return <Navbar onInquiryClick={() => console.log('Inquiry clicked')} />;
}
