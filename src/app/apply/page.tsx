'use client';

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
import { PlusCircle, Trash2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const workExperienceSchema = z.object({
  company: z.string().min(1, 'Company name is required.'),
  role: z.string().min(1, 'Role is required.'),
  duration: z.string().min(1, 'Duration is required.'),
  description: z.string().min(1, 'Description is required.'),
  projectDetails: z.string().min(20, 'Please describe a key project.'),
  problemDetails: z.string().min(20, 'Please describe a problem you solved.'),
});

const educationSchema = z.object({
  institution: z.string().min(1, 'Institution is required.'),
  degree: z.string().min(1, 'Degree is required.'),
  graduationYear: z.string().min(4, 'Year is required.'),
});

const formSchema = z.object({
  fullName: z.string().min(1, 'Full name is required.'),
  email: z.string().email('Invalid email address.'),
  phone: z.string().min(1, 'Phone number is required.'),
  address: z.string().min(1, 'Address is required.'),
  professionalSummary: z.string().min(50, 'Please provide a summary of at least 50 characters.'),
  workExperience: z.array(workExperienceSchema).min(1, 'Please add at least one work experience.'),
  education: z.array(educationSchema).min(1, 'Please add at least one education entry.'),
  skills: z.string().min(10, 'Please list some of your skills.'),
  personalInterests: z.string().min(10, 'Please tell us about your interests.'),
  careerGoals: z.string().min(20, 'Please describe your career goals.'),
  motivation: z.string().min(20, 'What motivates you to join our company?'),
  problemSolving: z.string().min(20, "Describe a complex problem you've solved."),
  teamwork: z.string().min(20, "Describe your ideal team environment."),
  feedback: z.string().min(20, "How do you handle constructive feedback?"),
  learning: z.string().min(20, "How do you stay up-to-date with new technologies?"),
  achievement: z.string().min(20, "What is your greatest professional achievement?"),
  cv: z.any().refine((files) => files?.length == 1, 'CV is required.'),
});

export default function ApplyPage() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      professionalSummary: '',
      workExperience: [{ company: '', role: '', duration: '', description: '', projectDetails: '', problemDetails: '' }],
      education: [{ institution: '', degree: '', graduationYear: '' }],
      skills: '',
      personalInterests: '',
      careerGoals: '',
      motivation: '',
      problemSolving: '',
      teamwork: '',
      feedback: '',
      learning: '',
      achievement: '',
    },
  });

  const { fields: workFields, append: appendWork, remove: removeWork } = useFieldArray({
    control: form.control,
    name: 'workExperience',
  });

  const { fields: eduFields, append: appendEdu, remove: removeEdu } = useFieldArray({
    control: form.control,
    name: 'education',
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log(values);
    alert('Thank you for your application! We will get back to you soon.');
    form.reset();
  };

  return (
    <div className="container mx-auto max-w-4xl p-4 md:p-8">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-3xl font-extralight">Apply for a Job</CardTitle>
          <CardDescription>
            Join the team building the future. Fill out the application below.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">
              
              {/* Personal Information */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Personal Information</h3>
                <div className="space-y-4">
                  <FormField control={form.control} name="fullName" render={({ field }) => (
                    <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="John Doe" {...field} /></FormControl><FormMessage /></FormItem>
                  )}/>
                  <div className="grid md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="email" render={({ field }) => (
                        <FormItem><FormLabel>Email</FormLabel><FormControl><Input placeholder="name@example.com" {...field} /></FormControl><FormMessage /></FormItem>
                    )}/>
                    <FormField control={form.control} name="phone" render={({ field }) => (
                        <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input placeholder="+1 (555) 123-4567" {...field} /></FormControl><FormMessage /></FormItem>
                    )}/>
                  </div>
                  <FormField control={form.control} name="address" render={({ field }) => (
                    <FormItem><FormLabel>Full Address</FormLabel><FormControl><Input placeholder="123 Main St, Anytown, USA" {...field} /></FormControl><FormMessage /></FormItem>
                  )}/>
                </div>
              </div>
              <Separator />

              {/* Professional Summary */}
              <FormField
                control={form.control}
                name="professionalSummary"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xl font-semibold">Professional Summary / Cover Letter</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Tell us about yourself, your career, and why you are a good fit for ZebroldOS." className="min-h-[150px]" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Separator />
              
              {/* Work Experience */}
              <div>
                <FormLabel className="text-xl font-semibold">Work Experience</FormLabel>
                <div className="space-y-6 mt-4">
                  {workFields.map((field, index) => (
                    <div key={field.id} className="p-4 border rounded-lg space-y-4 relative">
                        <div className="grid md:grid-cols-2 gap-4">
                            <FormField control={form.control} name={`workExperience.${index}.company`} render={({ field }) => (
                                <FormItem><FormLabel>Company</FormLabel><FormControl><Input placeholder="Acme Inc." {...field} /></FormControl><FormMessage /></FormItem>
                            )}/>
                             <FormField control={form.control} name={`workExperience.${index}.role`} render={({ field }) => (
                                <FormItem><FormLabel>Role / Title</FormLabel><FormControl><Input placeholder="Software Engineer" {...field} /></FormControl><FormMessage /></FormItem>
                            )}/>
                        </div>
                        <FormField control={form.control} name={`workExperience.${index}.duration`} render={({ field }) => (
                            <FormItem><FormLabel>Duration</FormLabel><FormControl><Input placeholder="e.g., Jan 2020 - Present" {...field} /></FormControl><FormMessage /></FormItem>
                        )}/>
                        <FormField control={form.control} name={`workExperience.${index}.description`} render={({ field }) => (
                            <FormItem><FormLabel>Job Description & Responsibilities</FormLabel><FormControl><Textarea placeholder="Describe your main responsibilities." {...field} /></FormControl><FormMessage /></FormItem>
                        )}/>
                        <FormField control={form.control} name={`workExperience.${index}.projectDetails`} render={({ field }) => (
                            <FormItem><FormLabel>Key Project Details</FormLabel><FormControl><Textarea placeholder="Describe a significant project you worked on in this role." {...field} /></FormControl><FormMessage /></FormItem>
                        )}/>
                        <FormField control={form.control} name={`workExperience.${index}.problemDetails`} render={({ field }) => (
                            <FormItem><FormLabel>Problem Solving Example</FormLabel><FormControl><Textarea placeholder="Describe a specific, challenging problem you solved in this role and how you approached it." {...field} /></FormControl><FormMessage /></FormItem>
                        )}/>
                        <Button type="button" variant="ghost" size="icon" onClick={() => removeWork(index)} disabled={workFields.length <= 1} className="absolute top-2 right-2">
                            <Trash2 className="h-5 w-5 text-destructive" />
                        </Button>
                    </div>
                  ))}
                </div>
                <Button type="button" variant="outline" size="sm" className="mt-4" onClick={() => appendWork({ company: '', role: '', duration: '', description: '', projectDetails: '', problemDetails: '' })}>
                  <PlusCircle className="mr-2 h-4 w-4" /> Add Experience
                </Button>
              </div>
              <Separator />

              {/* Education */}
              <div>
                <FormLabel className="text-xl font-semibold">Education</FormLabel>
                <div className="space-y-4 mt-4">
                  {eduFields.map((field, index) => (
                    <div key={field.id} className="flex items-end gap-4">
                      <FormField control={form.control} name={`education.${index}.institution`} render={({ field }) => (
                        <FormItem className="flex-1"><FormLabel>Institution</FormLabel><FormControl><Input placeholder="University of Tech" {...field} /></FormControl><FormMessage /></FormItem>
                      )}/>
                      <FormField control={form.control} name={`education.${index}.degree`} render={({ field }) => (
                        <FormItem className="flex-1"><FormLabel>Degree/Certificate</FormLabel><FormControl><Input placeholder="B.S. in Computer Science" {...field} /></FormControl><FormMessage /></FormItem>
                      )}/>
                       <FormField control={form.control} name={`education.${index}.graduationYear`} render={({ field }) => (
                        <FormItem><FormLabel>Year</FormLabel><FormControl><Input placeholder="2020" {...field} /></FormControl><FormMessage /></FormItem>
                      )}/>
                      <Button type="button" variant="ghost" size="icon" onClick={() => removeEdu(index)} disabled={eduFields.length <= 1}>
                        <Trash2 className="h-5 w-5 text-destructive" />
                      </Button>
                    </div>
                  ))}
                </div>
                <Button type="button" variant="outline" size="sm" className="mt-4" onClick={() => appendEdu({ institution: '', degree: '', graduationYear: '' })}>
                  <PlusCircle className="mr-2 h-4 w-4" /> Add Education
                </Button>
              </div>
              <Separator />

              {/* Skills and More */}
               <div>
                <h3 className="text-xl font-semibold mb-4">About You</h3>
                <div className="space-y-6">
                  <FormField control={form.control} name="skills" render={({ field }) => (
                    <FormItem><FormLabel>Skills</FormLabel><FormDescription>List your technical and soft skills, separated by commas.</FormDescription><FormControl><Textarea placeholder="React, Next.js, Firebase, Public Speaking..." {...field} /></FormControl><FormMessage /></FormItem>
                  )}/>
                  <FormField control={form.control} name="personalInterests" render={({ field }) => (
                    <FormItem><FormLabel>What are your hobbies and interests outside of work?</FormLabel><FormControl><Textarea placeholder="I enjoy hiking, building custom keyboards, and contributing to open-source projects." {...field} /></FormControl><FormMessage /></FormItem>
                  )}/>
                  <FormField control={form.control} name="careerGoals" render={({ field }) => (
                    <FormItem><FormLabel>What are your long-term career goals?</FormLabel><FormControl><Textarea placeholder="In the next 5 years, I aim to..." {...field} /></FormControl><FormMessage /></FormItem>
                  )}/>
                   <FormField control={form.control} name="motivation" render={({ field }) => (
                    <FormItem><FormLabel>What interests you about working at Zebrold Systems?</FormLabel><FormControl><Textarea placeholder="I am drawn to Zebrold's mission because..." {...field} /></FormControl><FormMessage /></FormItem>
                  )}/>
                  <FormField control={form.control} name="problemSolving" render={({ field }) => (
                    <FormItem><FormLabel>Describe a complex problem you've solved.</FormLabel><FormDescription>Provide an example of a challenging situation and how you approached it.</FormDescription><FormControl><Textarea placeholder="For example, I once had to debug a critical performance issue in a production system..." {...field} /></FormControl><FormMessage /></FormItem>
                  )}/>
                  <FormField control={form.control} name="teamwork" render={({ field }) => (
                    <FormItem><FormLabel>Describe your ideal team environment.</FormLabel><FormDescription>What kind of team culture do you thrive in?</FormDescription><FormControl><Textarea placeholder="I work best in a collaborative environment where ideas are shared freely..." {...field} /></FormControl><FormMessage /></FormItem>
                  )}/>
                  <FormField control={form.control} name="feedback" render={({ field }) => (
                    <FormItem><FormLabel>How do you approach giving and receiving feedback?</FormLabel><FormControl><Textarea placeholder="I believe feedback is crucial for growth and I always try to provide it constructively..." {...field} /></FormControl><FormMessage /></FormItem>
                  )}/>
                  <FormField control={form.control} name="learning" render={({ field }) => (
                    <FormItem><FormLabel>How do you stay up-to-date with new technologies and industry trends?</FormLabel><FormControl><Textarea placeholder="I follow tech blogs, attend webinars, and work on personal projects..." {...field} /></FormControl><FormMessage /></FormItem>
                  )}/>
                  <FormField control={form.control} name="achievement" render={({ field }) => (
                    <FormItem><FormLabel>What do you consider your greatest professional achievement so far?</FormLabel><FormControl><Textarea placeholder="My greatest achievement was leading a project that resulted in..." {...field} /></FormControl><FormMessage /></FormItem>
                  )}/>
                </div>
              </div>
              <Separator />
              
              {/* CV Upload */}
              <FormField
                control={form.control}
                name="cv"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel className="text-xl font-semibold">Upload Your CV/Resume</FormLabel>
                        <FormControl>
                            <Input 
                                type="file" 
                                accept=".pdf,.doc,.docx"
                                onChange={(e) => field.onChange(e.target.files)}
                            />
                        </FormControl>
                        <FormDescription>Please upload your CV in PDF or DOCX format.</FormDescription>
                        <FormMessage />
                    </FormItem>
                )}
              />

              <Button type="submit" className="w-full" size="lg" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Submitting Application...' : 'Submit Application'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
