import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { inquiries } from '@/lib/data';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Eye, Archive, Trash2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function InquiriesPage() {
  return (
    <Card>
       <CardHeader>
        <CardTitle>Contact Inquiries</CardTitle>
        <CardDescription>A list of messages received from the contact form.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Status</TableHead>
                <TableHead>From</TableHead>
                <TableHead>Message</TableHead>
                <TableHead>Received</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inquiries.length > 0 ? (
                inquiries.map((inquiry) => (
                  <TableRow key={inquiry.id}>
                    <TableCell>
                      <Badge
                        variant={
                          inquiry.status === 'New'
                            ? 'default'
                            : inquiry.status === 'Read'
                            ? 'secondary'
                            : 'outline'
                        }
                        className={cn(
                          inquiry.status === 'New' &&
                            'bg-accent text-accent-foreground'
                        )}
                      >
                        {inquiry.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{inquiry.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {inquiry.email}
                      </div>
                    </TableCell>
                    <TableCell className="max-w-sm truncate">
                      {inquiry.message}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {format(inquiry.receivedAt, 'PPp')}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Archive className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No inquiries found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
