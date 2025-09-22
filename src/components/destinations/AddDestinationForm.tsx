import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface AddDestinationFormProps {
  onClose: () => void;
}

export function AddDestinationForm({ onClose }: AddDestinationFormProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="title">Destination Name*</Label>
          <Input id="title" placeholder="e.g., Kerala, Switzerland" />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="subtitle">Subtitle*</Label>
          <Input id="subtitle" placeholder="Short description" />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="destinationType">Destination Type*</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="domestic">Domestic</SelectItem>
              <SelectItem value="international">International</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="primaryDestination">Primary Destination</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select primary destination" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="india">India</SelectItem>
              <SelectItem value="europe">Europe</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="slug">URL Slug*</Label>
          <Input id="slug" placeholder="destination-name" />
        </div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="about">About/Overview</Label>
        <Textarea id="about" placeholder="Write about the destination..." className="min-h-32" />
      </div>

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button onClick={onClose}>Save Destination</Button>
      </div>
    </div>
  );
}