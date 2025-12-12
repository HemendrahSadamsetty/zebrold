
'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';

const locationsByRegion = {
  'Asia Pacific': {
    image: {
        src: 'https://picsum.photos/seed/asia/600/400',
        hint: 'asia cityscape',
    },
    offices: [
      { name: 'Headquarters & regional office', city: 'Bangalore, India', status: 'Opening Soon' },
    ],
  },
  'Australia': {
    image: {
        src: 'https://picsum.photos/seed/australia/600/400',
        hint: 'australia landmark',
    },
    offices: [
      { name: 'QPUs processing plant', city: 'Sydney, Australia', status: 'Opening Soon' },
    ],
  },
  'Europe': {
    image: {
        src: 'https://picsum.photos/seed/europe/600/400',
        hint: 'europe architecture',
    },
    offices: [],
  },
  'North America': {
    image: {
        src: 'https://picsum.photos/seed/northamerica/600/400',
        hint: 'america city',
    },
      offices: [],
  },
  'Latin America': {
    image: {
        src: 'https://picsum.photos/seed/latinamerica/600/400',
        hint: 'latin america',
    },
      offices: [],
  },
  'Africa & Middle East': {
    image: {
        src: 'https://picsum.photos/seed/africa/600/400',
        hint: 'africa landscape',
    },
      offices: [],
  },
};

const cityDescriptions = [
    {
        city: 'Bangalore, India',
        description: 'Our global headquarters is situated in the heart of India’s Silicon Valley. This office drives our software innovation and serves as the central hub for our operations across the Asia-Pacific region.',
    },
    {
        city: 'Sydney, Australia',
        description: 'Home to our state-of-the-art quantum processing unit (QPU) fabrication plant, our Sydney facility is where the future of quantum computing is being built, pushing the boundaries of what’s possible.',
    }
]

type Region = keyof typeof locationsByRegion;


export default function LocationsPage() {
  const [activeTab, setActiveTab] = useState<Region>('Asia Pacific');

  const activeRegionData = locationsByRegion[activeTab];

  return (
    <div className="w-full bg-background text-foreground">
      <section className="flex flex-col items-center p-6 pt-24 text-center md:p-10 md:pt-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4">
            <h1 className="text-5xl font-extralight tracking-tight sm:text-6xl md:text-7xl/none">
              Our locations
            </h1>
            <p className="max-w-[700px] text-muted-foreground md:text-lg">
              Each one of our offices is designed to inspire big ideas and build community. Explore our locations around the world.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full border-t p-6 md:p-10">
        <div className="container px-4 md:px-6">
             <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
                {cityDescriptions.map((city) => (
                    <Card key={city.city} className="overflow-hidden">
                        <CardContent className="p-6 text-left">
                            <h3 className="text-xl font-semibold">{city.city}</h3>
                            <p className="mt-2 text-muted-foreground">{city.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
      </section>

      <section className="flex flex-col items-center p-6 text-center md:p-10 border-t">
        <div className="container px-4 md:px-6">
           <div className="flex flex-col items-center space-y-4">
             <h2 className="text-3xl font-light tracking-tighter sm:text-4xl md:text-5xl">
              Regional Presence
            </h2>
            <p className="max-w-[700px] text-muted-foreground md:text-lg">
                Select a region to see our office details and local presence.
            </p>
          </div>
          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as Region)} className="w-full max-w-5xl mx-auto mt-12">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-6 bg-transparent p-0">
              {Object.keys(locationsByRegion).map((region) => (
                <TabsTrigger key={region} value={region} className="text-muted-foreground data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                  {region}
                </TabsTrigger>
              ))}
            </TabsList>
            
            <div className="mt-8">
                <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
                    <Card className="md:col-span-1 overflow-hidden">
                        <div className="relative h-56 w-full">
                            <Image
                                src={activeRegionData.image.src}
                                alt={`${activeTab} region`}
                                fill
                                className="object-cover"
                                data-ai-hint={activeRegionData.image.hint}
                            />
                        </div>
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
