import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Send, Handshake, Globe, Users, BadgePercent, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { companyInfo } from '@/data/mockData';
import { Link } from 'wouter';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xkojzeaq';

export default function B2BPartnerForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [consentChecked, setConsentChecked] = useState(false);
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    website: '',
    partnerType: '',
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
    formDataObj.append('form_type', 'B2B Partnership');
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
            title: 'Partnership Request Sent!',
            description: `Our ${companyInfo.name} B2B team will review your application and contact you within 48 hours.`,
          });
          setFormData({
            companyName: '',
            contactName: '',
            email: '',
            phone: '',
            website: '',
            partnerType: '',
            message: ''
          });
          setConsentChecked(false);
        } else {
          throw new Error('Form submission failed');
        }
      })
      .catch(error => {
        console.error('Formspree error:', error);
        toast({
          title: 'Submission Failed',
          description: 'There was an error sending your request. Please try again or contact us directly at uztraveltogether@gmail.com',
          variant: 'destructive'
        });
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  const benefits = [
    { icon: BadgePercent, title: 'Competitive Commissions', description: 'Earn attractive commissions on every booking you refer to us' },
    { icon: Globe, title: 'Marketing Support', description: 'Access to promotional materials, images, and content' },
    { icon: Users, title: 'Dedicated Support', description: 'Personal account manager for all your inquiries' },
    { icon: Handshake, title: 'Priority Availability', description: 'First access to new tours and seasonal specials' }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" data-testid="b2b-section">
      <div className="space-y-6">
        <div>
          <h2 className="font-serif text-3xl font-bold text-foreground mb-4" data-testid="text-b2b-title">
            Partner With {companyInfo.name}
          </h2>
          <p className="text-muted-foreground" data-testid="text-b2b-subtitle">
            Join our network of travel partners and grow your business with {companyInfo.name}. We offer excellent commission rates and dedicated support for travel agencies and tour operators worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {benefits.map((benefit, index) => (
            <Card key={index} className="hover-elevate" data-testid={`card-benefit-${index}`}>
              <CardContent className="p-4 flex items-start gap-3">
                <div className="p-2 rounded-md bg-primary/10 shrink-0">
                  <benefit.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground text-sm">{benefit.title}</h4>
                  <p className="text-muted-foreground text-xs mt-1">{benefit.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-xl" data-testid="text-partner-form-title">Partnership Application</CardTitle>
          <CardDescription>
            Fill out the form below and our B2B team will get in touch with you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="company-name">Company Name *</Label>
                <Input
                  id="company-name"
                  name="company_name"
                  placeholder="Your Company"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  required
                  data-testid="input-company-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-name">Contact Person *</Label>
                <Input
                  id="contact-name"
                  name="contact_person"
                  placeholder="John Smith"
                  value={formData.contactName}
                  onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                  required
                  data-testid="input-b2b-contact-name"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="b2b-email">Email *</Label>
                <Input
                  id="b2b-email"
                  name="email"
                  type="email"
                  placeholder="partner@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  data-testid="input-b2b-email"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="b2b-phone">Phone</Label>
                <Input
                  id="b2b-phone"
                  name="phone"
                  type="tel"
                  placeholder="+1 234 567 8900"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  data-testid="input-b2b-phone"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  name="website"
                  placeholder="https://yourcompany.com"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  data-testid="input-website"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="partner-type">Partner Type</Label>
                <Select
                  name="partner_type"
                  value={formData.partnerType}
                  onValueChange={(value) => setFormData({ ...formData, partnerType: value })}
                >
                  <SelectTrigger data-testid="select-partner-type">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Travel Agency">Travel Agency</SelectItem>
                    <SelectItem value="Tour Operator">Tour Operator</SelectItem>
                    <SelectItem value="Online Travel Agency (OTA)">Online Travel Agency (OTA)</SelectItem>
                    <SelectItem value="DMC">DMC</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="b2b-message">Tell Us About Your Business</Label>
              <Textarea
                id="b2b-message"
                name="message"
                placeholder="Describe your company, target markets, and how you would like to partner with us..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={4}
                data-testid="textarea-b2b-message"
              />
            </div>

            <div className="flex items-start space-x-3 py-2">
              <Checkbox
                id="b2b-consent"
                checked={consentChecked}
                onCheckedChange={(checked) => setConsentChecked(checked as boolean)}
                data-testid="checkbox-b2b-consent"
              />
              <label
                htmlFor="b2b-consent"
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

            <Button type="submit" className="w-full" disabled={isSubmitting} data-testid="button-submit-partnership">
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Submit Application
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
