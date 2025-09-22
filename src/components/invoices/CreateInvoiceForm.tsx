import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface CreateInvoiceFormProps {
  onClose: () => void;
}

export function CreateInvoiceForm({ onClose }: CreateInvoiceFormProps) {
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
          <Label htmlFor="quotationSelect">Select Quotation</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Choose quotation" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="qt1">QT202400001</SelectItem>
              <SelectItem value="qt2">QT202400002</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button onClick={onClose}>Create Invoice</Button>
      </div>
    </div>
  );
}