import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle } from "lucide-react";

export default function AdminTestimonialsPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Testimonials</CardTitle>
                    <CardDescription>Manage testimonials from your collaborators and clients.</CardDescription>
                </div>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4"/>
                    Add Testimonial
                </Button>
            </CardHeader>
            <CardContent>
                 <div className="text-center py-24 text-muted-foreground border-2 border-dashed rounded-lg">
                    <p className="text-lg">There are no testimonials to display.</p>
                    <p className="mt-2">Click "Add Testimonial" to feature one.</p>
                </div>
            </CardContent>
        </Card>
    )
}
