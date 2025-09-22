import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface CreateQuotationFormProps {
  onClose: () => void;
}

export function CreateQuotationForm({ onClose }: CreateQuotationFormProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="leadSelect">Select Lead*</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Choose existing lead" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="lead1">Rajesh Sharma - Kerala Trip</SelectItem>
              <SelectItem value="lead2">Amit Patel - Goa Family</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="design">Quotation Design*</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select design" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="modern">Modern</SelectItem>
              <SelectItem value="professional">Professional</SelectItem>
              <SelectItem value="basic">Basic</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button onClick={onClose}>Create Quotation</Button>
      </div>
    </div>
  );
}