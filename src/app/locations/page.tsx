'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Image from 'next/image';

const locationsByRegion = {
  'Asia Pacific': [
    { name: 'Head Office', city: 'Vishakapatnam, India' },
    { name: 'Mobile Software', city: 'Seoul, South Korea' },
  ],
  'Europe': [
    { name: 'Automobiles Main Branch', city: 'Frankfurt, Germany' },
  ],
  'North America': [],
  'Latin America': [],
  'Africa & Middle East': [],
};

type Region = keyof typeof locationsByRegion;

export default function LocationsPage() {
  const [activeTab, setActiveTab] = useState<Region>('Asia Pacific');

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

          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as Region)} className="w-full max-w-4xl mx-auto mt-12">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-5 bg-transparent p-0">
              {Object.keys(locationsByRegion).map((region) => (
                <TabsTrigger key={region} value={region} className="text-muted-foreground data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                  {region}
                </TabsTrigger>
              ))}
            </TabsList>
            
            <div className="mt-8 relative">
                <Image
                    src="https://picsum.photos/seed/map/1200/600"
                    alt="World map"
                    fill
                    className="object-cover rounded-lg"
                    data-ai-hint="world map"
                />
                <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 p-8">
                    <Card className="md:col-span-1 bg-background/80 backdrop-blur-sm">
                        <CardContent className="p-6">
                             <h2 className="text-2xl font-semibold mb-4 text-left">{activeTab}</h2>
                            <div className="space-y-4 text-left">
                                {locationsByRegion[activeTab].length > 0 ? (
                                    locationsByRegion[activeTab].map((loc) => (
                                        <div key={loc.name}>
                                            <h3 className="font-semibold text-primary">{loc.name}</h3>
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
