"use client";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Empty,
  EmptyContent,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { useCheckUserProfileCompleted } from "@/data/data-hooks/use-users";
import { UserCheck } from "lucide-react";

import Link from "next/link";

const ProfileCompleted = () => {
  const { isLoading, data: profile, error } = useCheckUserProfileCompleted();

  return (
    <div className="min-h-screen flex items-center justify-center">
      {isLoading && (
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-gray-200 border-t-primary rounded-full animate-spin mx-auto" />

          <p>Checking your profile...</p>
        </div>
      )}

      {error && <p>Error Verifying Profile</p>}

      {profile?.isProfileCompleted ? (
        <>
          <div className="flex justify-center gap-1.5 items-center">
            <Card>
              <CardContent>
                <Empty>
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <UserCheck />
                    </EmptyMedia>
                    <EmptyTitle>User Profile Completed</EmptyTitle>
                  </EmptyHeader>
                  <EmptyContent className="flex-row justify-center gap-2">
                    <Button>
                      <Link href="/dashboard">Go to dashboard</Link>
                    </Button>
                  </EmptyContent>
                  {/* <Button variant="link" className="text-muted-foreground" size="sm" nativeButton={false} render={<a href="#">Learn More <ArrowUpRightIcon /></a>} /> */}
                </Empty>
              </CardContent>
            </Card>
          </div>
        </>
      ) : (
        <>
          <Card>
            <CardContent>
              <Alert>
                <AlertTitle>Profile Completion Successful</AlertTitle>
                <AlertDescription>
                  Sorry but Your Verification wasn not successfull!
                </AlertDescription>
              </Alert>

              <Button>
                <Link href="/dashboard">Go to dashboard</Link>
              </Button>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
};

export default ProfileCompleted;
