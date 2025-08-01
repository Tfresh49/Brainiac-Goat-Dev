import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle } from "lucide-react";

export default function AdminMusicPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Music</CardTitle>
                    <CardDescription>Upload and manage your music tracks.</CardDescription>
                </div>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4"/>
                    Upload Track
                </Button>
            </CardHeader>
            <CardContent>
                 <div className="text-center py-24 text-muted-foreground border-2 border-dashed rounded-lg">
                    <p className="text-lg">No music tracks have been uploaded.</p>
                    <p className="mt-2">Click "Upload Track" to add your music.</p>
                </div>
            </CardContent>
        </Card>
    )
}
