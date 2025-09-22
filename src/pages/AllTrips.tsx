import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Search, Plus, MoreHorizontal, Eye, Edit, Trash2, Copy, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";

// Sample data - replace with actual data later
const sampleTrips = [
  {
    id: 1,
    title: "Exotic Kerala Backwaters",
    destination: "Kerala, India",
    destinationType: "Domestic",
    category: "Honeymoon Packages",
    tripType: "Adventure",
    days: 5,
    nights: 4,
    startingPrice: 12999,
    status: "Active",
    createdAt: "2024-01-15"
  },
  {
    id: 2,
    title: "Switzerland Alpine Adventure",
    destination: "Switzerland",
    destinationType: "International", 
    category: "Family Packages",
    tripType: "Nature",
    days: 7,
    nights: 6,
    startingPrice: 89999,
    status: "Draft",
    createdAt: "2024-01-10"
  }
];

export default function AllTrips() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [filterDestinationType, setFilterDestinationType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterTripType, setFilterTripType] = useState("all");

  return (
    <div className="space-y-6">
      {/* Header with search and filters */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search trips..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex gap-2">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date">Date</SelectItem>
                <SelectItem value="title">Title</SelectItem>
                <SelectItem value="price">Price</SelectItem>
                <SelectItem value="destination">Destination</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterDestinationType} onValueChange={setFilterDestinationType}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Destination Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="domestic">Domestic</SelectItem>
                <SelectItem value="international">International</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="honeymoon">Honeymoon</SelectItem>
                <SelectItem value="family">Family</SelectItem>
                <SelectItem value="friends">Friends</SelectItem>
                <SelectItem value="group">Group</SelectItem>
                <SelectItem value="solo">Solo</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterTripType} onValueChange={setFilterTripType}>
              <SelectTrigger className="w-36">
                <SelectValue placeholder="Trip Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="adventure">Adventure</SelectItem>
                <SelectItem value="nature">Nature</SelectItem>
                <SelectItem value="religious">Religious</SelectItem>
                <SelectItem value="wildlife">Wildlife</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button onClick={() => navigate("/trips/add")} className="whitespace-nowrap">
          <Plus className="h-4 w-4 mr-2" />
          Add New Trip
        </Button>
      </div>

      {/* Trips Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {sampleTrips.map((trip) => (
          <Card key={trip.id} className="group hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg line-clamp-2">{trip.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">{trip.destination}</p>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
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
                      <Copy className="h-4 w-4 mr-2" />
                      Duplicate
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Badge variant={trip.destinationType === "International" ? "default" : "secondary"}>
                  {trip.destinationType}
                </Badge>
                <Badge variant="outline">{trip.category}</Badge>
                <Badge variant="outline">{trip.tripType}</Badge>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Duration:</span>
                  <span className="font-medium">{trip.days} Days, {trip.nights} Nights</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Starting from:</span>
                  <span className="font-bold text-primary">₹{trip.startingPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Status:</span>
                  <Badge variant={trip.status === "Active" ? "default" : "secondary"}>
                    {trip.status}
                  </Badge>
                </div>
              </div>

              <div className="flex items-center text-xs text-muted-foreground pt-2 border-t">
                <Calendar className="h-3 w-3 mr-1" />
                Created: {new Date(trip.createdAt).toLocaleDateString()}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty state */}
      {sampleTrips.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
                <Plus className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-medium">No trips found</h3>
                <p className="text-muted-foreground">Get started by creating your first trip package.</p>
              </div>
              <Button onClick={() => navigate("/trips/add")}>
                <Plus className="h-4 w-4 mr-2" />
                Add New Trip
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}