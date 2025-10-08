import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"

export function Search() {
    return (
        <Dialog>
            <form>
                <DialogTrigger asChild>
                    <Button className="rounded-md bg-gray-600 px-5 py-2 text-sm font-medium text-white shadow-sm dark:bg-teal-500 dark:hover:bg-teal-600" variant="outline">Search ... </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Search in blog</DialogTitle>

                    </DialogHeader>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                           
                            <Input id="name-1" name="name" placeholder="Search here ....." />
                        </div>
                      
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button type="submit">Search</Button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    )
}
