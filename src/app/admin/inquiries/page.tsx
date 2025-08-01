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

export default function InquiriesPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <header className="mb-8">
        <h1 className="font-headline text-4xl font-bold text-primary">
          Contact Inquiries
        </h1>
        <p className="mt-2 text-muted-foreground">
          A list of messages received from the contact form.
        </p>
      </header>
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Status</TableHead>
              <TableHead>From</TableHead>
              <TableHead>Message</TableHead>
              <TableHead className="text-right">Received</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inquiries.map((inquiry) => (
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
                        inquiry.status === 'New' && 'bg-accent text-accent-foreground',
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
                <TableCell className="text-right text-muted-foreground">
                  {format(inquiry.receivedAt, 'PPp')}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
