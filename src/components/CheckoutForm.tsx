'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from 'next/image';
import {
  CardElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2, QrCode } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(1, 'Name is required.'),
  email: z.string().email('Invalid email address.'),
});

interface CheckoutFormProps {
  courseTitle: string;
  coursePrice: number;
  onPaymentSuccess: () => void;
}

export function CheckoutForm({ courseTitle, coursePrice, onPaymentSuccess }: CheckoutFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);

    if (paymentMethod === 'card') {
      if (!stripe || !elements) {
        console.error('Stripe.js has not yet loaded.');
        setIsLoading(false);
        return;
      }
      const cardElement = elements.getElement(CardElement);
      if (!cardElement) {
          setIsLoading(false);
          return;
      }
    }

    // This is a mock payment flow.
    // In a real application, you would create a payment intent on your server
    // and use the client secret to confirm the payment on the client.
    setTimeout(() => {
        console.log('Simulating payment processing for:', values);
        toast({
            title: "Payment Successful!",
            description: `You have successfully enrolled in "${courseTitle}".`,
        });
        setIsLoading(false);
        onPaymentSuccess();
    }, 2000);
  };

  const cardElementOptions = {
    style: {
      base: {
        color: 'hsl(var(--foreground))',
        fontFamily: '"Inter", sans-serif',
        fontSmoothing: 'antialiased',
        fontSize: '16px',
        '::placeholder': {
          color: 'hsl(var(--muted-foreground))',
        },
      },
      invalid: {
        color: 'hsl(var(--destructive))',
        iconColor: 'hsl(var(--destructive))',
      },
    },
  };

  return (
    <Card className="w-full border-0 shadow-none">
      <CardHeader>
        <CardTitle>Enroll in {courseTitle}</CardTitle>
        <CardDescription>
          Complete your payment of ₹{coursePrice} to get instant access.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="name@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <Tabs defaultValue="card" className="w-full" onValueChange={setPaymentMethod}>
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="card">Card</TabsTrigger>
                    <TabsTrigger value="upi">UPI / QR Code</TabsTrigger>
                </TabsList>
                <TabsContent value="card">
                     <FormItem className="mt-6">
                        <FormLabel>Card Details</FormLabel>
                        <div className="p-3 border rounded-md">
                            <CardElement options={cardElementOptions} />
                        </div>
                    </FormItem>
                </TabsContent>
                <TabsContent value="upi">
                    <div className="mt-6 flex flex-col items-center justify-center rounded-lg border p-6">
                        <p className="text-sm text-muted-foreground mb-4">Scan the QR code with your UPI app</p>
                        <div className="relative h-40 w-40 bg-muted flex items-center justify-center rounded-md">
                            <QrCode className="h-20 w-20 text-muted-foreground/50" />
                            {/* In a real app, you would generate a QR code image */}
                             <Image 
                                src="https://picsum.photos/seed/qr/200/200" 
                                alt="Placeholder QR Code" 
                                layout="fill" 
                                className="opacity-20"
                                data-ai-hint="qr code"
                            />
                        </div>
                    </div>
                </TabsContent>
            </Tabs>

            <Button type="submit" className="w-full" size="lg" disabled={!stripe || isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? 'Processing...' : `Pay ₹${coursePrice}`}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
