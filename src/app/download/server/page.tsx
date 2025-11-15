
'use client';

import { useForm } from 'react-hook-form';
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
import { Server } from 'lucide-react';

const formSchema = z.object({
  fullName: z.string().min(1, 'Full name is required.'),
  email: z.string().email('Invalid email address.'),
  useCase: z.string().min(1, 'Please describe your intended use case.'),
  experience: z.string().min(10, 'Please tell us about your server management experience.'),
});

export default function DownloadServerPage() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      email: '',
      useCase: '',
      experience: '',
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log(values);
    alert('Thank you! If eligible, you will receive a download link via email shortly.');
    form.reset();
  };

  return (
    <div className="container mx-auto max-w-2xl p-4 md:p-8 flex min-h-[calc(100vh-128px)] items-center">
      <Card className="w-full">
        <CardHeader className="text-center">
          <div className="mx-auto bg-muted rounded-full p-3 w-fit mb-2">
            <Server className="h-8 w-8 text-muted-foreground" />
          </div>
          <CardTitle className="text-3xl font-extralight">ZebroldOS Server</CardTitle>
          <CardDescription>
            Fill out the form below to request a download link for our server edition.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField control={form.control} name="fullName" render={({ field }) => (
                <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="John Doe" {...field} /></FormControl><FormMessage /></FormItem>
              )}/>
              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem><FormLabel>Email</FormLabel><FormControl><Input placeholder="name@example.com" {...field} /></FormControl><FormMessage /></FormItem>
              )}/>
              <FormField control={form.control} name="useCase" render={({ field }) => (
                <FormItem><FormLabel>Intended Use Case</FormLabel><FormControl><Input placeholder="e.g., Web Hosting, AI/ML Workloads, Game Server" {...field} /></FormControl><FormMessage /></FormItem>
              )}/>
              <FormField control={form.control} name="experience" render={({ field }) => (
                <FormItem>
                  <FormLabel>Describe your experience with server administration</FormLabel>
                  <FormControl>
                    <Textarea placeholder="I have been managing Linux servers for 5 years..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}/>
              <Button type="submit" className="w-full" size="lg" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Submitting...' : 'Request Download'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
