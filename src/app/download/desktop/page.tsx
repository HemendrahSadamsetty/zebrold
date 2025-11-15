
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
import { Monitor } from 'lucide-react';

const formSchema = z.object({
  fullName: z.string().min(1, 'Full name is required.'),
  email: z.string().email('Invalid email address.'),
  currentOS: z.string().min(1, 'Please enter your current operating system.'),
  reason: z.string().min(10, 'Please tell us why you want to download ZebroldOS.'),
});

export default function DownloadDesktopPage() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      email: '',
      currentOS: '',
      reason: '',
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
            <Monitor className="h-8 w-8 text-muted-foreground" />
          </div>
          <CardTitle className="text-3xl font-extralight">ZebroldOS Desktop</CardTitle>
          <CardDescription>
            Fill out the form below to request a download link.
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
              <FormField control={form.control} name="currentOS" render={({ field }) => (
                <FormItem><FormLabel>Current Operating System</FormLabel><FormControl><Input placeholder="e.g., Windows 11, macOS Sonoma" {...field} /></FormControl><FormMessage /></FormItem>
              )}/>
              <FormField control={form.control} name="reason" render={({ field }) => (
                <FormItem>
                  <FormLabel>Why are you interested in ZebroldOS Desktop?</FormLabel>
                  <FormControl>
                    <Textarea placeholder="I'm excited about the AI features..." {...field} />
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
