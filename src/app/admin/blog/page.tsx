import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle } from "lucide-react";

export default function AdminBlogPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Blog Posts</CardTitle>
                    <CardDescription>Create and manage your blog articles.</CardDescription>
                </div>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4"/>
                    New Post
                </Button>
            </CardHeader>
            <CardContent>
                 <div className="text-center py-24 text-muted-foreground border-2 border-dashed rounded-lg">
                    <p className="text-lg">You haven't written any blog posts yet.</p>
                    <p className="mt-2">Click "New Post" to share your thoughts.</p>
                </div>
            </CardContent>
        </Card>
    )
}
