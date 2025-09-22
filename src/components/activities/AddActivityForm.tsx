import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface AddActivityFormProps {
  onClose: () => void;
}

export function AddActivityForm({ onClose }: AddActivityFormProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Activity Name*</Label>
          <Input id="name" placeholder="e.g., River Rafting" />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="slug">URL Slug*</Label>
          <Input id="slug" placeholder="activity-name" />
        </div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="description">Description*</Label>
        <Textarea id="description" placeholder="Describe the activity..." className="min-h-24" />
      </div>

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button onClick={onClose}>Save Activity</Button>
      </div>
    </div>
  );
}