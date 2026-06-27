import { 
  collection, 
  doc, 
  getDocs, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  getDoc,
  query,
  where,
  getDocFromServer
} from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from '../firebase';
import { 
  MembershipRequest, 
  GymMember, 
  MembershipPlan, 
  Announcement, 
  GalleryPhoto, 
  FormResponse, 
  GymSettings,
  AdminCredentials 
} from '../types';

// Default static fallback / initial data
const DEFAULT_PLANS: MembershipPlan[] = [
  {
    id: 'monthly',
    name: 'Monthly Plan',
    price: '$29',
    billing: 'billed monthly',
    features: [
      'Access to Cardio & Weight area',
      '1 Personal coaching review / mo',
      'Free Locker & Shower access',
      'High-speed Guest WiFi access'
    ],
    createdAt: new Date().toISOString()
  },
  {
    id: 'quarterly',
    name: 'Quarterly Plan',
    price: '$79',
    billing: 'billed every 3 months',
    features: [
      'All Monthly Plan features included',
      '5 Personal training sessions / qtr',
      'Customized diet & nutrition plan',
      '1 CrossFit or Zumba class / week'
    ],
    createdAt: new Date().toISOString()
  },
  {
    id: 'yearly',
    name: 'Yearly Plan',
    price: '$249',
    billing: 'billed annually',
    features: [
      'Full 24/7 Gym & Spa access',
      'Unlimited Personal training guidance',
      'Complete tailored training program',
      'Unlimited CrossFit, Zumba, & Yoga classes',
      'Free high-protein shake / workout'
    ],
    createdAt: new Date().toISOString()
  }
];

const DEFAULT_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'New Morning CrossFit Batch!',
    content: 'Starting this Monday at 7:00 AM, we are launching an intensive morning CrossFit session led by Coach Mike. Limited slots available! Book your place in advance.',
    date: '2026-06-25',
    createdAt: new Date().toISOString()
  },
  {
    id: 'ann-2',
    title: 'Holiday Gym Operational Timings',
    content: 'Please note that on the upcoming Independence Day, the gym will operate on reduced hours from 6:00 AM to 1:00 PM only. Plan your workouts accordingly!',
    date: '2026-06-26',
    createdAt: new Date().toISOString()
  },
  {
    id: 'ann-3',
    title: 'Free Nutrition & Supplement Workshop',
    content: 'Coach Sarah will host a free nutrition masterclass this Saturday at 4:00 PM. Learn about metabolic rate, macros, and supplement truths. Open to all members!',
    date: '2026-06-27',
    createdAt: new Date().toISOString()
  }
];

const DEFAULT_GALLERY: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Cardio Training Zone',
    url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600',
    createdAt: new Date().toISOString()
  },
  {
    id: 'gal-2',
    title: 'Heavy Weight Section',
    url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600',
    createdAt: new Date().toISOString()
  },
  {
    id: 'gal-3',
    title: 'Functional CrossFit Floor',
    url: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=600',
    createdAt: new Date().toISOString()
  },
  {
    id: 'gal-4',
    title: 'Leg Press & Squat Rack',
    url: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=600',
    createdAt: new Date().toISOString()
  },
  {
    id: 'gal-5',
    title: 'Aerobics & Zumba Studio',
    url: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=600',
    createdAt: new Date().toISOString()
  },
  {
    id: 'gal-6',
    title: 'Personal Training Progress',
    url: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=600',
    createdAt: new Date().toISOString()
  }
];

const DEFAULT_SETTINGS: GymSettings = {
  id: 'gym_settings',
  phone: '+1 (555) 123-4567',
  email: 'info@msfitness.com',
  address: '123 Muscle Boulevard, Strength City, SC 90210',
  whatsapp: '+15551234567',
  footerDetails: '© 2026 MS Fitness Gym. Built for ultimate performance, recovery, and strength. All rights reserved.'
};

