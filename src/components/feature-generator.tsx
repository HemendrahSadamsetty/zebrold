'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateDescriptionAction } from '@/app/actions';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2, Sparkles } from 'lucide-react';

const formSchema = z.object({
  featureName: z.string().min(3, 'Feature name must be at least 3 characters.'),
  featureDescription: z.string().min(10, 'Description must be at least 10 characters.'),
});

type FormValues = z.infer<typeof formSchema>;

export default function FeatureGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      featureName: '',
      featureDescription: '',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setResult(null);

    const response = await generateDescriptionAction(values);

    setIsLoading(false);

    if (response.success && response.data) {
      setResult(response.data.conciseDescription);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error generating description',
        description: response.error || 'An unexpected error occurred.',
      });
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wand2 className="h-6 w-6 text-primary" />
            <span>AI Feature Description Generator</span>
          </CardTitle>
          <CardDescription>
            Enter your AI feature's name and a detailed description. Our AI will craft a concise, engaging summary for
            you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="featureName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Feature Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Predictive Caching" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="featureDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Detailed Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe what your feature does, its benefits, and how it works..."
                        className="min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  'Generate Description'
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="flex min-h-[400px] items-center justify-center rounded-xl border-2 border-dashed bg-card p-4">
        {isLoading && (
          <div className="flex flex-col items-center gap-4 text-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <h3 className="text-xl font-semibold">AI is thinking...</h3>
            <p className="text-muted-foreground">Crafting the perfect description for '{form.getValues('featureName')}'</p>
          </div>
        )}
        {!isLoading && result && (
          <Card className="w-full border-0 bg-transparent shadow-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-primary" />
                <span>Generated Description</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-medium">{result}</p>
            </CardContent>
          </Card>
        )}
        {!isLoading && !result && (
          <div className="flex flex-col items-center gap-4 text-center">
            <Sparkles className="h-12 w-12 text-muted-foreground" />
            <h3 className="text-xl font-semibold text-muted-foreground">Your AI-generated description will appear here.</h3>
            <p className="text-muted-foreground">Fill out the form and click 'Generate' to see the magic happen!</p>
          </div>
        )}
      </div>
    </div>
  );
}
