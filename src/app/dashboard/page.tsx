
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { doc, serverTimestamp, collection, setDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { useUser, useFirestore, useDoc, useMemoFirebase, addDocumentNonBlocking, updateDocumentNonBlocking, setDocumentNonBlocking } from '@/firebase';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, Calendar, MapPin } from 'lucide-react';

const agreementText = `
This End-User License Agreement ("EULA") is a legal agreement between you and Zebrold Systems Inc.

This EULA governs your acquisition and use of our ZebroldOS software ("Software") directly from Zebrold Systems Inc. or indirectly through a Zebrold Systems Inc. authorized reseller or distributor (a "Reseller").

Please read this EULA carefully before completing the installation process and using the ZebroldOS software. It provides a license to use the ZebroldOS software and contains warranty information and liability disclaimers.

If you register for a free trial of the ZebroldOS software, this EULA will also govern that trial. By clicking "accept" or installing and/or using the ZebroldOS software, you are confirming your acceptance of the Software and agreeing to become bound by the terms of this EULA.

If you are entering into this EULA on behalf of a company or other legal entity, you represent that you have the authority to bind such entity and its affiliates to these terms and conditions. If you do not have such authority or if you do not agree with the terms and conditions of this EULA, do not install or use the Software, and you must not accept this EULA.
`;

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();
  const [isSigning, setIsSigning] = useState(false);

  const userDocRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);
  const { data: userData, isLoading: isUserDocLoading } = useDoc(userDocRef);

  const appointmentDocRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(collection(firestore, 'appointments'), user.uid);
  }, [firestore, user]);
  const { data: appointmentData, isLoading: isAppointmentLoading } = useDoc(appointmentDocRef);


  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const handleSignAgreement = async () => {
    if (!user || !firestore) return;
    setIsSigning(true);

    const agreementData = {
      userId: user.uid,
      signedAt: serverTimestamp(),
      version: '1.0',
    };
    const agreementsColRef = collection(firestore, 'agreements');
    addDocumentNonBlocking(agreementsColRef, agreementData);

    const assignedPhoneNumber = `+1-555-${Math.floor(1000 + Math.random() * 9000)}`;
    const appointmentDate = new Date();
    appointmentDate.setDate(appointmentDate.getDate() + 7); // Schedule for one week from now
    
    const userUpdateData = {
        hasSignedAgreement: true,
        assignedPhoneNumber,
    };
    const userDocToUpdate = doc(firestore, 'users', user.uid);
    updateDocumentNonBlocking(userDocToUpdate, userUpdateData);

    const appointmentData = {
        userId: user.uid,
        scheduledAt: appointmentDate.toISOString(),
        status: 'scheduled',
        location: 'Zebrold Systems HQ',
    };
    const appointmentDocToUpdate = doc(firestore, 'appointments', user.uid);
    // Using setDoc non-blocking because we know the doc ID.
    setDocumentNonBlocking(doc(firestore, 'appointments', user.uid), appointmentData, { merge: true });


    setIsSigning(false);
  };

  if (isUserLoading || isUserDocLoading) {
    return <div className="flex h-screen items-center justify-center">Loading dashboard...</div>;
  }

  if (!user) {
    return null; // Redirect is handled in useEffect
  }
  
  if (userData?.userType !== 'client') {
      return (
          <div className="flex h-screen items-center justify-center">
              <p>Access Denied. This dashboard is for clients only.</p>
        </div>
    )
  }

  return (
    <div className="flex min-h-[calc(100vh-128px)] items-center justify-center p-4">
      <div className="container mx-auto max-w-4xl">
        <h1 className="mb-4 text-4xl font-extralight">Client Dashboard</h1>
        <p className="text-muted-foreground mb-8">Welcome, {userData?.firstName || 'Client'}. Here's your personalized space.</p>

        <div className="grid gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Welcome to ZebroldOS</CardTitle>
              <CardDescription>Your journey into the future of operating systems starts now.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>ZebroldOS is a revolutionary, AI-integrated operating system designed to make your digital life more intuitive, efficient, and seamless. From your mobile to your car, ZebroldOS creates a unified experience.</p>
              <h3 className="font-semibold">How to Use:</h3>
              <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                <li>Explore the 'Automobiles' and 'Mobiles' sections to learn about platform-specific features.</li>
                <li>Use natural language to command your OS.</li>
                <li>Allow the AI to learn your habits for a personalized experience.</li>
              </ul>
            </CardContent>
          </Card>

          {userData?.hasSignedAgreement ? (
            <Card>
              <CardHeader>
                <CardTitle>Onboarding Complete</CardTitle>
                <CardDescription>You're all set. Here are your details.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                  <div className="flex items-center gap-4">
                      <Phone className="h-6 w-6 text-muted-foreground" />
                      <div>
                          <p className="font-semibold">Your Assigned Phone Number</p>
                          <p className="text-lg font-mono text-primary">{userData.assignedPhoneNumber || 'Generating...'}</p>
                      </div>
                  </div>
                  {isAppointmentLoading && <p>Loading appointment...</p>}
                  {appointmentData && (
                      <>
                        <div className="flex items-center gap-4">
                            <Calendar className="h-6 w-6 text-muted-foreground" />
                            <div>
                                <p className="font-semibold">Your Appointment</p>
                                <p className="text-lg text-primary">{new Date(appointmentData.scheduledAt).toLocaleString()}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <MapPin className="h-6 w-6 text-muted-foreground" />
                            <div>
                                <p className="font-semibold">Location</p>
                                <p className="text-lg text-primary">{appointmentData.location}</p>
                            </div>
                        </div>
                      </>
                  )}
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Sign the Agreement</CardTitle>
                <CardDescription>Please review and sign the agreement to proceed.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  readOnly
                  value={agreementText}
                  className="h-48 max-h-64 text-xs bg-muted/50"
                />
                <Button onClick={handleSignAgreement} disabled={isSigning || !user} className="w-full">
                  {isSigning ? 'Processing...' : 'Digitally Sign and Get Appointment'}
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