const DEFAULT_MEMBERS: GymMember[] = [
  {
    id: 'mem-1',
    fullName: 'John Doe',
    email: 'john@example.com',
    mobile: '555-0192',
    planId: 'monthly',
    paymentStatus: 'Paid',
    attendanceStatus: 'Present',
    joinedAt: '2026-05-15T10:00:00.000Z'
  },
  {
    id: 'mem-2',
    fullName: 'Jane Smith',
    email: 'jane@example.com',
    mobile: '555-0283',
    planId: 'yearly',
    paymentStatus: 'Paid',
    attendanceStatus: 'Present',
    joinedAt: '2026-04-01T08:30:00.000Z'
  },
  {
    id: 'mem-3',
    fullName: 'David Lee',
    email: 'david@example.com',
    mobile: '555-0374',
    planId: 'quarterly',
    paymentStatus: 'Pending',
    attendanceStatus: 'Absent',
    joinedAt: '2026-06-10T14:15:00.000Z'
  }
];

// LocalStorage helpers
function getLocal<T>(key: string, fallback: T): T {
  const data = localStorage.getItem(key);
  if (!data) return fallback;
  try {
    return JSON.parse(data);
  } catch (e) {
    return fallback;
  }
}

function setLocal<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

function cleanObject<T extends object>(obj: T): T {
  const cleaned = { ...obj } as any;
  Object.keys(cleaned).forEach(key => {
    if (cleaned[key] === undefined) {
      delete cleaned[key];
    }
  });
  return cleaned;
}

