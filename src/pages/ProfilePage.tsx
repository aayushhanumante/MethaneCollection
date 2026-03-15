import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { User, Mail, Shield, Key, Smartphone } from "lucide-react";

const ProfilePage = () => {
  // ==========================================
  // NOTE: 
  // Fetch user data from Firebase Auth and Firestore here.
  // Bind these inputs to React state so the user can update their profile.
  // ==========================================

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-700">
      
      {/* Header Section */}
      <div className="flex items-center gap-4 animate-in slide-in-from-left-4 fade-in duration-500">
        <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center border-2 border-primary/20">
          <User className="h-10 w-10 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-foreground">System Administrator</h1>
          <div className="flex items-center gap-2 mt-1">
            {/* Clearance badge removed */}
            <span className="text-sm text-muted-foreground">ID: BIO-88492</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        
        {/* Personal Details Form */}
        <Card className="md:col-span-2 animate-in slide-in-from-right-8 fade-in duration-500" style={{ animationDelay: "100ms", animationFillMode: "both" }}>
          <CardHeader>
            <CardTitle>User Details</CardTitle>
            <CardDescription>Update your personal monitoring info.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>First Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input defaultValue="Admin" className="pl-9" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Last Name</Label>
                <Input defaultValue="User" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input defaultValue="admin@bioharvest.io" type="email" className="pl-9" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Contact Number</Label>
              <div className="relative">
                <Smartphone className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input defaultValue="+1 (555) 019-2834" type="tel" className="pl-9" />
              </div>
            </div>
            <Button className="mt-2 w-full sm:w-auto">Save Changes</Button>
          </CardContent>
        </Card>

        {/* Security & Access Panel */}
        <div className="space-y-6">
          <Card className="animate-in slide-in-from-right-8 fade-in duration-500" style={{ animationDelay: "200ms", animationFillMode: "both" }}>
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Shield className="h-5 w-5 text-primary" />
                Security Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg bg-card">
                <div>
                  <p className="font-medium text-sm">2-Factor Auth</p>
                  <p className="text-xs text-muted-foreground">Highly recommended</p>
                </div>
                <Badge variant="outline" className="border-green-500 text-green-500 bg-green-500/10 animate-pulse">Active</Badge>
              </div>
              <Button variant="outline" className="w-full gap-2">
                <Key className="h-4 w-4" /> Change Password
              </Button>
            </CardContent>
          </Card>

          <Card className="animate-in slide-in-from-right-8 fade-in duration-500" style={{ animationDelay: "300ms", animationFillMode: "both" }}>
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Recent Sessions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1">
                <p className="text-sm font-medium flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-green-500" /> Mac OS • Chrome
                </p>
                <p className="text-xs text-muted-foreground pl-4">Mumbai, India (Current)</p>
              </div>
              <div className="h-px bg-border" />
              <div className="space-y-1">
                <p className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
                  <span className="h-2 w-2 rounded-full bg-muted-foreground" /> iOS • Safari
                </p>
                <p className="text-xs text-muted-foreground pl-4">Mumbai, India (Yesterday)</p>
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
};

export default ProfilePage;