import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Send, Mail, Phone, MapPin, Clock, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { companyInfo } from '@/data/mockData';
import { Link } from 'wouter';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xkojzeaq';

export default function ContactForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [consentChecked, setConsentChecked] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!consentChecked) {
      toast({
        title: 'Consent Required',
        description: 'Please agree to the Privacy Policy and Terms of Service to proceed.',
        variant: 'destructive'
      });
      return;
    }

    setIsSubmitting(true);

    const form = e.target as HTMLFormElement;
    const formDataObj = new FormData(form);
    formDataObj.append('form_type', 'Contact Message');
    formDataObj.append('legal_consent', 'Yes - Agreed to Privacy Policy and Terms of Service');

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
            title: 'Message Sent!',
            description: `Thank you for contacting ${companyInfo.name}. We will respond within 24 hours.`,
          });
          setFormData({ name: '', email: '', subject: '', message: '' });
          setConsentChecked(false);
        } else {
          throw new Error('Form submission failed');
        }
      })
      .catch(error => {
        console.error('Formspree error:', error);
        toast({
          title: 'Submission Failed',
          description: 'There was an error sending your message. Please try again or contact us directly at uztraveltogether@gmail.com',
          variant: 'destructive'
        });
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" data-testid="contact-section">
      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-2xl" data-testid="text-contact-title">Send Us a Message</CardTitle>
          <CardDescription data-testid="text-contact-desc">
            Have questions? We would love to hear from you. Fill out the form below.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="contact-name">Your Name *</Label>
                <Input
                  id="contact-name"
                  name="full_name"
                  placeholder="John Smith"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  data-testid="input-contact-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-email">Email Address *</Label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  data-testid="input-contact-email"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-subject">Subject</Label>
              <Select
                name="subject"
                value={formData.subject}
                onValueChange={(value) => setFormData({ ...formData, subject: value })}
              >
                <SelectTrigger data-testid="select-contact-subject">
                  <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="General Inquiry">General Inquiry</SelectItem>
                  <SelectItem value="Tour Booking">Tour Booking</SelectItem>
                  <SelectItem value="Custom Tour Request">Custom Tour Request</SelectItem>
                  <SelectItem value="Partnership">Partnership</SelectItem>
                  <SelectItem value="Feedback">Feedback</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-message">Your Message *</Label>
              <Textarea
                id="contact-message"
                name="message"
                placeholder="How can we help you?"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={5}
                required
                data-testid="textarea-contact-message"
              />
            </div>

            <div className="flex items-start space-x-3 py-2">
              <Checkbox
                id="contact-consent"
                checked={consentChecked}
                onCheckedChange={(checked) => setConsentChecked(checked as boolean)}
                data-testid="checkbox-contact-consent"
              />
              <label
                htmlFor="contact-consent"
                className="text-sm text-muted-foreground leading-relaxed cursor-pointer"
              >
                I agree to the{' '}
                <Link href="/privacy-policy" className="text-foreground underline hover:text-foreground/80">
                  Privacy Policy
                </Link>{' '}
                and{' '}
                <Link href="/terms-of-service" className="text-foreground underline hover:text-foreground/80">
                  Terms of Service
                </Link>
                . I consent to Travel Together processing my data to respond to my inquiry.
              </label>
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting} data-testid="button-send-message">
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Send Message
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold text-lg text-foreground mb-4" data-testid="text-contact-info-title">Contact Information</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-md bg-primary/10">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Address</h4>
                  <p className="text-muted-foreground text-sm">{companyInfo.contact.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-md bg-primary/10">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Phone</h4>
                  <p className="text-muted-foreground text-sm">{companyInfo.contact.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-md bg-primary/10">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Email</h4>
                  <p className="text-muted-foreground text-sm">{companyInfo.contact.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-md bg-primary/10">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Working Hours</h4>
                  <p className="text-muted-foreground text-sm">Mon - Fri: 9:00 AM - 6:00 PM<br />Sat: 10:00 AM - 4:00 PM</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold text-lg text-foreground mb-4">Quick Contact</h3>
            <div className="space-y-3">
              <a 
                href={`https://wa.me/${companyInfo.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-md bg-green-500/10 hover:bg-green-500/20 transition-colors"
              >
                <div className="p-2 rounded-md bg-green-500 text-white">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">WhatsApp</p>
                  <p className="text-muted-foreground text-xs">Chat with us instantly</p>
                </div>
              </a>
              <a 
                href={`mailto:${companyInfo.contact.email}`}
                className="flex items-center gap-3 p-3 rounded-md bg-primary/10 hover:bg-primary/20 transition-colors"
              >
                <div className="p-2 rounded-md bg-primary text-primary-foreground">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">Email Us</p>
                  <p className="text-muted-foreground text-xs">{companyInfo.contact.email}</p>
                </div>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
