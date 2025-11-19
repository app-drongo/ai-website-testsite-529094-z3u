'use client';

import React, { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
} from 'lucide-react';

interface TableData {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive' | 'pending';
  joinDate: string;
  lastActive: string;
}

const mockData: TableData[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Admin',
    status: 'active',
    joinDate: '2024-01-15',
    lastActive: '2 hours ago',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'User',
    status: 'active',
    joinDate: '2024-02-20',
    lastActive: '1 day ago',
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike@example.com',
    role: 'Editor',
    status: 'inactive',
    joinDate: '2024-01-10',
    lastActive: '1 week ago',
  },
  {
    id: '4',
    name: 'Sarah Wilson',
    email: 'sarah@example.com',
    role: 'User',
    status: 'pending',
    joinDate: '2024-03-05',
    lastActive: 'Never',
  },
  {
    id: '5',
    name: 'David Brown',
    email: 'david@example.com',
    role: 'Admin',
    status: 'active',
    joinDate: '2023-12-01',
    lastActive: '5 minutes ago',
  },
  {
    id: '6',
    name: 'Lisa Davis',
    email: 'lisa@example.com',
    role: 'Editor',
    status: 'active',
    joinDate: '2024-02-14',
    lastActive: '3 hours ago',
  },
  {
    id: '7',
    name: 'Tom Anderson',
    email: 'tom@example.com',
    role: 'User',
    status: 'inactive',
    joinDate: '2024-01-25',
    lastActive: '2 weeks ago',
  },
  {
    id: '8',
    name: 'Emma Taylor',
    email: 'emma@example.com',
    role: 'User',
    status: 'active',
    joinDate: '2024-03-01',
    lastActive: '1 hour ago',
  },
];

type SortField = keyof TableData;
type SortDirection = 'asc' | 'desc';

export default function Custom() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const itemsPerPage = 5;

  // Filter and sort data
  const filteredAndSortedData = useMemo(() => {
    let filtered = mockData.filter(item => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
      const matchesRole = roleFilter === 'all' || item.role === roleFilter;

      return matchesSearch && matchesStatus && matchesRole;
    });

    // Sort data
    filtered.sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [searchTerm, statusFilter, roleFilter, sortField, sortDirection]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedData.length / itemsPerPage);
  const paginatedData = filteredAndSortedData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleSelectRow = (id: string) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedRows(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedRows.size === paginatedData.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(paginatedData.map(item => item.id)));
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'active':
        return 'default';
      case 'inactive':
        return 'secondary';
      case 'pending':
        return 'outline';
      default:
        return 'secondary';
    }
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'Admin':
        return 'bg-primary text-primary-foreground';
      case 'Editor':
        return 'bg-accent text-accent-foreground';
      case 'User':
        return 'bg-secondary text-secondary-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <span data-editable="badge">Data Management</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span data-editable="title">Advanced Data Table</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            <span data-editable="description">
              Powerful data visualization with advanced filtering, sorting, and management
              capabilities. Built for modern applications with intuitive user experience.
            </span>
          </p>
        </div>

        {/* Data Table Section */}
        <Card className="w-full">
          <CardHeader className="pb-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <CardTitle className="text-2xl">
                  <span data-editable="tableTitle">User Management</span>
                </CardTitle>
                <p className="text-muted-foreground mt-1">
                  <span data-editable="tableDescription">Manage and monitor user accounts</span>
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
                <Button size="sm">Add User</Button>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            {/* Filters and Search */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="flex gap-2">
                <select
                  value={statusFilter}
                  onChange={e => setStatusFilter(e.target.value)}
                  className="px-3 py-2 border border-input rounded-md bg-background text-foreground text-sm"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="pending">Pending</option>
                </select>

                <select
                  value={roleFilter}
                  onChange={e => setRoleFilter(e.target.value)}
                  className="px-3 py-2 border border-input rounded-md bg-background text-foreground text-sm"
                >
                  <option value="all">All Roles</option>
                  <option value="Admin">Admin</option>
                  <option value="Editor">Editor</option>
                  <option value="User">User</option>
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="p-4 text-left">
                        <input
                          type="checkbox"
                          checked={
                            selectedRows.size === paginatedData.length && paginatedData.length > 0
                          }
                          onChange={handleSelectAll}
                          className="rounded border-input"
                        />
                      </th>
                      <th className="p-4 text-left">
                        <button
                          onClick={() => handleSort('name')}
                          className="flex items-center gap-2 font-medium text-foreground hover:text-primary transition-colors"
                        >
                          Name
                          <ArrowUpDown className="w-4 h-4" />
                        </button>
                      </th>
                      <th className="p-4 text-left">
                        <button
                          onClick={() => handleSort('email')}
                          className="flex items-center gap-2 font-medium text-foreground hover:text-primary transition-colors"
                        >
                          Email
                          <ArrowUpDown className="w-4 h-4" />
                        </button>
                      </th>
                      <th className="p-4 text-left">Role</th>
                      <th className="p-4 text-left">Status</th>
                      <th className="p-4 text-left">
                        <button
                          onClick={() => handleSort('joinDate')}
                          className="flex items-center gap-2 font-medium text-foreground hover:text-primary transition-colors"
                        >
                          Join Date
                          <ArrowUpDown className="w-4 h-4" />
                        </button>
                      </th>
                      <th className="p-4 text-left">Last Active</th>
                      <th className="p-4 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedData.map((item, index) => (
                      <tr
                        key={item.id}
                        className={`border-t hover:bg-muted/30 transition-colors ${
                          selectedRows.has(item.id) ? 'bg-muted/50' : ''
                        }`}
                      >
                        <td className="p-4">
                          <input
                            type="checkbox"
                            checked={selectedRows.has(item.id)}
                            onChange={() => handleSelectRow(item.id)}
                            className="rounded border-input"
                          />
                        </td>
                        <td className="p-4 font-medium">{item.name}</td>
                        <td className="p-4 text-muted-foreground">{item.email}</td>
                        <td className="p-4">
                          <Badge className={getRoleBadgeColor(item.role)}>{item.role}</Badge>
                        </td>
                        <td className="p-4">
                          <Badge variant={getStatusBadgeVariant(item.status)}>{item.status}</Badge>
                        </td>
                        <td className="p-4 text-muted-foreground">{item.joinDate}</td>
                        <td className="p-4 text-muted-foreground">{item.lastActive}</td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row justify-between items-center mt-6 gap-4">
              <div className="text-sm text-muted-foreground">
                Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
                {Math.min(currentPage * itemsPerPage, filteredAndSortedData.length)} of{' '}
                {filteredAndSortedData.length} results
                {selectedRows.size > 0 && (
                  <span className="ml-4 text-primary">{selectedRows.size} selected</span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </Button>

                <div className="flex gap-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    const page = i + 1;
                    return (
                      <Button
                        key={page}
                        variant={currentPage === page ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setCurrentPage(page)}
                        className="w-10"
                      >
                        {page}
                      </Button>
                    );
                  })}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
