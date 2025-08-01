import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle } from "lucide-react";

export default function AdminProjectsPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Projects</CardTitle>
                    <CardDescription>Manage your creative and development projects.</CardDescription>
                </div>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4"/>
                    Add Project
                </Button>
            </CardHeader>
            <CardContent>
                 <div className="text-center py-24 text-muted-foreground border-2 border-dashed rounded-lg">
                    <p className="text-lg">No projects have been added yet.</p>
                    <p className="mt-2">Click "Add Project" to get started.</p>
                </div>
            </CardContent>
        </Card>
    )
}
