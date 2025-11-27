
'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const locationsByRegion = {
  'Asia Pacific': {
    offices: [
      { name: 'Headquarters & regional office', city: 'Vishakapatnam, India', status: 'Opening Soon' },
      { name: 'Mobile Innovation Hub', city: 'Seoul, South Korea', status: 'Opening Soon' },
      { name: 'QPUs processing plant', city: 'Melbourne, Australia', status: 'Opening Soon' },
    ],
    image: {
      src: 'https://picsum.photos/seed/asia/1200/600',
      hint: 'asia map',
    }
  },
  'Europe': {
    offices: [
      { name: 'Automotive Innovation Hub', city: 'Frankfurt, Germany', status: 'Opening Soon' },
    ],
    image: {
        src: 'https://picsum.photos/seed/europe/1200/600',
        hint: 'europe map',
    }
  },
  'North America': {
      offices: [],
      image: {
        src: 'https://picsum.photos/seed/north-america/1200/600',
        hint: 'north america map',
      }
  },
  'Latin America': {
      offices: [],
      image: {
        src: 'https://picsum.photos/seed/south-america/1200/600',
        hint: 'south america map',
      }
  },
  'Africa & Middle East': {
      offices: [],
      image: {
        src: 'https://picsum.photos/seed/africa/1200/600',
        hint: 'africa map',
      }
  },
};

type Region = keyof typeof locationsByRegion;

const upcomingLocations = [
    { name: 'Headquarters & regional office', city: 'Vishakapatnam, India', region: 'Asia Pacific' },
    { name: 'Mobile Innovation Hub', city: 'Seoul, South Korea', region: 'Asia Pacific' },
    { name: 'Automotive Innovation Hub', city: 'Frankfurt, Germany', region: 'Europe' },
    { name: 'QPUs processing plant', city: 'Melbourne, Australia', region: 'Asia Pacific' },
];


export default function LocationsPage() {
  const [activeTab, setActiveTab] = useState<Region>('Asia Pacific');

  const activeRegionData = locationsByRegion[activeTab];

  return (
    <div className="w-full bg-background text-foreground">
      <section className="flex flex-col items-center p-6 text-center md:p-10 min-h-[calc(100vh-64px)] justify-center">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4">
            <h1 className="text-5xl font-extralight tracking-tight sm:text-6xl md:text-7xl/none">
              Our locations
            </h1>
            <p className="max-w-[700px] text-muted-foreground md:text-lg">
              Each one of our offices is designed to inspire big ideas and build community. Explore our locations around the world.
            </p>
          </div>

          {upcomingLocations.length > 0 && (
            <div className="my-12 max-w-4xl mx-auto">
                <h2 className="text-2xl font-light tracking-tight mb-2">Coming in mid-2026</h2>
                <p className="text-muted-foreground mb-6">We are excited to announce our global expansion with new offices opening soon.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-left">
                    {upcomingLocations.map(loc => (
                        <div key={loc.name} className="p-4 rounded-lg border">
                             <h3 className="font-semibold text-primary">{loc.name}</h3>
                             <p className="text-sm text-muted-foreground">{loc.city}</p>
                             <p className="text-xs text-muted-foreground/80">{loc.region}</p>
                        </div>
                    ))}
                </div>
                 <Separator className="my-12" />
            </div>
          )}


          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as Region)} className="w-full max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-5 bg-transparent p-0">
              {Object.keys(locationsByRegion).map((region) => (
                <TabsTrigger key={region} value={region} className="text-muted-foreground data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                  {region}
                </TabsTrigger>
              ))}
            </TabsList>
            
            <div className="mt-8 relative h-96">
                <Image
                    key={activeTab}
                    src={activeRegionData.image.src}
                    alt={`${activeTab} map`}
                    fill
                    className="object-cover rounded-lg transition-opacity duration-300"
                    data-ai-hint={activeRegionData.image.hint}
                />
                <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 p-8">
                    <Card className="md:col-span-1 bg-background/80 backdrop-blur-sm">
                        <CardContent className="p-6">
                             <h2 className="text-2xl font-semibold mb-4 text-left">{activeTab}</h2>
                            <div className="space-y-4 text-left">
                                {activeRegionData.offices.length > 0 ? (
                                    activeRegionData.offices.map((loc) => (
                                        <div key={loc.name}>
                                            <div className="flex items-center gap-2">
                                                <h3 className="font-semibold text-primary">{loc.name}</h3>
                                                {loc.status && <Badge variant="secondary">{loc.status}</Badge>}
                                            </div>
                                            <p className="text-muted-foreground">{loc.city}</p>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-muted-foreground">No offices in this region yet.</p>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
