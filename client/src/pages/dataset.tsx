import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Download, Search, Filter, FileSpreadsheet } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const SAMPLE_DATA = [
  { id: 1, n: 90, p: 42, k: 43, temp: 20.8, humidity: 82, ph: 6.5, rain: 202.9, crop: "Rice", yield: 4.2 },
  { id: 2, n: 85, p: 58, k: 41, temp: 21.7, humidity: 80, ph: 7.0, rain: 226.6, crop: "Rice", yield: 4.5 },
  { id: 3, n: 60, p: 55, k: 44, temp: 23.0, humidity: 82, ph: 7.8, rain: 263.9, crop: "Rice", yield: 3.9 },
  { id: 4, n: 74, p: 35, k: 40, temp: 26.4, humidity: 80, ph: 6.9, rain: 242.8, crop: "Rice", yield: 4.1 },
  { id: 5, n: 78, p: 42, k: 42, temp: 20.1, humidity: 81, ph: 7.6, rain: 262.7, crop: "Rice", yield: 4.3 },
  { id: 6, n: 69, p: 55, k: 38, temp: 22.7, humidity: 80, ph: 5.7, rain: 227.7, crop: "Rice", yield: 3.8 },
  { id: 7, n: 10, p: 15, k: 20, temp: 24.3, humidity: 50, ph: 5.8, rain: 90.5, crop: "Maize", yield: 2.1 },
  { id: 8, n: 12, p: 18, k: 22, temp: 25.1, humidity: 52, ph: 6.1, rain: 95.2, crop: "Maize", yield: 2.3 },
];

export default function Dataset() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Training Dataset</h2>
          <p className="text-muted-foreground">View and explore the historical data used to train the model.</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" />
          Export CSV
        </Button>
      </div>

      <Card>
        <CardHeader className="border-b border-border/50 bg-slate-50/50">
          <div className="flex flex-col md:flex-row gap-4 justify-between md:items-center">
             <div className="relative max-w-sm w-full">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search records..." className="pl-8 bg-background" />
            </div>
            <div className="flex gap-2">
               <Button variant="outline" size="sm" className="h-9 gap-2">
                <Filter className="h-3.5 w-3.5" />
                Filter
               </Button>
               <Button variant="outline" size="sm" className="h-9 gap-2">
                <FileSpreadsheet className="h-3.5 w-3.5" />
                Columns
               </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-[80px]">ID</TableHead>
                <TableHead>Crop</TableHead>
                <TableHead>N</TableHead>
                <TableHead>P</TableHead>
                <TableHead>K</TableHead>
                <TableHead>Temp (°C)</TableHead>
                <TableHead>Rain (mm)</TableHead>
                <TableHead>pH</TableHead>
                <TableHead className="text-right">Yield (t/ha)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {SAMPLE_DATA.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-mono text-xs text-muted-foreground">#{row.id.toString().padStart(4, '0')}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="font-medium text-foreground bg-emerald-100/50 text-emerald-700 hover:bg-emerald-100 border-emerald-200">
                      {row.crop}
                    </Badge>
                  </TableCell>
                  <TableCell>{row.n}</TableCell>
                  <TableCell>{row.p}</TableCell>
                  <TableCell>{row.k}</TableCell>
                  <TableCell>{row.temp}</TableCell>
                  <TableCell>{row.rain}</TableCell>
                  <TableCell>{row.ph}</TableCell>
                  <TableCell className="text-right font-medium">{row.yield}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="flex items-center justify-center text-sm text-muted-foreground pt-4">
        Showing 8 of 2,400 records
      </div>
    </div>
  );
}