import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { db } from '../firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { toast } from 'react-toastify';

interface Project {
    id: string;
    clientName: string;
    projectName: string;
    budget: number;
}

interface EditProjectModalProps {
    project: Project | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export const EditProjectModal = ({ project, open, onOpenChange }: EditProjectModalProps) => {
    const [clientName, setClientName] = useState('');
    const [projectName, setProjectName] = useState('');
    const [budget, setBudget] = useState('');
    const [loading, setLoading] = useState(false);

    // Reset form when project changes
    useEffect(() => {
        if (project) {
            setClientName(project.clientName);
            setProjectName(project.projectName);
            setBudget(String(project.budget));
        }
    }, [project]);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!project || !clientName || !projectName || !budget) return;

        setLoading(true);
        try {
            await updateDoc(doc(db, 'projects', project.id), {
                clientName,
                projectName,
                budget: Number(budget),
            });
            toast.success("Project updated!");
            onOpenChange(false);
        } catch (error) {
            toast.error("Failed to update project");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Edit Project</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSave} className="space-y-4">
                    <div className="space-y-2">
                        <Label>Client Name</Label>
                        <Input value={clientName} onChange={(e) => setClientName(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label>Project Name</Label>
                        <Input value={projectName} onChange={(e) => setProjectName(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label>Budget ($)</Label>
                        <Input type="number" value={budget} onChange={(e) => setBudget(e.target.value)} />
                    </div>
                    <DialogFooter className="gap-2 sm:gap-0">
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={loading}>
                            {loading ? 'Saving...' : 'Save Changes'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};