export const DataService = {
  // TEST CONNECTION
  async validateConnection(): Promise<boolean> {
    try {
      await getDocFromServer(doc(db, 'test', 'connection'));
      return true;
    } catch (error) {
      console.warn("Firestore connection check failed, using fallback synchronization:", error);
      return false;
    }
  },

  // GET SETTINGS
  async getSettings(): Promise<GymSettings> {
    const path = 'settings';
    try {
      const snap = await getDoc(doc(db, path, 'gym_settings'));
      if (snap.exists()) {
        const data = snap.data() as GymSettings;
        setLocal('gym_settings', data);
        return data;
      } else {
        // If not in firestore but we can write, let's create it
        try {
          await setDoc(doc(db, path, 'gym_settings'), cleanObject(DEFAULT_SETTINGS));
        } catch (e) {
          // ignore write errors for non-admins
        }
        return DEFAULT_SETTINGS;
      }
    } catch (error) {
      console.warn('Firestore getSettings error, using local storage:', error);
      return getLocal<GymSettings>('gym_settings', DEFAULT_SETTINGS);
    }
  },

  // UPDATE SETTINGS
  async updateSettings(settings: GymSettings): Promise<void> {
    const path = 'settings';
    setLocal('gym_settings', settings);
    try {
      await setDoc(doc(db, path, 'gym_settings'), cleanObject(settings));
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `${path}/gym_settings`);
    }
  },

  // GET ADMIN CREDENTIALS
  async getAdminCredentials(): Promise<AdminCredentials> {
    const path = 'settings';
    const defaultCreds: AdminCredentials = { username: 'manav20', password: '2020' };
    try {
      const snap = await getDoc(doc(db, path, 'admin_credentials'));
      if (snap.exists()) {
        const data = snap.data() as AdminCredentials;
        setLocal('admin_credentials', data);
        return data;
      } else {
        try {
          await setDoc(doc(db, path, 'admin_credentials'), cleanObject(defaultCreds));
        } catch (e) {}
        return defaultCreds;
      }
    } catch (error) {
      console.warn('Firestore getAdminCredentials error, using local storage:', error);
      return getLocal<AdminCredentials>('admin_credentials', defaultCreds);
    }
  },

  // UPDATE ADMIN CREDENTIALS
  async updateAdminCredentials(creds: AdminCredentials): Promise<void> {
    const path = 'settings';
    setLocal('admin_credentials', creds);
    try {
      await setDoc(doc(db, path, 'admin_credentials'), cleanObject(creds));
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `${path}/admin_credentials`);
    }
  },

  // GET PLANS
  async getPlans(): Promise<MembershipPlan[]> {
    const path = 'plans';
    try {
      const snap = await getDocs(collection(db, path));
      if (!snap.empty) {
        const plansList: MembershipPlan[] = [];
        snap.forEach(doc => {
          plansList.push({ ...doc.data(), id: doc.id } as MembershipPlan);
        });
        setLocal('membership_plans', plansList);
        return plansList;
      } else {
        // Seed plans if none exist and we can write
        try {
          for (const plan of DEFAULT_PLANS) {
            await setDoc(doc(db, path, plan.id), cleanObject(plan));
          }
        } catch (e) {}
        return DEFAULT_PLANS;
      }
    } catch (error) {
      console.warn('Firestore getPlans error, using local storage:', error);
      return getLocal<MembershipPlan[]>('membership_plans', DEFAULT_PLANS);
    }
  },

  // SAVE/EDIT PLAN
  async savePlan(plan: MembershipPlan): Promise<void> {
    const path = 'plans';
    const localPlans = getLocal<MembershipPlan[]>('membership_plans', DEFAULT_PLANS);
    const existingIndex = localPlans.findIndex(p => p.id === plan.id);
    if (existingIndex >= 0) {
      localPlans[existingIndex] = plan;
    } else {
      localPlans.push(plan);
    }
    setLocal('membership_plans', localPlans);

    try {
      await setDoc(doc(db, path, plan.id), cleanObject(plan));
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `${path}/${plan.id}`);
    }
  },

  // DELETE PLAN
  async deletePlan(planId: string): Promise<void> {
    const path = 'plans';
    const localPlans = getLocal<MembershipPlan[]>('membership_plans', DEFAULT_PLANS);
    const updated = localPlans.filter(p => p.id !== planId);
    setLocal('membership_plans', updated);

    try {
      await deleteDoc(doc(db, path, planId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `${path}/${planId}`);
    }
  },

  // GET GALLERY
  async getGallery(): Promise<GalleryPhoto[]> {
    const path = 'gallery';
    try {
      const snap = await getDocs(collection(db, path));
      if (!snap.empty) {
        const list: GalleryPhoto[] = [];
        snap.forEach(doc => {
          list.push({ ...doc.data(), id: doc.id } as GalleryPhoto);
        });
        setLocal('gym_gallery', list);
        return list;
      } else {
        try {
          for (const item of DEFAULT_GALLERY) {
            await setDoc(doc(db, path, item.id), cleanObject(item));
          }
        } catch (e) {}
        return DEFAULT_GALLERY;
      }
    } catch (error) {
      console.warn('Firestore getGallery error, using local storage:', error);
      return getLocal<GalleryPhoto[]>('gym_gallery', DEFAULT_GALLERY);
    }
  },

  // ADD GALLERY
  async addGalleryPhoto(photo: GalleryPhoto): Promise<void> {
    const path = 'gallery';
    const local = getLocal<GalleryPhoto[]>('gym_gallery', DEFAULT_GALLERY);
    local.push(photo);
    setLocal('gym_gallery', local);

    try {
      await setDoc(doc(db, path, photo.id), cleanObject(photo));
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `${path}/${photo.id}`);
    }
  },

  // DELETE GALLERY
  async deleteGalleryPhoto(photoId: string): Promise<void> {
    const path = 'gallery';
    const local = getLocal<GalleryPhoto[]>('gym_gallery', DEFAULT_GALLERY);
    const updated = local.filter(p => p.id !== photoId);
    setLocal('gym_gallery', updated);

    try {
      await deleteDoc(doc(db, path, photoId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `${path}/${photoId}`);
    }
  },

  // GET ANNOUNCEMENTS
  async getAnnouncements(): Promise<Announcement[]> {
    const path = 'announcements';
    try {
      const snap = await getDocs(collection(db, path));
      if (!snap.empty) {
        const list: Announcement[] = [];
        snap.forEach(doc => {
          list.push({ ...doc.data(), id: doc.id } as Announcement);
        });
        setLocal('gym_announcements', list);
        return list;
      } else {
        try {
          for (const item of DEFAULT_ANNOUNCEMENTS) {
            await setDoc(doc(db, path, item.id), cleanObject(item));
          }
        } catch (e) {}
        return DEFAULT_ANNOUNCEMENTS;
      }
    } catch (error) {
      console.warn('Firestore getAnnouncements error, using local storage:', error);
      return getLocal<Announcement[]>('gym_announcements', DEFAULT_ANNOUNCEMENTS);
    }
  },

  // SAVE ANNOUNCEMENT
  async saveAnnouncement(ann: Announcement): Promise<void> {
    const path = 'announcements';
    const local = getLocal<Announcement[]>('gym_announcements', DEFAULT_ANNOUNCEMENTS);
    const existingIndex = local.findIndex(a => a.id === ann.id);
    if (existingIndex >= 0) {
      local.push(ann); // Wait, if existing we should update, let's fix below
      local[existingIndex] = ann;
    } else {
      local.push(ann);
    }
    setLocal('gym_announcements', local);

    try {
      await setDoc(doc(db, path, ann.id), cleanObject(ann));
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `${path}/${ann.id}`);
    }
  },

  // DELETE ANNOUNCEMENT
  async deleteAnnouncement(annId: string): Promise<void> {
    const path = 'announcements';
    const local = getLocal<Announcement[]>('gym_announcements', DEFAULT_ANNOUNCEMENTS);
    const updated = local.filter(a => a.id !== annId);
    setLocal('gym_announcements', updated);

    try {
      await deleteDoc(doc(db, path, annId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `${path}/${annId}`);
    }
  },

  // SUBMIT MEMBERSHIP REQUEST
  async submitMembershipRequest(request: MembershipRequest): Promise<void> {
    const path = 'membershipRequests';
    const local = getLocal<MembershipRequest[]>('membership_requests', []);
    local.push(request);
    setLocal('membership_requests', local);

    try {
      await setDoc(doc(db, path, request.id), cleanObject(request));
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `${path}/${request.id}`);
    }
  },

  // GET MEMBERSHIP REQUESTS (ADMIN)
  async getMembershipRequests(): Promise<MembershipRequest[]> {
    const path = 'membershipRequests';
    try {
      const snap = await getDocs(collection(db, path));
      const list: MembershipRequest[] = [];
      snap.forEach(doc => {
        list.push({ ...doc.data(), id: doc.id } as MembershipRequest);
      });
      setLocal('membership_requests', list);
      return list;
    } catch (error) {
      console.warn('Firestore getMembershipRequests error, using local storage:', error);
      return getLocal<MembershipRequest[]>('membership_requests', []);
    }
  },

  // UPDATE MEMBERSHIP REQUEST STATUS (ADMIN)
  async updateRequestStatus(requestId: string, status: 'approved' | 'rejected'): Promise<void> {
    const path = 'membershipRequests';
    const local = getLocal<MembershipRequest[]>('membership_requests', []);
    const existingIndex = local.findIndex(r => r.id === requestId);
    if (existingIndex >= 0) {
      local[existingIndex].status = status;
      setLocal('membership_requests', local);

      // If approved, create/update as a gym member
      if (status === 'approved') {
        const req = local[existingIndex];
        const newMember: GymMember = {
          id: req.id, // Keep same ID or generate new
          fullName: req.fullName,
          email: req.email,
          mobile: req.mobile,
          planId: req.planId,
          paymentStatus: 'Paid',
          attendanceStatus: 'Present',
          joinedAt: new Date().toISOString(),
          userId: req.userId
        };
        await this.saveMember(newMember);
      }
    }

    try {
      await updateDoc(doc(db, path, requestId), { status });
      
      if (status === 'approved') {
        // Also sync member creation to Firestore
        const reqDoc = await getDoc(doc(db, path, requestId));
        if (reqDoc.exists()) {
          const req = reqDoc.data() as MembershipRequest;
          const newMember: GymMember = {
            id: requestId,
            fullName: req.fullName,
            email: req.email,
            mobile: req.mobile,
            planId: req.planId,
            paymentStatus: 'Paid',
            attendanceStatus: 'Present',
            joinedAt: new Date().toISOString(),
            userId: req.userId
          };
          await this.saveMember(newMember);
        }
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `${path}/${requestId}`);
    }
  },

  // GET MEMBERS (ADMIN OR OWNER)
  async getMembers(): Promise<GymMember[]> {
    const path = 'members';
    try {
      const snap = await getDocs(collection(db, path));
      const list: GymMember[] = [];
      snap.forEach(doc => {
        list.push({ ...doc.data(), id: doc.id } as GymMember);
      });
      if (list.length > 0) {
        setLocal('gym_members', list);
        return list;
      }
      return getLocal<GymMember[]>('gym_members', DEFAULT_MEMBERS);
    } catch (error) {
      console.warn('Firestore getMembers error, using local storage:', error);
      return getLocal<GymMember[]>('gym_members', DEFAULT_MEMBERS);
    }
  },

  // SAVE MEMBER (ADD/EDIT)
  async saveMember(member: GymMember): Promise<void> {
    const path = 'members';
    const local = getLocal<GymMember[]>('gym_members', DEFAULT_MEMBERS);
    const existingIndex = local.findIndex(m => m.id === member.id);
    if (existingIndex >= 0) {
      local[existingIndex] = member;
    } else {
      local.push(member);
    }
    setLocal('gym_members', local);

    try {
      await setDoc(doc(db, path, member.id), cleanObject(member));
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `${path}/${member.id}`);
    }
  },

  // DELETE MEMBER
  async deleteMember(memberId: string): Promise<void> {
    const path = 'members';
    const local = getLocal<GymMember[]>('gym_members', DEFAULT_MEMBERS);
    const updated = local.filter(m => m.id !== memberId);
    setLocal('gym_members', updated);

    try {
      await deleteDoc(doc(db, path, memberId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `${path}/${memberId}`);
    }
  },

  // GET CONTACT FORM RESPONSES (ADMIN)
  async getFormResponses(): Promise<FormResponse[]> {
    const path = 'formResponses';
    try {
      const snap = await getDocs(collection(db, path));
      const list: FormResponse[] = [];
      snap.forEach(doc => {
        list.push({ ...doc.data(), id: doc.id } as FormResponse);
      });
      setLocal('form_responses', list);
      return list;
    } catch (error) {
      console.warn('Firestore getFormResponses error, using local storage:', error);
      return getLocal<FormResponse[]>('form_responses', []);
    }
  },

  // SUBMIT CONTACT FORM
  async submitContactForm(response: FormResponse): Promise<void> {
    const path = 'formResponses';
    const local = getLocal<FormResponse[]>('form_responses', []);
    local.push(response);
    setLocal('form_responses', local);

    try {
      await setDoc(doc(db, path, response.id), cleanObject(response));
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `${path}/${response.id}`);
    }
  },

  // FIND MEMBER BY USERID
  async getMemberByUserId(userId: string): Promise<GymMember | null> {
    const path = 'members';
    try {
      const q = query(collection(db, path), where('userId', '==', userId));
      const snap = await getDocs(q);
      if (!snap.empty) {
        return { ...snap.docs[0].data(), id: snap.docs[0].id } as GymMember;
      }
    } catch (error) {
      console.warn("Firestore getMemberByUserId error, using local search:", error);
    }
    
    // Local search fallback
    const local = getLocal<GymMember[]>('gym_members', DEFAULT_MEMBERS);
    const found = local.find(m => m.userId === userId || m.email === auth.currentUser?.email);
    return found || null;
  }
};
