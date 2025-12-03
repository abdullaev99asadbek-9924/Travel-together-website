import { useState } from 'react';
import TripInquiryModal from '../TripInquiryModal';
import { Button } from '@/components/ui/button';

export default function TripInquiryModalExample() {
  const [open, setOpen] = useState(true);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <TripInquiryModal open={open} onOpenChange={setOpen} />
    </>
  );
}
