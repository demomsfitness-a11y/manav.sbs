import React, { useState, useEffect } from 'react';
import { 
  Users, Check, X, Plus, Edit, Trash2, FileText, Settings, 
  Image as ImageIcon, Bell, LayoutDashboard, LogOut, CheckCircle, AlertCircle, Dumbbell, Lock
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  MembershipRequest, GymMember, MembershipPlan, Announcement, GalleryPhoto, FormResponse, GymSettings, AdminCredentials 
} from '../types';
import { DataService } from '../services/dataService';

interface AdminPanelProps {
  settings: GymSettings;
  onUpdateSettings: (s: GymSettings) => void;
  plans: MembershipPlan[];
  onUpdatePlans: (p: MembershipPlan[]) => void;
  announcements: Announcement[];
  onUpdateAnnouncements: (a: Announcement[]) => void;
  photos: GalleryPhoto[];
  onUpdatePhotos: (p: GalleryPhoto[]) => void;
  onLogout: () => void;
}

type TabType = 'dashboard' | 'requests' | 'members' | 'plans' | 'gallery' | 'announcements' | 'responses' | 'settings';

export default function AdminPanel({
  settings,
  onUpdateSettings,
  plans,
  onUpdatePlans,
  announcements,
  onUpdateAnnouncements,
  photos,
  onUpdatePhotos,
  onLogout
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [requests, setRequests] = useState<MembershipRequest[]>([]);
  const [members, setMembers] = useState<GymMember[]>([]);
  const [responses, setResponses] = useState<FormResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  // States for Modals / Forms
  const [editingPlan, setEditingPlan] = useState<MembershipPlan | null>(null);
  const [editingAnn, setEditingAnn] = useState<Announcement | null>(null);
  const [editingMember, setEditingMember] = useState<GymMember | null>(null);
  const [newPhotoTitle, setNewPhotoTitle] = useState('');
  const [newPhotoUrl, setNewPhotoUrl] = useState('');

  // Admin Credentials Reset states
  const [adminUsername, setAdminUsername] = useState('manav20');
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [credMessage, setCredMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [updatingCreds, setUpdatingCreds] = useState(false);

  // Load admin credentials on mount
  useEffect(() => {
    async function loadCreds() {
      try {
        const creds = await DataService.getAdminCredentials();
        if (creds.username) {
          setAdminUsername(creds.username);
        }
      } catch (err) {
        console.error("Failed to load admin credentials:", err);
      }
    }
    loadCreds();
  }, []);

  const handleUpdateAdminCredentials = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setUpdatingCreds(true);
    setCredMessage(null);
    try {
      if (!adminUsername.trim()) {
        throw new Error("Username cannot be empty.");
      }
      if (!newAdminPassword.trim()) {
        throw new Error("Password cannot be empty.");
      }
      await DataService.updateAdminCredentials({
        username: adminUsername,
        password: newAdminPassword
      });
      setCredMessage({ type: 'success', text: 'Admin credentials updated successfully!' });
      setNewAdminPassword(''); // clear password input after success
    } catch (err: any) {
      setCredMessage({ type: 'error', text: err.message || 'Failed to update credentials.' });
    } finally {
      setUpdatingCreds(false);
    }
  };

  // Loaded state sync
  useEffect(() => {
    async function loadAdminData() {
      setLoading(true);
      try {
        const reqs = await DataService.getMembershipRequests();
        const mems = await DataService.getMembers();
        const resps = await DataService.getFormResponses();
        setRequests(reqs);
        setMembers(mems);
        setResponses(resps);
      } catch (err) {
        console.error("Error loading admin records:", err);
      } finally {
        setLoading(false);
      }
    }
    loadAdminData();
  }, [activeTab]);

  const handleApproveRequest = async (id: string) => {
    setActionLoading(id);
    try {
      await DataService.updateRequestStatus(id, 'approved');
      // reload
      const reqs = await DataService.getMembershipRequests();
      const mems = await DataService.getMembers();
      setRequests(reqs);
      setMembers(mems);
    } catch (err) {
      alert("Failed to approve request.");
    } finally {
      setActionLoading(null);
    }
  };

  const handleRejectRequest = async (id: string) => {
    setActionLoading(id);
    try {
      await DataService.updateRequestStatus(id, 'rejected');
      const reqs = await DataService.getMembershipRequests();
      setRequests(reqs);
    } catch (err) {
      alert("Failed to reject request.");
    } finally {
      setActionLoading(null);
    }
  };

  const handleDeleteMember = async (id: string) => {
    if (!window.confirm("Are you sure you want to remove this member?")) return;
    try {
      await DataService.deleteMember(id);
      const mems = await DataService.getMembers();
      setMembers(mems);
    } catch (e) {
      alert("Failed to delete member.");
    }
  };

  const handleSaveMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMember) return;
    try {
      await DataService.saveMember(editingMember);
      setEditingMember(null);
      const mems = await DataService.getMembers();
      setMembers(mems);
    } catch (err) {
      alert("Failed to save member details.");
    }
  };

  const handleSavePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPlan) return;
    try {
      await DataService.savePlan(editingPlan);
      setEditingPlan(null);
      const updatedPlans = await DataService.getPlans();
      onUpdatePlans(updatedPlans);
    } catch (err) {
      alert("Failed to save plan.");
    }
  };

  const handleDeletePlan = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this plan?")) return;
    try {
      await DataService.deletePlan(id);
      const updatedPlans = await DataService.getPlans();
      onUpdatePlans(updatedPlans);
    } catch (err) {
      alert("Failed to delete plan.");
    }
  };

  const handleSaveAnn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAnn) return;
    try {
      await DataService.saveAnnouncement(editingAnn);
      setEditingAnn(null);
      const updated = await DataService.getAnnouncements();
      onUpdateAnnouncements(updated);
    } catch (err) {
      alert("Failed to save announcement.");
    }
  };

  const handleDeleteAnn = async (id: string) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await DataService.deleteAnnouncement(id);
      const updated = await DataService.getAnnouncements();
      onUpdateAnnouncements(updated);
    } catch (e) {
      alert("Failed to delete announcement.");
    }
  };

  const handleAddPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPhotoTitle || !newPhotoUrl) {
      alert("Please specify both Title and URL.");
      return;
    }
    const newPhoto: GalleryPhoto = {
      id: 'gal-' + Date.now(),
      title: newPhotoTitle,
      url: newPhotoUrl,
      createdAt: new Date().toISOString()
    };
    try {
      await DataService.addGalleryPhoto(newPhoto);
      setNewPhotoTitle('');
      setNewPhotoUrl('');
      const updated = await DataService.getGallery();
      onUpdatePhotos(updated);
    } catch (err) {
      alert("Failed to add photo.");
    }
  };

  const handleDeletePhoto = async (id: string) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await DataService.deleteGalleryPhoto(id);
      const updated = await DataService.getGallery();
      onUpdatePhotos(updated);
    } catch (err) {
      alert("Failed to delete photo.");
    }
  };

  const handleUpdateSettingsForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const updatedSettings: GymSettings = {
      id: 'gym_settings',
      phone: formData.get('phone') as string,
      email: formData.get('email') as string,
      address: formData.get('address') as string,
      whatsapp: formData.get('whatsapp') as string,
      footerDetails: formData.get('footerDetails') as string,
    };
    try {
      await DataService.updateSettings(updatedSettings);
      onUpdateSettings(updatedSettings);
      alert("Settings updated successfully!");
    } catch (err) {
      alert("Failed to update settings.");
    }
  };

  // Nav sidebars
  const sidebarItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'requests', label: 'Membership Requests', icon: FileText, count: requests.filter(r => r.status === 'pending').length },
    { id: 'members', label: 'Manage Members', icon: Users },
    { id: 'plans', label: 'Membership Plans', icon: Dumbbell },
    { id: 'gallery', label: 'Gallery Photos', icon: ImageIcon },
    { id: 'announcements', label: 'Announcements', icon: Bell },
    { id: 'responses', label: 'Form Responses', icon: FileText, count: responses.length },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="bg-[#0b0b0b] min-h-screen text-white flex flex-col md:flex-row">
      
      {/* Sidebar Navigation */}
      <div className="w-full md:w-64 bg-zinc-950 border-r border-zinc-900 p-6 flex flex-col justify-between">
        <div className="space-y-8">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center font-bold text-white skew-x-3">
              MS
            </div>
            <span className="font-sans font-bold text-lg tracking-tight">ADMIN CENTRAL</span>
          </div>

          <nav className="space-y-1">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as TabType)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-sans font-semibold transition-colors cursor-pointer ${
                    activeTab === item.id 
                      ? 'bg-red-600 text-white' 
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </div>
                  {item.count !== undefined && item.count > 0 && (
                    <span className="bg-red-500 text-white text-[10px] font-bold font-mono px-2 py-0.5 rounded-full">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <button
          onClick={onLogout}
          className="w-full flex items-center space-x-2.5 px-3 py-3 border border-zinc-900 rounded-lg text-zinc-400 hover:text-red-500 hover:border-red-500/20 text-sm font-semibold transition-all mt-8 cursor-pointer"
        >
          <LogOut size={16} />
          <span>Exit Admin</span>
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-6 sm:p-10">
        
        {loading ? (
          <div className="h-[60vh] flex flex-col justify-center items-center space-y-4">
            <div className="w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
            <p className="text-zinc-500 text-sm font-mono">Synchronizing administrative databases...</p>
          </div>
        ) : (
          <div className="space-y-8">
            
            {/* Header Title */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-sans font-extrabold text-white uppercase tracking-tight">
                {sidebarItems.find(i => i.id === activeTab)?.label}
              </h2>
              <p className="text-zinc-400 text-xs font-mono mt-1">MS Fitness Control Area</p>
            </div>

            {/* TAB CONTENT: DASHBOARD OVERVIEW */}
            {activeTab === 'dashboard' && (
              <div className="space-y-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Card 1 */}
                  <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-900 space-y-2">
                    <div className="flex justify-between items-center text-zinc-500 text-xs font-mono">
                      <span>TOTAL MEMBERS</span>
                      <Users size={16} className="text-red-500" />
                    </div>
                    <div className="text-3xl font-sans font-extrabold text-white">
                      {members.length}
                    </div>
                  </div>

                  {/* Card 2 */}
                  <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-900 space-y-2">
                    <div className="flex justify-between items-center text-zinc-500 text-xs font-mono">
                      <span>PENDING REQUESTS</span>
                      <FileText size={16} className="text-yellow-500" />
                    </div>
                    <div className="text-3xl font-sans font-extrabold text-white">
                      {requests.filter(r => r.status === 'pending').length}
                    </div>
                  </div>

                  {/* Card 3 */}
                  <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-900 space-y-2">
                    <div className="flex justify-between items-center text-zinc-500 text-xs font-mono">
                      <span>GALLERY VISUALS</span>
                      <ImageIcon size={16} className="text-green-500" />
                    </div>
                    <div className="text-3xl font-sans font-extrabold text-white">
                      {photos.length}
                    </div>
                  </div>

                  {/* Card 4 */}
                  <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-900 space-y-2">
                    <div className="flex justify-between items-center text-zinc-500 text-xs font-mono">
                      <span>FORM INQUIRIES</span>
                      <Bell size={16} className="text-blue-500" />
                    </div>
                    <div className="text-3xl font-sans font-extrabold text-white">
                      {responses.length}
                    </div>
                  </div>
                </div>

                {/* Quick table views */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Recent Requests */}
                  <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-6 space-y-4">
                    <h3 className="font-bold text-lg text-white font-sans uppercase">Recent Pending Requests</h3>
                    <div className="space-y-3">
                      {requests.filter(r => r.status === 'pending').slice(0, 3).map((req, idx) => (
                        <div key={idx} className="flex justify-between items-center p-3 bg-zinc-900/40 rounded border border-zinc-900">
                          <div>
                            <div className="text-sm font-semibold text-white">{req.fullName}</div>
                            <div className="text-xs text-zinc-500">{req.email}</div>
                          </div>
                          <button 
                            onClick={() => setActiveTab('requests')}
                            className="bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white border border-red-600/20 px-3 py-1.5 rounded text-xs transition-colors"
                          >
                            Manage
                          </button>
                        </div>
                      ))}
                      {requests.filter(r => r.status === 'pending').length === 0 && (
                        <p className="text-xs text-zinc-500">No pending enrollment requests.</p>
                      )}
                    </div>
                  </div>

                  {/* Recent Inquiries */}
                  <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-6 space-y-4">
                    <h3 className="font-bold text-lg text-white font-sans uppercase">Recent General Inquiries</h3>
                    <div className="space-y-3">
                      {responses.slice(0, 3).map((resp, idx) => (
                        <div key={idx} className="p-3 bg-zinc-900/40 rounded border border-zinc-900 space-y-1">
                          <div className="flex justify-between text-xs text-zinc-500 font-mono">
                            <span>{resp.name}</span>
                            <span>{resp.email}</span>
                          </div>
                          <p className="text-zinc-300 text-xs italic">"{resp.message.substring(0, 100)}..."</p>
                        </div>
                      ))}
                      {responses.length === 0 && (
                        <p className="text-xs text-zinc-500">No contact inquiries yet.</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: MEMBERSHIP REQUESTS */}
            {activeTab === 'requests' && (
              <div className="bg-zinc-950 border border-zinc-900 rounded-xl overflow-hidden">
                <div className="p-6 border-b border-zinc-900">
                  <h3 className="font-sans font-bold text-lg text-white uppercase">Client Registrations</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-zinc-300">
                    <thead className="text-xs uppercase font-mono text-zinc-500 bg-zinc-900/60">
                      <tr>
                        <th className="px-6 py-4">Applicant</th>
                        <th className="px-6 py-4">Selected Plan</th>
                        <th className="px-6 py-4">Fitness Goal</th>
                        <th className="px-6 py-4">Gender & Age</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900">
                      {requests.map((req) => (
                        <tr key={req.id} className="hover:bg-zinc-900/20">
                          <td className="px-6 py-4">
                            <div className="font-semibold text-white">{req.fullName}</div>
                            <div className="text-xs text-zinc-500">{req.mobile} | {req.email}</div>
                          </td>
                          <td className="px-6 py-4 font-mono font-semibold uppercase text-xs text-red-500">
                            {plans.find(p => p.id === req.planId)?.name || req.planId}
                          </td>
                          <td className="px-6 py-4 text-xs">
                            {req.fitnessGoal}
                          </td>
                          <td className="px-6 py-4 text-xs font-mono">
                            {req.gender}, {req.age} yrs
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                              req.status === 'pending' ? 'bg-yellow-600/10 text-yellow-500 border border-yellow-500/20' :
                              req.status === 'approved' ? 'bg-green-600/10 text-green-500 border border-green-500/20' :
                              'bg-red-600/10 text-red-500 border border-red-500/20'
                            }`}>
                              {req.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            {req.status === 'pending' ? (
                              <div className="flex justify-end space-x-2">
                                <button
                                  disabled={actionLoading === req.id}
                                  onClick={() => handleApproveRequest(req.id)}
                                  className="p-1.5 bg-green-600/10 hover:bg-green-600 text-green-500 hover:text-white rounded border border-green-600/20 transition-all cursor-pointer"
                                  title="Approve Member"
                                >
                                  <Check size={14} />
                                </button>
                                <button
                                  disabled={actionLoading === req.id}
                                  onClick={() => handleRejectRequest(req.id)}
                                  className="p-1.5 bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white rounded border border-red-600/20 transition-all cursor-pointer"
                                  title="Reject Request"
                                >
                                  <X size={14} />
                                </button>
                              </div>
                            ) : (
                              <span className="text-zinc-600 text-xs font-mono">Completed</span>
                            )}
                          </td>
                        </tr>
                      ))}
                      {requests.length === 0 && (
                        <tr>
                          <td colSpan={6} className="text-center py-8 text-zinc-500 text-xs">
                            No requests found in the database.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB CONTENT: MANAGE MEMBERS */}
            {activeTab === 'members' && (
              <div className="space-y-6">
                
                {/* Save/Edit Member Form Overlay */}
                {editingMember && (
                  <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-800 space-y-4 max-w-xl">
                    <h3 className="font-bold text-lg text-white uppercase border-b border-zinc-900 pb-2">
                      {editingMember.id ? 'Edit Gym Member' : 'Add Gym Member'}
                    </h3>
                    <form onSubmit={handleSaveMember} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs text-zinc-400 font-mono">Full Name</label>
                          <input
                            type="text"
                            required
                            value={editingMember.fullName}
                            onChange={(e) => setEditingMember({...editingMember, fullName: e.target.value})}
                            className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-sm text-white"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs text-zinc-400 font-mono">Email Address</label>
                          <input
                            type="email"
                            required
                            value={editingMember.email}
                            onChange={(e) => setEditingMember({...editingMember, email: e.target.value})}
                            className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-sm text-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs text-zinc-400 font-mono">Mobile</label>
                          <input
                            type="tel"
                            required
                            value={editingMember.mobile}
                            onChange={(e) => setEditingMember({...editingMember, mobile: e.target.value})}
                            className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-sm text-white"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs text-zinc-400 font-mono">Membership Plan</label>
                          <select
                            value={editingMember.planId}
                            onChange={(e) => setEditingMember({...editingMember, planId: e.target.value})}
                            className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-sm text-white"
                          >
                            {plans.map(p => (
                              <option key={p.id} value={p.id}>{p.name}</option>
                            ))}
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs text-zinc-400 font-mono">Payment Status</label>
                          <select
                            value={editingMember.paymentStatus}
                            onChange={(e) => setEditingMember({...editingMember, paymentStatus: e.target.value as any})}
                            className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-sm text-white"
                          >
                            <option value="Paid">Paid</option>
                            <option value="Pending">Pending</option>
                            <option value="Unpaid">Unpaid</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs text-zinc-400 font-mono">Attendance Status</label>
                          <select
                            value={editingMember.attendanceStatus}
                            onChange={(e) => setEditingMember({...editingMember, attendanceStatus: e.target.value as any})}
                            className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-sm text-white"
                          >
                            <option value="Present">Present</option>
                            <option value="Absent">Absent</option>
                            <option value="Excused">Excused</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs text-zinc-400 font-mono">User ID (Firebase Link)</label>
                          <input
                            type="text"
                            value={editingMember.userId || ''}
                            placeholder="Optional Google Auth UID"
                            onChange={(e) => setEditingMember({...editingMember, userId: e.target.value})}
                            className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-sm text-white"
                          />
                        </div>
                      </div>

                      <div className="flex space-x-3 pt-4">
                        <button
                          type="submit"
                          className="bg-red-600 hover:bg-red-700 text-white font-sans font-bold text-xs px-5 py-2.5 rounded cursor-pointer"
                        >
                          SAVE MEMBER DETAILS
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingMember(null)}
                          className="bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white text-xs px-5 py-2.5 rounded cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {/* Table list */}
                <div className="bg-zinc-950 border border-zinc-900 rounded-xl overflow-hidden">
                  <div className="p-6 border-b border-zinc-900 flex justify-between items-center">
                    <h3 className="font-sans font-bold text-lg text-white uppercase">Gym Athletes</h3>
                    <button
                      onClick={() => setEditingMember({
                        id: 'mem-' + Date.now(),
                        fullName: '',
                        email: '',
                        mobile: '',
                        planId: plans[0]?.id || 'monthly',
                        paymentStatus: 'Paid',
                        attendanceStatus: 'Present',
                        joinedAt: new Date().toISOString()
                      })}
                      className="bg-red-600 hover:bg-red-700 text-white font-semibold text-xs px-4 py-2 rounded flex items-center space-x-1.5 cursor-pointer"
                    >
                      <Plus size={14} />
                      <span>ADD ATHLETE</span>
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-zinc-300">
                      <thead className="text-xs uppercase font-mono text-zinc-500 bg-zinc-900/60">
                        <tr>
                          <th className="px-6 py-4">Member Info</th>
                          <th className="px-6 py-4">Selected Plan</th>
                          <th className="px-6 py-4">Payment</th>
                          <th className="px-6 py-4">Attendance</th>
                          <th className="px-6 py-4">Joined At</th>
                          <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-900">
                        {members.map((mem) => (
                          <tr key={mem.id} className="hover:bg-zinc-900/20">
                            <td className="px-6 py-4">
                              <div className="font-semibold text-white">{mem.fullName}</div>
                              <div className="text-xs text-zinc-500">{mem.mobile} | {mem.email}</div>
                              {mem.userId && <span className="text-[10px] font-mono bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded text-zinc-400 mt-1 inline-block">ID: {mem.userId.substring(0, 8)}...</span>}
                            </td>
                            <td className="px-6 py-4 font-mono uppercase text-xs text-zinc-400">
                              {plans.find(p => p.id === mem.planId)?.name || mem.planId}
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-2.5 py-0.5 rounded text-xs font-mono font-bold uppercase ${
                                mem.paymentStatus === 'Paid' ? 'bg-green-600/15 text-green-500' : 'bg-yellow-600/15 text-yellow-500'
                              }`}>
                                {mem.paymentStatus}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-2.5 py-0.5 rounded text-xs font-mono font-bold uppercase ${
                                mem.attendanceStatus === 'Present' ? 'bg-green-600/15 text-green-500' : 'bg-red-600/15 text-red-500'
                              }`}>
                                {mem.attendanceStatus}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-xs font-mono text-zinc-500">
                              {new Date(mem.joinedAt).toLocaleDateString()}
                            </td>
                            <td className="px-6 py-4 text-right">
                              <div className="flex justify-end space-x-2">
                                <button
                                  onClick={() => setEditingMember(mem)}
                                  className="p-1.5 bg-zinc-900 border border-zinc-800 hover:text-white rounded text-zinc-400 cursor-pointer"
                                  title="Edit Member Details"
                                >
                                  <Edit size={14} />
                                </button>
                                <button
                                  onClick={() => handleDeleteMember(mem.id)}
                                  className="p-1.5 bg-red-600/10 border border-red-600/20 text-red-500 hover:text-white hover:bg-red-600 rounded cursor-pointer"
                                  title="Delete Member"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}

            {/* TAB CONTENT: MEMBERSHIP PLANS */}
            {activeTab === 'plans' && (
              <div className="space-y-6">
                
                {editingPlan && (
                  <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-800 space-y-4 max-w-xl">
                    <h3 className="font-bold text-lg text-white uppercase border-b border-zinc-900 pb-2">
                      {editingPlan.id ? 'Edit Plan' : 'Create New Plan'}
                    </h3>
                    <form onSubmit={handleSavePlan} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs text-zinc-400 font-mono">Plan ID</label>
                          <input
                            type="text"
                            required
                            disabled={!!editingPlan.createdAt}
                            value={editingPlan.id}
                            placeholder="e.g. platinum"
                            onChange={(e) => setEditingPlan({...editingPlan, id: e.target.value.toLowerCase()})}
                            className="w-full bg-zinc-900 border border-zinc-800 disabled:opacity-50 rounded px-3 py-2 text-sm text-white"
                          />
                        </div>
                        <div className="space-y-1 col-span-2">
                          <label className="text-xs text-zinc-400 font-mono">Plan Name</label>
                          <input
                            type="text"
                            required
                            value={editingPlan.name}
                            placeholder="e.g. Platinum VIP"
                            onChange={(e) => setEditingPlan({...editingPlan, name: e.target.value})}
                            className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-sm text-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs text-zinc-400 font-mono">Price</label>
                          <input
                            type="text"
                            required
                            value={editingPlan.price}
                            placeholder="e.g. $49"
                            onChange={(e) => setEditingPlan({...editingPlan, price: e.target.value})}
                            className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-sm text-white"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs text-zinc-400 font-mono">Billing Cycle Details</label>
                          <input
                            type="text"
                            required
                            value={editingPlan.billing}
                            placeholder="e.g. billed monthly"
                            onChange={(e) => setEditingPlan({...editingPlan, billing: e.target.value})}
                            className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-sm text-white"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs text-zinc-400 font-mono">Features (Comma separated)</label>
                        <textarea
                          rows={3}
                          required
                          value={editingPlan.features.join(', ')}
                          placeholder="Benefit 1, Benefit 2, Benefit 3"
                          onChange={(e) => setEditingPlan({...editingPlan, features: e.target.value.split(',').map(s => s.trim()).filter(Boolean)})}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-xs text-white resize-none"
                        />
                      </div>

                      <div className="flex space-x-3 pt-2">
                        <button
                          type="submit"
                          className="bg-red-600 hover:bg-red-700 text-white font-sans font-bold text-xs px-5 py-2.5 rounded cursor-pointer"
                        >
                          SAVE MEMBERSHIP PLAN
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingPlan(null)}
                          className="bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white text-xs px-5 py-2.5 rounded cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                <div className="bg-zinc-950 border border-zinc-900 rounded-xl overflow-hidden">
                  <div className="p-6 border-b border-zinc-900 flex justify-between items-center">
                    <h3 className="font-sans font-bold text-lg text-white uppercase">Gym Plans</h3>
                    <button
                      onClick={() => setEditingPlan({
                        id: '',
                        name: '',
                        price: '',
                        billing: '',
                        features: [],
                        createdAt: ''
                      })}
                      className="bg-red-600 hover:bg-red-700 text-white font-semibold text-xs px-4 py-2 rounded flex items-center space-x-1.5 cursor-pointer"
                    >
                      <Plus size={14} />
                      <span>CREATE PLAN</span>
                    </button>
                  </div>

                  <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {plans.map((p) => (
                      <div key={p.id} className="p-5 bg-zinc-900/30 border border-zinc-900 rounded-xl flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-center mb-3">
                            <span className="text-[10px] uppercase font-mono font-bold bg-red-600/10 text-red-500 border border-red-600/20 px-2 py-0.5 rounded">
                              {p.id}
                            </span>
                          </div>
                          <h4 className="font-bold text-lg text-white font-sans">{p.name}</h4>
                          <div className="text-xl font-bold text-white mt-1 mb-3">{p.price} <span className="text-xs text-zinc-500 font-normal">/ {p.billing}</span></div>
                          <ul className="space-y-1.5 text-xs text-zinc-400 list-disc list-inside">
                            {p.features.map((f, i) => <li key={i}>{f}</li>)}
                          </ul>
                        </div>
                        <div className="flex space-x-2 pt-4 border-t border-zinc-900/60 mt-4">
                          <button
                            onClick={() => setEditingPlan(p)}
                            className="p-1.5 bg-zinc-900 border border-zinc-800 hover:text-white rounded text-zinc-400 cursor-pointer text-xs flex items-center space-x-1"
                          >
                            <Edit size={12} />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => handleDeletePlan(p.id)}
                            className="p-1.5 bg-red-600/10 border border-red-600/20 text-red-500 hover:bg-red-600 hover:text-white rounded cursor-pointer text-xs flex items-center space-x-1"
                          >
                            <Trash2 size={12} />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* TAB CONTENT: GALLERY PHOTOS */}
            {activeTab === 'gallery' && (
              <div className="space-y-6">
                
                {/* Add Photo Form */}
                <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-900 space-y-4 max-w-xl">
                  <h3 className="font-bold text-lg text-white uppercase border-b border-zinc-900 pb-2 flex items-center space-x-2">
                    <ImageIcon size={18} className="text-red-500" />
                    <span>Upload Gallery Image</span>
                  </h3>
                  <form onSubmit={handleAddPhoto} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs text-zinc-400 font-mono">Photo Title / Zone</label>
                        <input
                          type="text"
                          required
                          value={newPhotoTitle}
                          placeholder="e.g. Cardio Deck"
                          onChange={(e) => setNewPhotoTitle(e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-sm text-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs text-zinc-400 font-mono">Image Direct URL</label>
                        <input
                          type="url"
                          required
                          value={newPhotoUrl}
                          placeholder="https://images.unsplash.com/..."
                          onChange={(e) => setNewPhotoUrl(e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-sm text-white"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="bg-red-600 hover:bg-red-700 text-white font-sans font-bold text-xs px-5 py-2.5 rounded cursor-pointer flex items-center space-x-1"
                    >
                      <Plus size={14} />
                      <span>ADD GALLERY PHOTO</span>
                    </button>
                  </form>
                </div>

                {/* Display grid */}
                <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-6">
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                    {photos.map((photo) => (
                      <div key={photo.id} className="group relative rounded-lg overflow-hidden border border-zinc-900 bg-zinc-900/20 aspect-video flex flex-col justify-between">
                        <img src={photo.url} alt={photo.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        <div className="absolute inset-0 bg-black/60 flex flex-col justify-between p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => handleDeletePhoto(photo.id)}
                            className="p-1 bg-red-600 rounded text-white self-end cursor-pointer"
                            title="Delete Photo"
                          >
                            <Trash2 size={12} />
                          </button>
                          <span className="text-xs font-semibold text-white">{photo.title}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* TAB CONTENT: ANNOUNCEMENTS */}
            {activeTab === 'announcements' && (
              <div className="space-y-6">
                
                {editingAnn && (
                  <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-800 space-y-4 max-w-xl">
                    <h3 className="font-bold text-lg text-white uppercase border-b border-zinc-900 pb-2">
                      {editingAnn.id ? 'Edit Announcement' : 'Post Broadcast'}
                    </h3>
                    <form onSubmit={handleSaveAnn} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs text-zinc-400 font-mono">Title</label>
                          <input
                            type="text"
                            required
                            value={editingAnn.title}
                            placeholder="e.g. CrossFit Masterclass"
                            onChange={(e) => setEditingAnn({...editingAnn, title: e.target.value})}
                            className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-sm text-white"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs text-zinc-400 font-mono">Broadcast Date</label>
                          <input
                            type="date"
                            required
                            value={editingAnn.date}
                            onChange={(e) => setEditingAnn({...editingAnn, date: e.target.value})}
                            className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-sm text-white"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs text-zinc-400 font-mono">Content Body</label>
                        <textarea
                          rows={4}
                          required
                          value={editingAnn.content}
                          placeholder="Type details regarding masterclass batches or closures here..."
                          onChange={(e) => setEditingAnn({...editingAnn, content: e.target.value})}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-xs text-white resize-none"
                        />
                      </div>

                      <div className="flex space-x-3">
                        <button
                          type="submit"
                          className="bg-red-600 hover:bg-red-700 text-white font-sans font-bold text-xs px-5 py-2.5 rounded cursor-pointer"
                        >
                          BROADCAST ANNOUNCEMENT
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingAnn(null)}
                          className="bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white text-xs px-5 py-2.5 rounded cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                <div className="bg-zinc-950 border border-zinc-900 rounded-xl overflow-hidden">
                  <div className="p-6 border-b border-zinc-900 flex justify-between items-center">
                    <h3 className="font-sans font-bold text-lg text-white uppercase">Gym Bulletins</h3>
                    <button
                      onClick={() => setEditingAnn({
                        id: 'ann-' + Date.now(),
                        title: '',
                        content: '',
                        date: new Date().toISOString().split('T')[0],
                        createdAt: new Date().toISOString()
                      })}
                      className="bg-red-600 hover:bg-red-700 text-white font-semibold text-xs px-4 py-2 rounded flex items-center space-x-1.5 cursor-pointer"
                    >
                      <Plus size={14} />
                      <span>POST BROADCAST</span>
                    </button>
                  </div>

                  <div className="p-6 space-y-4">
                    {announcements.map((ann, idx) => (
                      <div key={`${ann.id}-${idx}`} className="p-5 bg-zinc-900/30 border border-zinc-900 rounded-xl flex justify-between items-start gap-4">
                        <div className="space-y-1">
                          <div className="text-xs font-mono text-zinc-500">{ann.date}</div>
                          <h4 className="font-bold text-white font-sans">{ann.title}</h4>
                          <p className="text-sm text-zinc-400 leading-relaxed max-w-2xl">{ann.content}</p>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => setEditingAnn(ann)}
                            className="p-1.5 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white rounded cursor-pointer"
                          >
                            <Edit size={13} />
                          </button>
                          <button
                            onClick={() => handleDeleteAnn(ann.id)}
                            className="p-1.5 bg-red-600/10 border border-red-600/20 text-red-500 hover:text-white hover:bg-red-600 rounded cursor-pointer"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* TAB CONTENT: FORM RESPONSES */}
            {activeTab === 'responses' && (
              <div className="bg-zinc-950 border border-zinc-900 rounded-xl overflow-hidden">
                <div className="p-6 border-b border-zinc-900">
                  <h3 className="font-sans font-bold text-lg text-white uppercase">Inbox / Messages</h3>
                </div>
                <div className="divide-y divide-zinc-900">
                  {responses.map((resp) => (
                    <div key={resp.id} className="p-6 hover:bg-zinc-900/10 flex flex-col sm:flex-row justify-between sm:items-start gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-white text-base font-sans">{resp.name}</span>
                          <span className="text-xs font-mono text-zinc-500">{new Date(resp.createdAt).toLocaleString()}</span>
                        </div>
                        <div className="text-xs text-zinc-400 font-mono">
                          Email: {resp.email} | Phone: {resp.phone || 'N/A'}
                        </div>
                        <p className="text-sm text-zinc-300 leading-relaxed bg-zinc-900/40 p-4 rounded border border-zinc-900/60 mt-2">
                          "{resp.message}"
                        </p>
                      </div>
                    </div>
                  ))}
                  {responses.length === 0 && (
                    <div className="text-center py-12 text-zinc-500 text-sm">
                      Inbox is empty.
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB CONTENT: SETTINGS */}
            {activeTab === 'settings' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start max-w-5xl">
                {/* Gym Platform Settings */}
                <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-6 sm:p-8 space-y-6">
                  <div>
                    <h3 className="text-lg font-sans font-extrabold text-white uppercase tracking-tight flex items-center gap-2">
                      <Settings className="text-red-500 w-5 h-5" />
                      Gym Contact & Info
                    </h3>
                    <p className="text-zinc-500 text-xs font-mono">Configure contact details displayed across the live customer portal.</p>
                  </div>

                  <form onSubmit={handleUpdateSettingsForm} className="space-y-5">
                    <div className="space-y-1">
                      <label className="text-xs text-zinc-400 font-mono uppercase tracking-wider font-semibold">Support Desk Phone</label>
                      <input
                        type="text"
                        name="phone"
                        defaultValue={settings.phone}
                        required
                        className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs text-zinc-400 font-mono uppercase tracking-wider font-semibold">Support Desk Email</label>
                      <input
                        type="email"
                        name="email"
                        defaultValue={settings.email}
                        required
                        className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs text-zinc-400 font-mono uppercase tracking-wider font-semibold">Physical Location / Address</label>
                      <input
                        type="text"
                        name="address"
                        defaultValue={settings.address}
                        required
                        className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs text-zinc-400 font-mono uppercase tracking-wider font-semibold">WhatsApp Business Link Number</label>
                      <input
                        type="text"
                        name="whatsapp"
                        defaultValue={settings.whatsapp}
                        required
                        placeholder="+15551234567"
                        className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs text-zinc-400 font-mono uppercase tracking-wider font-semibold">Footer Details / Copyright Notice</label>
                      <textarea
                        name="footerDetails"
                        rows={3}
                        defaultValue={settings.footerDetails}
                        required
                        className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500 resize-none transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-sans font-bold py-3.5 rounded-lg text-sm uppercase tracking-wider cursor-pointer shadow-lg shadow-red-600/10 transition-all flex items-center justify-center space-x-2"
                    >
                      <Check className="w-4 h-4" />
                      <span>COMMIT SYSTEM CHANGES</span>
                    </button>
                  </form>
                </div>

                {/* Administrator Security & Password Reset */}
                <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-6 sm:p-8 space-y-6">
                  <div>
                    <h3 className="text-lg font-sans font-extrabold text-white uppercase tracking-tight flex items-center gap-2">
                      <Lock className="text-red-500 w-5 h-5" />
                      Admin Authority Access
                    </h3>
                    <p className="text-zinc-500 text-xs font-mono">Reset the secure login credentials used to unlock the Admin Central console.</p>
                  </div>

                  <form onSubmit={handleUpdateAdminCredentials} className="space-y-5">
                    {credMessage && (
                      <div className={`flex items-center space-x-2 text-xs py-3.5 px-4 rounded border font-sans ${
                        credMessage.type === 'success' 
                          ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                          : 'bg-red-500/10 border-red-500/20 text-red-400'
                      }`}>
                        {credMessage.type === 'success' ? (
                          <CheckCircle size={15} className="flex-shrink-0" />
                        ) : (
                          <AlertCircle size={15} className="flex-shrink-0" />
                        )}
                        <span>{credMessage.text}</span>
                      </div>
                    )}

                    <div className="space-y-1">
                      <label className="text-xs text-zinc-400 font-mono uppercase tracking-wider font-semibold">Admin Username</label>
                      <input
                        type="text"
                        required
                        value={adminUsername}
                        onChange={(e) => setAdminUsername(e.target.value)}
                        placeholder="manav20"
                        className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs text-zinc-400 font-mono uppercase tracking-wider font-semibold">New Secret Password</label>
                      <input
                        type="password"
                        required
                        value={newAdminPassword}
                        onChange={(e) => setNewAdminPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={updatingCreds}
                      className="w-full bg-red-600 hover:bg-red-700 disabled:bg-zinc-800 text-white font-sans font-bold py-3.5 rounded-lg text-sm uppercase tracking-wider cursor-pointer shadow-lg shadow-red-600/10 transition-all flex items-center justify-center space-x-2"
                    >
                      <Lock size={14} />
                      <span>{updatingCreds ? 'RESETTING...' : 'RESET ADMIN CREDENTIALS'}</span>
                    </button>
                  </form>
                </div>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
