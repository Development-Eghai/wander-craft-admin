import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface AddBookingFormProps {
  onClose: () => void;
}

export function AddBookingForm({ onClose }: AddBookingFormProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="clientName">Client Name*</Label>
          <Input id="clientName" placeholder="Enter client name" />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="email">Email*</Label>
          <Input id="email" type="email" placeholder="client@email.com" />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="phone">Phone*</Label>
          <Input id="phone" placeholder="+91 98765 43210" />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="tripTitle">Trip Title*</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select trip" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="kerala">Kerala Backwaters</SelectItem>
              <SelectItem value="goa">Goa Beach Resort</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button onClick={onClose}>Save Booking</Button>
      </div>
    </div>
  );
}