import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Send, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { destinations, companyInfo } from '@/data/mockData';
import { Link } from 'wouter';

interface TripInquiryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tourId?: string;
  tourName?: string;
}

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xkojzeaq';

export default function TripInquiryModal({ open, onOpenChange, tourId, tourName }: TripInquiryModalProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destinations: [] as string[],
    departureDate: undefined as Date | undefined,
    returnDate: undefined as Date | undefined,
    travelers: '',
    budget: '',
    accommodation: '',
    tripType: '',
    message: '',
    legalConsent: false
  });

  const handleDestinationToggle = (destinationId: string) => {
    setFormData(prev => ({
      ...prev,
      destinations: prev.destinations.includes(destinationId)
        ? prev.destinations.filter(d => d !== destinationId)
        : [...prev.destinations, destinationId]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.legalConsent) {
      toast({
        title: 'Consent Required',
        description: 'Please agree to the Privacy Policy, Terms of Use, and Booking Terms to proceed.',
        variant: 'destructive'
      });
      return;
    }

    setIsSubmitting(true);

    const selectedDestinations = destinations
      .filter(d => formData.destinations.includes(d.id))
      .map(d => d.name)
      .join(', ');

    const formDataObj = new FormData();
    formDataObj.append('form_type', tourId ? 'Tour Inquiry' : 'General Trip Inquiry');
    formDataObj.append('tour_id', tourId || 'N/A');
    formDataObj.append('tour_name', tourName || 'N/A');
    formDataObj.append('full_name', formData.name);
    formDataObj.append('email', formData.email);
    formDataObj.append('whatsapp_number', formData.phone || 'Not provided');
    formDataObj.append('preferred_destinations', selectedDestinations || 'Not specified');
    formDataObj.append('departure_date', formData.departureDate ? format(formData.departureDate, 'PPP') : 'Not specified');
    formDataObj.append('return_date', formData.returnDate ? format(formData.returnDate, 'PPP') : 'Not specified');
    formDataObj.append('number_of_travelers', formData.travelers || 'Not specified');
    formDataObj.append('trip_type', formData.tripType || 'Not specified');
    formDataObj.append('budget_range', formData.budget || 'Not specified');
    formDataObj.append('accommodation_preference', formData.accommodation || 'Not specified');
    formDataObj.append('message', formData.message || 'No additional message');
    formDataObj.append('legal_consent', 'Yes - Agreed to Privacy Policy, Terms of Use, and Booking Terms');

    fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      body: formDataObj,
      headers: {
        'Accept': 'application/json'
      }
    })
      .then(response => {
        if (response.ok) {
          toast({
            title: 'Inquiry Sent!',
            description: `Thank you for choosing ${companyInfo.name}. Our team will contact you within 24 hours.`,
          });
          onOpenChange(false);
          setFormData({
            name: '',
            email: '',
            phone: '',
            destinations: [],
            departureDate: undefined,
            returnDate: undefined,
            travelers: '',
            budget: '',
            accommodation: '',
            tripType: '',
            message: '',
            legalConsent: false
          });
        } else {
          throw new Error('Form submission failed');
        }
      })
      .catch(error => {
        console.error('Formspree error:', error);
        toast({
          title: 'Submission Failed',
          description: 'There was an error sending your inquiry. Please try again or contact us directly at uztraveltogether@gmail.com',
          variant: 'destructive'
        });
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="modal-trip-inquiry">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl" data-testid="text-modal-title">
            {tourName ? `Inquire About: ${tourName}` : 'Plan Your Dream Trip'}
          </DialogTitle>
          <DialogDescription data-testid="text-modal-description">
            Fill out this form and our travel experts at {companyInfo.name} will create a personalized itinerary just for you.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {tourId && (
            <div className="bg-primary/10 p-3 rounded-md">
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Tour ID:</span> {tourId}
              </p>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Tour:</span> {tourName}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                placeholder="John Smith"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                data-testid="input-name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                data-testid="input-email"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">WhatsApp Number</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+1 234 567 8900"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              data-testid="input-phone"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Departure Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal"
                    data-testid="button-departure-date"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.departureDate ? format(formData.departureDate, 'PPP') : 'Select departure'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={formData.departureDate}
                    onSelect={(date) => setFormData({ ...formData, departureDate: date })}
                    initialFocus
                    disabled={(date) => date < new Date()}
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="space-y-2">
              <Label>Return Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal"
                    data-testid="button-return-date"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.returnDate ? format(formData.returnDate, 'PPP') : 'Select return'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={formData.returnDate}
                    onSelect={(date) => setFormData({ ...formData, returnDate: date })}
                    initialFocus
                    disabled={(date) => {
                      const today = new Date();
                      if (formData.departureDate) {
                        return date < formData.departureDate;
                      }
                      return date < today;
                    }}
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Preferred Destinations (select multiple)</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2" data-testid="checkbox-destinations">
              {destinations.map((dest) => (
                <div key={dest.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`dest-${dest.id}`}
                    checked={formData.destinations.includes(dest.id)}
                    onCheckedChange={() => handleDestinationToggle(dest.id)}
                    data-testid={`checkbox-destination-${dest.id}`}
                  />
                  <label
                    htmlFor={`dest-${dest.id}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {dest.name}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="travelers">Number of Travelers</Label>
              <Select
                value={formData.travelers}
                onValueChange={(value) => setFormData({ ...formData, travelers: value })}
              >
                <SelectTrigger data-testid="select-travelers">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 Person</SelectItem>
                  <SelectItem value="2">2 People</SelectItem>
                  <SelectItem value="3-4">3-4 People</SelectItem>
                  <SelectItem value="5-8">5-8 People</SelectItem>
                  <SelectItem value="9+">9+ People</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="tripType">Trip Type</Label>
              <Select
                value={formData.tripType}
                onValueChange={(value) => setFormData({ ...formData, tripType: value })}
              >
                <SelectTrigger data-testid="select-trip-type">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="private">Private Tour</SelectItem>
                  <SelectItem value="group">Group Tour</SelectItem>
                  <SelectItem value="mice">MICE / Corporate</SelectItem>
                  <SelectItem value="family">Family Adventure</SelectItem>
                  <SelectItem value="honeymoon">Honeymoon</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="budget">Budget Range</Label>
              <Select
                value={formData.budget}
                onValueChange={(value) => setFormData({ ...formData, budget: value })}
              >
                <SelectTrigger data-testid="select-budget">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="economy">Economy ($500-1000)</SelectItem>
                  <SelectItem value="standard">Standard ($1000-2000)</SelectItem>
                  <SelectItem value="premium">Premium ($2000-3500)</SelectItem>
                  <SelectItem value="luxury">Luxury ($3500+)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="accommodation">Accommodation</Label>
              <Select
                value={formData.accommodation}
                onValueChange={(value) => setFormData({ ...formData, accommodation: value })}
              >
                <SelectTrigger data-testid="select-accommodation">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hostel">Hostel/Guesthouse</SelectItem>
                  <SelectItem value="3star">3-Star Hotel</SelectItem>
                  <SelectItem value="4star">4-Star Hotel</SelectItem>
                  <SelectItem value="5star">5-Star Hotel</SelectItem>
                  <SelectItem value="boutique">Boutique Hotels</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Special Requests or Message</Label>
            <Textarea
              id="message"
              placeholder="Tell us about your travel preferences, interests, or any special requirements..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={4}
              data-testid="textarea-message"
            />
          </div>

          <div className="flex items-start space-x-2">
            <Checkbox
              id="legalConsent"
              checked={formData.legalConsent}
              onCheckedChange={(checked) => setFormData({ ...formData, legalConsent: checked as boolean })}
              data-testid="checkbox-legal-consent"
            />
            <label
              htmlFor="legalConsent"
              className="text-sm text-muted-foreground leading-relaxed cursor-pointer"
            >
              I agree to the{' '}
              <Link href="/privacy-policy" className="text-foreground underline hover:text-foreground/80">
                Privacy Policy
              </Link>
              ,{' '}
              <Link href="/terms-of-service" className="text-foreground underline hover:text-foreground/80">
                Terms of Use
              </Link>
              , and{' '}
              <Link href="/booking-terms" className="text-foreground underline hover:text-foreground/80">
                Booking Terms & Conditions
              </Link>
              . *
            </label>
          </div>

          <div className="flex gap-3 justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
              data-testid="button-cancel-inquiry"
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} data-testid="button-submit-inquiry">
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Send Inquiry
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
