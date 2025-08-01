import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

interface ApplicationFormProps {
  selectedPackage: string;
}

const packageOptions = {
  'Voyager Package': {
    price: '1 ETH',
    description: [
      'Full access to the Whales Yacht Event',
      'Gourmet refreshments and unlimited premium alcoholic beverages (Dom Perignon, Don Julio, Cavalli Vodka, etc.)',
    ],
  },
  'Navigator Package': {
    price: '2 ETH',
    description: [
      'All inclusions from the Voyager Package.',
      'Exclusive access to "Whale Deals Room"',
      'Invitation to After Party',
    ],
  },
  'Odyssey Royal Package': {
    price: '5 ETH / 2.5 ETH per person',
    description: [
      'This Package is All Inclusive for 2 People',
      'All inclusions from the Navigator Package.',
      'Ultra-priority access with designated personal security guard',
      'Guaranteed future event access',
      'Complimentary helicopter tour within Dubai',
      'VIP afterparty invitation',
      'Lifetime membership to the Dubai Crypto Odyssey Network',
    ],
  },
};

const ApplicationForm: React.FC<ApplicationFormProps> = ({ selectedPackage }) => {
  const router = useRouter();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    country: '',
    telegramHandle: '',
    twitterHandle: '',
    role: '',
    package: selectedPackage || '',
    transactionHash: '',
    reason: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, package: selectedPackage }));
  }, [selectedPackage]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Please fill out this field.';
    if (!formData.email.trim()) newErrors.email = 'Please fill out this field.';
    if (!formData.email.includes('@')) newErrors.email = 'Please enter a valid email.';
    if (!formData.transactionHash.trim())
      newErrors.transactionHash = 'Please complete your payment and enter the transaction hash before submitting.';
    if (!formData.reason.trim()) newErrors.reason = 'Please fill out this field.';
    if (!formData.role) newErrors.role = 'Please select your role.';
    if (!formData.package) newErrors.package = 'Please select a package.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast({
          title: '✅ Application submitted!',
          description: 'Redirecting...',
        });
        setTimeout(() => router.push('/thank-you'), 1000);
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'There was an error submitting your application. Please try again later.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedPackageData = packageOptions[formData.package];

  return (
    <section id="applicationForm" className="relative z-10 py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-white">
          Apply for <span className="text-yellow-400">Invitation</span>
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-black/70 backdrop-blur-sm border border-yellow-400/30 rounded-lg p-8"
        >
          {/* Full Name + Email */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="fullName" className="text-white">Full Name *</Label>
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="bg-black/50 border-yellow-400/30 text-white"
                autoFocus
              />
              {errors.fullName && <p className="text-red-400 text-sm mt-1">{errors.fullName}</p>}
            </div>
            <div>
              <Label htmlFor="email" className="text-white">Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-black/50 border-yellow-400/30 text-white"
              />
              {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
            </div>
          </div>

          {/* Country + Telegram */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="country" className="text-white">Country</Label>
              <Input
                id="country"
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                className="bg-black/50 border-yellow-400/30 text-white"
              />
            </div>
            <div>
              <Label htmlFor="telegram" className="text-white">Telegram Handle</Label>
              <Input
                id="telegram"
                value={formData.telegramHandle}
                onChange={(e) => setFormData({ ...formData, telegramHandle: e.target.value })}
                className="bg-black/50 border-yellow-400/30 text-white"
                placeholder="@username"
              />
            </div>
          </div>

          {/* Twitter + Role */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="twitter" className="text-white">Twitter Handle</Label>
              <Input
                id="twitter"
                value={formData.twitterHandle}
                onChange={(e) => setFormData({ ...formData, twitterHandle: e.target.value })}
                className="bg-black/50 border-yellow-400/30 text-white"
                placeholder="@username"
              />
            </div>
            <div>
              <Label className="text-white">Role *</Label>
              <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                <SelectTrigger className="bg-black/50 border-yellow-400/30 text-white">
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent className="bg-black border-yellow-400/30">
                  {['Founder', 'Whale', 'VC', 'Angel', 'Influencer', 'Other'].map(role => (
                    <SelectItem key={role} value={role} className="text-white hover:bg-yellow-400/20">
                      {role}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.role && <p className="text-red-400 text-sm mt-1">{errors.role}</p>}
            </div>
          </div>

          {/* Package Tier Dropdown */}
          <div>
            <Label className="text-white">Select Package *</Label>
            <Select value={formData.package} onValueChange={(value) => setFormData({ ...formData, package: value })}>
              <SelectTrigger className="bg-black/50 border-yellow-400/30 text-white">
                <SelectValue placeholder="Choose your package" />
              </SelectTrigger>
              <SelectContent className="bg-black border-yellow-400/30">
                {Object.keys(packageOptions).map((pkgName) => (
                  <SelectItem key={pkgName} value={pkgName} className="text-white hover:bg-yellow-400/20">
                    {pkgName} — {packageOptions[pkgName].price}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.package && <p className="text-red-400 text-sm mt-1">{errors.package}</p>}
          </div>

          {/* Package Description */}
          {selectedPackageData && (
            <div className="bg-black/30 border border-yellow-400/20 p-4 rounded-lg text-white space-y-1">
              <p className="text-yellow-400 font-semibold mb-1">Package Includes:</p>
              <ul className="list-disc list-inside text-sm text-white/90 space-y-1">
                {selectedPackageData.description.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {/* TX + Reason */}
          <div>
            <Label htmlFor="transactionHash" className="text-white">Transaction Hash *</Label>
            <Input
              id="transactionHash"
              value={formData.transactionHash}
              onChange={(e) => setFormData({ ...formData, transactionHash: e.target.value })}
              className="bg-black/50 border-yellow-400/30 text-white"
              placeholder="0xABC123... (Tx Hash)"
            />
            {errors.transactionHash && <p className="text-red-400 text-sm mt-1">{errors.transactionHash}</p>}
          </div>

          <div>
            <Label htmlFor="reason" className="text-white">Why should we choose you? *</Label>
            <Textarea
              id="reason"
              value={formData.reason}
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
              className="bg-black/50 border-yellow-400/30 text-white min-h-[120px]"
              placeholder="Tell us why you deserve a spot on this exclusive voyage..."
            />
            {errors.reason && <p className="text-red-400 text-sm mt-1">{errors.reason}</p>}
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-black font-bold py-3 text-lg rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-400/50"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Application'}
          </Button>
        </form>
      </div>
    </section>
  );
};

export default ApplicationForm;
