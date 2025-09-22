import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Search, Plus, MoreHorizontal, Eye, Edit, Send, MessageCircle, CreditCard, Calendar } from "lucide-react";
import { CreateInvoiceForm } from "@/components/invoices/CreateInvoiceForm";

// Sample data
const sampleInvoices = [
  {
    id: 1,
    invoiceNo: "INV202400001",
    clientName: "Rajesh & Priya Sharma",
    issueDate: "2024-01-15",
    dueDate: "2024-01-30",
    amount: 45000,
    paidAmount: 45000,
    dueAmount: 0,
    status: "Paid",
    leadId: "LD001",
    quotationId: "QT202400001"
  },
  {
    id: 2,
    invoiceNo: "INV202400002",
    clientName: "Amit Patel Family",
    issueDate: "2024-01-12",
    dueDate: "2024-01-27",
    amount: 75000,
    paidAmount: 25000,
    dueAmount: 50000,
    status: "Partially Paid",
    leadId: "LD002",
    quotationId: "QT202400002"
  },
  {
    id: 3,
    invoiceNo: "INV202400003",
    clientName: "Sarah Johnson",
    issueDate: "2024-01-10",
    dueDate: "2024-01-25",
    amount: 89000,
    paidAmount: 0,
    dueAmount: 89000,
    status: "Pending",
    leadId: "LD003",
    quotationId: "QT202400003"
  }
];

export default function InvoiceManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "paid":
        return "default";
      case "partially paid":
        return "secondary";
      case "pending":
        return "outline";
      case "overdue":
        return "destructive";
      case "cancelled":
        return "destructive";
      default:
        return "secondary";
    }
  };

  const isOverdue = (dueDate: string, status: string) => {
    if (status.toLowerCase() === "paid") return false;
    return new Date(dueDate) < new Date();
  };

  return (
    <div className="space-y-6">
      {/* Header with search and filters */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search invoices..."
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
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="partially-paid">Partially Paid</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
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
              Create New Invoice
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Invoice</DialogTitle>
            </DialogHeader>
            <CreateInvoiceForm onClose={() => setIsCreateDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Invoices Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b bg-muted/50">
                <tr>
                  <th className="text-left p-4 font-medium">S.No</th>
                  <th className="text-left p-4 font-medium">Invoice No</th>
                  <th className="text-left p-4 font-medium">Client Name</th>
                  <th className="text-left p-4 font-medium">Issue Date</th>
                  <th className="text-left p-4 font-medium">Due Date</th>
                  <th className="text-left p-4 font-medium">Amount</th>
                  <th className="text-left p-4 font-medium">Status</th>
                  <th className="text-left p-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {sampleInvoices.map((invoice, index) => (
                  <tr key={invoice.id} className="hover:bg-muted/50 transition-colors">
                    <td className="p-4 text-sm text-muted-foreground">{index + 1}</td>
                    <td className="p-4">
                      <div className="font-medium">{invoice.invoiceNo}</div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium">{invoice.clientName}</div>
                    </td>
                    <td className="p-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3 w-3 text-muted-foreground" />
                        {new Date(invoice.issueDate).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="p-4 text-sm">
                      <div className={`flex items-center gap-2 ${isOverdue(invoice.dueDate, invoice.status) ? 'text-destructive' : ''}`}>
                        <Calendar className="h-3 w-3" />
                        {new Date(invoice.dueDate).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="space-y-1">
                        <div className="font-bold">₹{invoice.amount.toLocaleString()}</div>
                        {invoice.paidAmount > 0 && (
                          <div className="text-sm">
                            <span className="text-success">Paid: ₹{invoice.paidAmount.toLocaleString()}</span>
                          </div>
                        )}
                        {invoice.dueAmount > 0 && (
                          <div className="text-sm">
                            <span className="text-warning">Due: ₹{invoice.dueAmount.toLocaleString()}</span>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge variant={isOverdue(invoice.dueDate, invoice.status) ? "destructive" : getStatusColor(invoice.status)}>
                        {isOverdue(invoice.dueDate, invoice.status) && invoice.status !== "Paid" ? "Overdue" : invoice.status}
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
                          {invoice.dueAmount > 0 && (
                            <DropdownMenuItem>
                              <CreditCard className="h-4 w-4 mr-2" />
                              Record Payment
                            </DropdownMenuItem>
                          )}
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

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">Total Invoices</div>
              <div className="text-2xl font-bold">{sampleInvoices.length}</div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">Total Amount</div>
              <div className="text-2xl font-bold">
                ₹{sampleInvoices.reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">Paid Amount</div>
              <div className="text-2xl font-bold text-success">
                ₹{sampleInvoices.reduce((sum, inv) => sum + inv.paidAmount, 0).toLocaleString()}
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">Due Amount</div>
              <div className="text-2xl font-bold text-warning">
                ₹{sampleInvoices.reduce((sum, inv) => sum + inv.dueAmount, 0).toLocaleString()}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Empty state */}
      {sampleInvoices.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
                <CreditCard className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-medium">No invoices found</h3>
                <p className="text-muted-foreground">Create your first invoice to get started.</p>
              </div>
              <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Create New Invoice
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Create New Invoice</DialogTitle>
                  </DialogHeader>
                  <CreateInvoiceForm onClose={() => setIsCreateDialogOpen(false)} />
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}