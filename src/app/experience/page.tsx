
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { PlusCircle, Trash2 } from 'lucide-react';
import { useUser } from '@/firebase';

const deviceSchema = z.object({
  type: z.string().min(1, 'Device type is required.'),
  model: z.string().min(1, 'Model name is required.'),
});

const formSchema = z.object({
  currentOS: z.string().min(1, 'Operating system is required.'),
  experience: z.string().min(20, 'Please provide at least a brief description of your experience.'),
  devices: z.array(deviceSchema).min(1, 'Please add at least one device.'),
  featureImportance: z.object({
    performance: z.number().min(1).max(10),
    battery: z.number().min(1).max(10),
    security: z.number().min(1).max(10),
    customization: z.number().min(1).max(10),
  }),
  desiredFeatures: z.string().optional(),
});

export default function ExperiencePage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      currentOS: '',
      experience: '',
      devices: [{ type: 'Phone', model: '' }],
      featureImportance: {
        performance: 5,
        battery: 5,
        security: 5,
        customization: 5,
      },
      desiredFeatures: '',
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'devices',
  });
  
  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    // Here you would typically send the data to your backend/Firestore
    console.log(values);
    alert('Thank you for your feedback! Your submission has been received.');
    form.reset();
  };
  
  if (isUserLoading || !user) {
      return <div className="flex h-screen items-center justify-center">Loading...</div>;
  }

  return (
    <div className="container mx-auto max-w-4xl p-4 md:p-8">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-3xl font-extralight">Share Your Experience</CardTitle>
          <CardDescription>
            Help us build the next generation of software by telling us about your devices and what you value most.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              
              <FormField
                control={form.control}
                name="currentOS"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg font-medium">What is your primary mobile operating system?</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Android 14, iOS 17" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="experience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg font-medium">Describe your experience with it</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="What do you like? What frustrates you? Be as detailed as you like."
                        className="min-h-[120px]"
                        {...field}
                      />
    
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div>
                <FormLabel className="text-lg font-medium">Your Devices</FormLabel>
                <FormDescription className="mb-4">List the mobile devices you use regularly.</FormDescription>
                <div className="space-y-4">
                  {fields.map((field, index) => (
                    <div key={field.id} className="flex items-end gap-4">
                      <FormField
                        control={form.control}
                        name={`devices.${index}.type`}
                        render={({ field }) => (
                          <FormItem className="flex-1">
                            <FormLabel>Type</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., Phone, Tablet" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name={`devices.${index}.model`}
                        render={({ field }) => (
                          <FormItem className="flex-1">
                            <FormLabel>Model</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., Pixel 8, iPhone 15 Pro" {...field} />
                            </FormControl>
                             <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)} disabled={fields.length <= 1}>
                        <Trash2 className="h-5 w-5 text-destructive" />
                      </Button>
                    </div>
                  ))}
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={() => append({ type: '', model: '' })}
                >
                  <PlusCircle className="mr-2 h-4 w-4" /> Add Device
                </Button>
              </div>

              <div>
                 <FormLabel className="text-lg font-medium">What's Important to You?</FormLabel>
                 <FormDescription className="mb-4">Rate the importance of these aspects on a scale of 1 to 10.</FormDescription>
                 <div className="space-y-6">
                    <FormField
                      control={form.control}
                      name="featureImportance.performance"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Performance & Speed ({field.value})</FormLabel>
                          <FormControl>
                            <Slider
                              min={1}
                              max={10}
                              step={1}
                              defaultValue={[field.value]}
                              onValueChange={(value) => field.onChange(value[0])}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="featureImportance.battery"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Battery Life ({field.value})</FormLabel>
                          <FormControl>
                            <Slider
                              min={1}
                              max={10}
                              step={1}
                              defaultValue={[field.value]}
                              onValueChange={(value) => field.onChange(value[0])}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name="featureImportance.security"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Security & Privacy ({field.value})</FormLabel>
                          <FormControl>
                            <Slider
                              min={1}
                              max={10}
                              step={1}
                              defaultValue={[field.value]}
                              onValueChange={(value) => field.onChange(value[0])}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name="featureImportance.customization"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Customization & Personalization ({field.value})</FormLabel>
                          <FormControl>
                            <Slider
                              min={1}
                              max={10}
                              step={1}
                              defaultValue={[field.value]}
                              onValueChange={(value) => field.onChange(value[0])}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                 </div>
              </div>

              <FormField
                control={form.control}
                name="desiredFeatures"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg font-medium">What's one feature you wish your phone had?</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe a dream feature or an improvement you'd love to see."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" size="lg" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Submitting...' : 'Submit My Experience'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
