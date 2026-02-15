"use client"

import React, { useState, useMemo } from 'react';
import { 
  Table as TableIcon, 
  Search, 
  ArrowUpDown, 
  Edit, 
  Trash2, 
  Plus,
  Filter
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const MOCK_DATA = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Developer", status: "Active" },
  { id: 2, name: "Bob Smith", email: "bob@test.com", role: "QA Lead", status: "Inactive" },
  { id: 3, name: "Charlie Davis", email: "charlie@qa.io", role: "SDET", status: "Active" },
  { id: 4, name: "Diana Prince", email: "diana@wonder.com", role: "Product Manager", status: "Active" },
  { id: 5, name: "Ethan Hunt", email: "ethan@mission.com", role: "Security Analyst", status: "Pending" },
  { id: 6, name: "Fiona Gallagher", email: "fiona@south.com", role: "DevOps", status: "Active" },
  { id: 7, name: "George Miller", email: "george@mad.com", role: "QA Engineer", status: "Inactive" },
  { id: 8, name: "Hannah Abbott", email: "hannah@hogwarts.com", role: "Automator", status: "Active" },
  { id: 9, name: "Ian Wright", email: "ian@football.com", role: "Engineer", status: "Active" },
  { id: 10, name: "Jane Foster", email: "jane@thor.com", role: "Researcher", status: "Active" },
];

export default function DataTablePage() {
  const [search, setSearch] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: string, direction: 'asc' | 'desc' } | null>(null);

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedAndFilteredData = useMemo(() => {
    let items = [...MOCK_DATA];
    
    if (search) {
      items = items.filter(item => 
        item.name.toLowerCase().includes(search.toLowerCase()) || 
        item.email.toLowerCase().includes(search.toLowerCase()) ||
        item.role.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (sortConfig) {
      items.sort((a, b) => {
        const aValue = a[sortConfig.key as keyof typeof a];
        const bValue = b[sortConfig.key as keyof typeof b];
        
        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return items;
  }, [search, sortConfig]);

  return (
    <div className="p-6 md:p-12 space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-muted pb-6">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-primary/20 rounded-lg text-primary">
            <TableIcon size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dynamic Data Table</h1>
            <p className="text-muted-foreground">Scraping, sorting, and row action sandbox</p>
          </div>
        </div>
        <Button qa="add_entry_button">
          <Plus className="mr-2 h-4 w-4" /> New Entry
        </Button>
      </header>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by name, email or role..." 
            className="pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            qa="table_search_input"
          />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" /> Filter
        </Button>
      </div>

      <div className="rounded-md border border-muted bg-card overflow-hidden">
        <Table qa="main_data_table">
          <TableHeader>
            <TableRow className="bg-muted/30">
              <TableHead className="w-[80px]">ID</TableHead>
              <TableHead 
                className="cursor-pointer hover:text-primary transition-colors"
                onClick={() => handleSort('name')}
                qa="header_name"
              >
                <div className="flex items-center gap-2">Name <ArrowUpDown size={14} /></div>
              </TableHead>
              <TableHead>Email</TableHead>
              <TableHead 
                className="cursor-pointer hover:text-primary transition-colors"
                onClick={() => handleSort('role')}
                qa="header_role"
              >
                <div className="flex items-center gap-2">Role <ArrowUpDown size={14} /></div>
              </TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedAndFilteredData.map((row) => (
              <TableRow key={row.id} className="group hover:bg-muted/20 transition-colors">
                <TableCell className="font-mono text-xs text-muted-foreground">{row.id}</TableCell>
                <TableCell className="font-medium">{row.name}</TableCell>
                <TableCell className="text-muted-foreground">{row.email}</TableCell>
                <TableCell>{row.role}</TableCell>
                <TableCell>
                  <Badge variant={row.status === 'Active' ? 'default' : row.status === 'Inactive' ? 'secondary' : 'outline'}>
                    {row.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8" qa={`edit_row_${row.id}`}>
                      <Edit size={14} />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" qa={`delete_row_${row.id}`}>
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {sortedAndFilteredData.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                  No records found matching your criteria.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <footer className="flex items-center justify-between text-sm text-muted-foreground">
        <div>Showing {sortedAndFilteredData.length} of {MOCK_DATA.length} results</div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled>Previous</Button>
          <Button variant="outline" size="sm" disabled>Next</Button>
        </div>
      </footer>
    </div>
  );
}
