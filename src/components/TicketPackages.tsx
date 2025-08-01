import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface Package {
  id: string;
  name: string;
  price: string;
  perks: string[];
  isVip?: boolean;
}

const packages: Package[] = [
  {
    id: 'voyager',
    name: 'Voyager Package',
    price: '1 ETH',
    perks: [
      'Full access to the Whales Yacht Event',
      'Gourmet refreshments and unlimited premium alcoholic beverages',
      'Dom Perignon champagne, Don Julio tequila, Roberto Cavalli Vodka'
    ]
  },
  {
    id: 'navigator',
    name: 'Navigator Package',
    price: '2 ETH',
    perks: [
      'Everything in Voyager, plus:',
      'Access to the "Whale Deals Room" (exclusive networking/business lounge)',
      'Invitation to the After Party'
    ]
  },
  {
    id: 'odyssey',
    name: 'Odyssey Royal Package',
    price: '5 ETH (2.5 ETH per person)',
    perks: [
      'Everything in Navigator, plus:',
      'Valid for two people (bring a partner or colleague)',
      'Personal security escort',
      'Complimentary helicopter tour of Dubai',
      'VIP afterparty invite with extra perks',
      'Lifetime membership to the Dubai Crypto Odyssey Network'
    ],
    isVip: true
  }
];

interface TicketPackagesProps {
  selectedPackage: string;
  onPackageChange: (packageId: string) => void;
}

const TicketPackages: React.FC<TicketPackagesProps> = ({ selectedPackage, onPackageChange }) => {
  const selected = packages.find(pkg => pkg.id === selectedPackage) || packages[0];

  return (
    <section className="relative z-10 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-white">
          Choose Your <span className="text-yellow-400">Experience</span>
        </h2>
        
        <div className="mb-8 max-w-md mx-auto">
          <Select value={selectedPackage} onValueChange={onPackageChange}>
            <SelectTrigger className="bg-black/50 border-yellow-400/30 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-black border-yellow-400/30">
              {packages.map(pkg => (
                <SelectItem key={pkg.id} value={pkg.id} className="text-white hover:bg-yellow-400/20">
                  {pkg.name} – {pkg.price}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Card className={`max-w-2xl mx-auto bg-black/70 backdrop-blur-sm border-2 ${selected.isVip ? 'border-yellow-400 shadow-2xl shadow-yellow-400/20' : 'border-yellow-400/30'}`}>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-yellow-400">{selected.name}</CardTitle>
            <div className="text-3xl font-bold text-white">{selected.price}</div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {selected.perks.map((perk, index) => (
                <li key={index} className="flex items-start text-gray-300">
                  <span className="text-yellow-400 mr-3">✦</span>
                  {perk}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default TicketPackages;