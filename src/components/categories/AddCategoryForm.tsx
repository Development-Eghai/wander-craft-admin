import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface AddCategoryFormProps {
  onClose: () => void;
}

export function AddCategoryForm({ onClose }: AddCategoryFormProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Category Name*</Label>
          <Input id="name" placeholder="e.g., Honeymoon Packages" />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="slug">URL Slug*</Label>
          <Input id="slug" placeholder="category-name" />
        </div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="description">Description*</Label>
        <Textarea id="description" placeholder="Describe the category..." className="min-h-24" />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="metaTags">Meta Tags</Label>
        <Input id="metaTags" placeholder="keyword1, keyword2, keyword3" />
      </div>

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button onClick={onClose}>Save Category</Button>
      </div>
    </div>
  );
}