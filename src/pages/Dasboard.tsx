// src/pages/Dashboard.tsx
import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, onSnapshot, query, orderBy, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { useNavigate } from 'react-router-dom';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
    AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { BudgetBarChart } from '../components/BudgetBarChart';
import { ClientsPieChart } from '../components/ClientsPieChart';
import { EditProjectModal } from '../components/EditProjectModal';

import { TrendingUp, DollarSign, Users, FolderOpen, Plus, LogOut, Pencil, Trash2, Menu, X } from 'lucide-react';

interface Project {
    id: string;
    clientName: string;
    projectName: string;
    budget: number;
    createdAt: string;
}

export const Dashboard = () => {
    const { currentUser } = useAuth();
    const navigate = useNavigate();

    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const [clientName, setClientName] = useState('');
    const [projectName, setProjectName] = useState('');
    const [budget, setBudget] = useState('');

    const [editModalOpen, setEditModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);

    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [deletingProject, setDeletingProject] = useState<Project | null>(null);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const projectsList = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as Project[];
            setProjects(projectsList);
        }, (error) => {
            console.error("Firestore error:", error);
            toast.error("Failed to load projects");
        });

        return () => unsubscribe();
    }, []);

    const handleAddProject = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!clientName || !projectName || !budget) return;

        setLoading(true);
        try {
            await addDoc(collection(db, 'projects'), {
                clientName,
                projectName,
                budget: Number(budget),
                createdBy: currentUser?.email,
                createdAt: new Date().toISOString()
            });

            toast.success("Project added!");
            setClientName('');
            setProjectName('');
            setBudget('');
        } catch (error) {
            toast.error("Failed to add project");
        } finally {
            setLoading(false);
        }
    };

    const handleEditClick = (project: Project) => {
        setEditingProject(project);
        setEditModalOpen(true);
    };

    const handleDeleteClick = (project: Project) => {
        setDeletingProject(project);
        setDeleteDialogOpen(true);
    };

    const handleDeleteConfirm = async () => {
        if (!deletingProject) return;
        setDeleting(true);
        try {
            await deleteDoc(doc(db, 'projects', deletingProject.id));
            toast.success("Project deleted!");
            setDeleteDialogOpen(false);
            setDeletingProject(null);
        } catch (error) {
            toast.error("Failed to delete project");
        } finally {
            setDeleting(false);
        }
    };

    const handleLogout = async () => {
        await signOut(auth);
        navigate('/login');
    };

    const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0);
    const uniqueClients = new Set(projects.map(p => p.clientName)).size;

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Top Navigation - Mobile Responsive */}
            <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center gap-3">
                            <h1 className="text-lg sm:text-xl font-bold text-slate-900">ClientDash</h1>
                        </div>

                        {/* Desktop View */}
                        <div className="hidden sm:flex items-center gap-4">
                            <div className="text-right">
                                <p className="text-sm font-medium text-slate-900">
                                    {currentUser?.email?.split('@')[0]}
                                </p>
                                <p className="text-xs text-slate-500">{currentUser?.email}</p>
                            </div>
                            <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2">
                                <LogOut className="h-4 w-4" />
                                Logout
                            </Button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="sm:hidden p-2 rounded-lg hover:bg-slate-100"
                        >
                            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>

                    {/* Mobile Menu Dropdown */}
                    {mobileMenuOpen && (
                        <div className="sm:hidden py-4 border-t border-slate-200">
                            <div className="flex flex-col gap-3">
                                <div className="px-2">
                                    <p className="text-sm font-medium text-slate-900">
                                        {currentUser?.email?.split('@')[0]}
                                    </p>
                                    <p className="text-xs text-slate-500 truncate">{currentUser?.email}</p>
                                </div>
                                <Button variant="outline" onClick={handleLogout} className="gap-2">
                                    <LogOut className="h-4 w-4" />
                                    Logout
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </nav>

            {/* Main Content - Mobile Responsive */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
                <div className="mb-6 sm:mb-8">
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Dashboard</h1>
                    <p className="text-sm sm:text-base text-slate-500 mt-1">Manage your projects and track revenue</p>
                </div>

                {/* Stats Grid - Mobile: 2 columns, Desktop: 4 columns */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
                    <Card className="border-slate-200 hover:shadow-md transition-shadow">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-6">
                            <CardTitle className="text-xs sm:text-sm font-medium text-slate-600">Total Projects</CardTitle>
                            <FolderOpen className="h-3 w-3 sm:h-4 sm:w-4 text-blue-600" />
                        </CardHeader>
                        <CardContent className="p-3 pt-0 sm:p-6 sm:pt-0">
                            <div className="text-xl sm:text-3xl font-bold text-slate-900">{projects.length}</div>
                            <p className="text-xs text-slate-500 mt-1 hidden sm:block">Active projects</p>
                        </CardContent>
                    </Card>

                    <Card className="border-slate-200 hover:shadow-md transition-shadow">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-6">
                            <CardTitle className="text-xs sm:text-sm font-medium text-slate-600">Revenue</CardTitle>
                            <DollarSign className="h-3 w-3 sm:h-4 sm:w-4 text-green-600" />
                        </CardHeader>
                        <CardContent className="p-3 pt-0 sm:p-6 sm:pt-0">
                            <div className="text-lg sm:text-3xl font-bold text-slate-900">${totalBudget.toLocaleString()}</div>
                            <p className="text-xs text-slate-500 mt-1 hidden sm:block">Combined budget</p>
                        </CardContent>
                    </Card>

                    <Card className="border-slate-200 hover:shadow-md transition-shadow">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-6">
                            <CardTitle className="text-xs sm:text-sm font-medium text-slate-600">Clients</CardTitle>
                            <Users className="h-3 w-3 sm:h-4 sm:w-4 text-purple-600" />
                        </CardHeader>
                        <CardContent className="p-3 pt-0 sm:p-6 sm:pt-0">
                            <div className="text-xl sm:text-3xl font-bold text-slate-900">{uniqueClients}</div>
                            <p className="text-xs text-slate-500 mt-1 hidden sm:block">Unique clients</p>
                        </CardContent>
                    </Card>

                    <Card className="border-slate-200 hover:shadow-md transition-shadow">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-6">
                            <CardTitle className="text-xs sm:text-sm font-medium text-slate-600">Avg.</CardTitle>
                            <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-orange-600" />
                        </CardHeader>
                        <CardContent className="p-3 pt-0 sm:p-6 sm:pt-0">
                            <div className="text-lg sm:text-3xl font-bold text-slate-900">
                                ${projects.length > 0 ? Math.round(totalBudget / projects.length).toLocaleString() : 0}
                            </div>
                            <p className="text-xs text-slate-500 mt-1 hidden sm:block">Per project</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Charts Grid - Mobile: Stack, Desktop: Side by side */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
                    <Card className="border-slate-200">
                        <CardHeader className="p-4 sm:p-6">
                            <CardTitle className="text-base sm:text-lg">Budget by Project</CardTitle>
                            <p className="text-xs sm:text-sm text-slate-500">Comparison across active projects</p>
                        </CardHeader>
                        <CardContent className="p-4 pt-0 sm:p-6 sm:pt-0">
                            <BudgetBarChart projects={projects} />
                        </CardContent>
                    </Card>

                    <Card className="border-slate-200">
                        <CardHeader className="p-4 sm:p-6">
                            <CardTitle className="text-base sm:text-lg">Revenue by Client</CardTitle>
                            <p className="text-xs sm:text-sm text-slate-500">Share of total revenue per client</p>
                        </CardHeader>
                        <CardContent className="p-4 pt-0 sm:p-6 sm:pt-0">
                            <ClientsPieChart projects={projects} />
                        </CardContent>
                    </Card>
                </div>

                {/* Add Project Form - Mobile Responsive */}
                <Card className="border-slate-200 mb-6 sm:mb-8">
                    <CardHeader className="p-4 sm:p-6">
                        <div className="flex items-center gap-2">
                            <Plus className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
                            <CardTitle className="text-base sm:text-lg">Add New Project</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="p-4 sm:p-6">
                        <form onSubmit={handleAddProject} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                            <div className="space-y-2">
                                <Label className="text-xs sm:text-sm font-medium text-slate-700">Client Name</Label>
                                <Input
                                    value={clientName}
                                    onChange={(e) => setClientName(e.target.value)}
                                    placeholder="Acme Corp"
                                    className="border-slate-200 h-10 sm:h-9"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs sm:text-sm font-medium text-slate-700">Project Name</Label>
                                <Input
                                    value={projectName}
                                    onChange={(e) => setProjectName(e.target.value)}
                                    placeholder="Website Redesign"
                                    className="border-slate-200 h-10 sm:h-9"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs sm:text-sm font-medium text-slate-700">Budget ($)</Label>
                                <Input
                                    type="number"
                                    value={budget}
                                    onChange={(e) => setBudget(e.target.value)}
                                    placeholder="5000"
                                    className="border-slate-200 h-10 sm:h-9"
                                />
                            </div>
                            <div className="flex items-end sm:col-span-2 lg:col-span-1">
                                <Button
                                    type="submit"
                                    className="w-full bg-blue-600 hover:bg-blue-700 h-10 sm:h-9"
                                    disabled={loading}
                                >
                                    {loading ? 'Adding...' : 'Add Project'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                {/* Projects List - Mobile Responsive */}
                <Card className="border-slate-200">
                    <CardHeader className="p-4 sm:p-6">
                        <CardTitle className="text-base sm:text-lg">Recent Projects</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 sm:p-6">
                        {projects.length === 0 ? (
                            <div className="text-center py-8 sm:py-12">
                                <FolderOpen className="h-10 w-10 sm:h-12 sm:w-12 text-slate-300 mx-auto mb-3" />
                                <p className="text-sm sm:text-base text-slate-500">No projects yet. Add your first project above!</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {projects.map((project) => (
                                    <div
                                        key={project.id}
                                        className="flex flex-col gap-3 p-3 sm:p-4 bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors"
                                    >
                                        <div className="flex justify-between items-start gap-3">
                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-semibold text-slate-900 text-sm sm:text-base truncate">{project.projectName}</h3>
                                                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Client: {project.clientName}</p>
                                            </div>
                                            <div className="flex items-center gap-1 shrink-0">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => handleEditClick(project)}
                                                    className="h-8 w-8 text-slate-600 hover:text-blue-600 hover:bg-blue-50"
                                                    title="Edit"
                                                >
                                                    <Pencil className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => handleDeleteClick(project)}
                                                    className="h-8 w-8 text-slate-600 hover:text-red-600 hover:bg-red-50"
                                                    title="Delete"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                        <div className="flex justify-between items-center pt-2 border-t border-slate-200">
                                            <span className="text-lg sm:text-xl font-bold text-green-600">${project.budget.toLocaleString()}</span>
                                            <span className="text-xs text-slate-400">
                                                {new Date(project.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Edit Modal */}
            <EditProjectModal
                project={editingProject}
                open={editModalOpen}
                onOpenChange={setEditModalOpen}
            />

            {/* Delete Confirmation Dialog */}
            <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <AlertDialogContent className="mx-4 sm:mx-0">
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete Project?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to delete <span className="font-semibold text-slate-900">"{deletingProject?.projectName}"</span>? This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="flex-col sm:flex-row gap-2">
                        <AlertDialogCancel disabled={deleting} className="w-full sm:w-auto">Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleDeleteConfirm}
                            disabled={deleting}
                            className="w-full sm:w-auto bg-red-600 hover:bg-red-700"
                        >
                            {deleting ? 'Deleting...' : 'Delete'}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
};