import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Search, Plus, MoreHorizontal, Eye, Edit, FileText, Send, MessageCircle, Calendar } from "lucide-react";
import { CreateQuotationForm } from "@/components/quotations/CreateQuotationForm";

// Sample data
const sampleQuotations = [
  {
    id: 1,
    quoteId: "QT202400001",
    leadInfo: {
      name: "Rajesh & Priya Sharma",
      email: "rajesh.sharma@email.com",
      phone: "+91 98765 43210"
    },
    date: "2024-01-15",
    amount: 45000,
    status: "Sent",
    tripTitle: "Kerala Backwaters Honeymoon",
    leadId: "LD001",
    createdAt: "2024-01-15"
  },
  {
    id: 2,
    quoteId: "QT202400002", 
    leadInfo: {
      name: "Amit Patel Family",
      email: "amit.patel@email.com",
      phone: "+91 87654 32109"
    },
    date: "2024-01-12",
    amount: 75000,
    status: "Draft",
    tripTitle: "Goa Family Beach Resort",
    leadId: "LD002",
    createdAt: "2024-01-12"
  },
  {
    id: 3,
    quoteId: "QT202400003",
    leadInfo: {
      name: "Sarah Johnson",
      email: "sarah.johnson@email.com", 
      phone: "+91 76543 21098"
    },
    date: "2024-01-10",
    amount: 89000,
    status: "Accepted",
    tripTitle: "Switzerland Alpine Adventure",
    leadId: "LD003",
    createdAt: "2024-01-10"
  }
];

export default function QuotationManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "sent":
        return "default";
      case "draft":
        return "secondary";
      case "accepted":
        return "default";
      case "rejected":
        return "destructive";
      case "invoiced":
        return "outline";
      default:
        return "secondary";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with search and filters */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search quotations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex gap-2">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="sent">Sent</SelectItem>
                <SelectItem value="accepted">Accepted</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
                <SelectItem value="invoiced">Invoiced</SelectItem>
              </SelectContent>
            </Select>

            <Select value={dateFilter} onValueChange={setDateFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Date Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Dates</SelectItem>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="this-week">This Week</SelectItem>
                <SelectItem value="this-month">This Month</SelectItem>
                <SelectItem value="last-month">Last Month</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create New Quotation
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Quotation</DialogTitle>
            </DialogHeader>
            <CreateQuotationForm onClose={() => setIsCreateDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Quotations Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b bg-muted/50">
                <tr>
                  <th className="text-left p-4 font-medium">S.No</th>
                  <th className="text-left p-4 font-medium">Quote ID</th>
                  <th className="text-left p-4 font-medium">Lead Info</th>
                  <th className="text-left p-4 font-medium">Date</th>
                  <th className="text-left p-4 font-medium">Amount</th>
                  <th className="text-left p-4 font-medium">Status</th>
                  <th className="text-left p-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {sampleQuotations.map((quotation, index) => (
                  <tr key={quotation.id} className="hover:bg-muted/50 transition-colors">
                    <td className="p-4 text-sm text-muted-foreground">{index + 1}</td>
                    <td className="p-4">
                      <div className="space-y-1">
                        <div className="font-medium">{quotation.quoteId}</div>
                        <div className="text-sm text-muted-foreground">{quotation.tripTitle}</div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="space-y-1">
                        <div className="font-medium">{quotation.leadInfo.name}</div>
                        <div className="text-sm text-muted-foreground">{quotation.leadInfo.email}</div>
                        <div className="text-sm text-muted-foreground">{quotation.leadInfo.phone}</div>
                      </div>
                    </td>
                    <td className="p-4 text-sm">
                      {new Date(quotation.date).toLocaleDateString()}
                    </td>
                    <td className="p-4 font-bold">
                      ₹{quotation.amount.toLocaleString()}
                    </td>
                    <td className="p-4">
                      <Badge variant={getStatusColor(quotation.status)}>
                        {quotation.status}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <FileText className="h-4 w-4 mr-2" />
                            Create Invoice
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Send className="h-4 w-4 mr-2" />
                            Send to Email
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <MessageCircle className="h-4 w-4 mr-2" />
                            Send to WhatsApp
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Empty state */}
      {sampleQuotations.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
                <FileText className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-medium">No quotations found</h3>
                <p className="text-muted-foreground">Create your first quotation to get started.</p>
              </div>
              <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Create New Quotation
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Create New Quotation</DialogTitle>
                  </DialogHeader>
                  <CreateQuotationForm onClose={() => setIsCreateDialogOpen(false)} />
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}