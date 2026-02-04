
import { supabase } from '@/lib/customSupabaseClient';

export const dataService = {
  // --- Auth Methods ---
  login: async (email, password) => {
    try {
      console.log('dataService.login: Attempting login for', email);
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        console.error('dataService.login: Error', error.message);
        return { success: false, message: error.message };
      }

      console.log('dataService.login: Success', data.user.id);
      return { success: true, user: data.user, session: data.session };
    } catch (err) {
      console.error('dataService.login: Unexpected error:', err);
      return { success: false, message: 'An unexpected error occurred during login.' };
    }
  },

  logout: async () => {
    console.log('dataService.logout: Logging out...');
    const { error } = await supabase.auth.signOut();
    if (error) console.error('dataService.logout: Error', error);
    else console.log('dataService.logout: Success');
  },

  isAuthenticated: async () => {
    const { data: { session } } = await supabase.auth.getSession();
    console.log('dataService.isAuthenticated:', !!session);
    return !!session;
  },

  getCurrentUser: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    console.log('dataService.getCurrentUser:', user?.id);
    return user;
  },

  // --- Donation Requests (Unified Table for ALL Types) ---

  // Fetch requests filtered by type from donations table
  getDonationRequests: async (type = null) => {
    console.log(`dataService.getDonationRequests: Fetching start. Type filter: ${JSON.stringify(type)}`);

    let query = supabase
      .from('donations')
      .select('*')
      .order('created_at', { ascending: false });

    if (type) {
      if (Array.isArray(type)) {
        query = query.in('donation_type', type);
      } else {
        query = query.eq('donation_type', type);
      }
    }

    const { data, error, count } = await query;

    if (error) {
      console.error('dataService.getDonationRequests: Error fetching data:', error);
      throw error;
    }

    console.log(`dataService.getDonationRequests: Fetch success. Received ${data?.length} records.`);
    return data;
  },

  // Helpers for specific sections using ONLY donations
  getDonations: async () => {
    console.log('dataService.getDonations: calling getDonationRequests("Donasi")...');
    return await dataService.getDonationRequests('Donasi');
  },

  getVolunteers: async () => {
    console.log('dataService.getVolunteers: calling getDonationRequests("Volunteer")...');
    return await dataService.getDonationRequests('Volunteer');
  },

  getPartnerships: async () => {
    console.log('dataService.getPartnerships: calling getDonationRequests("Partnership")...');
    return await dataService.getDonationRequests('Partnership');
  },

  getGeneralRequests: async () => {
    console.log('dataService.getGeneralRequests: calling getDonationRequests(["Pertanyaan", "Lainnya"])...');
    return await dataService.getDonationRequests(['Pertanyaan', 'Lainnya']);
  },

  // Generic Create
  createDonationRequest: async (data) => {
    console.log('dataService.createDonationRequest: Creating record...', data);
    const { error } = await supabase
      .from('donations')
      .insert([data]);

    if (error) {
      console.error('dataService.createDonationRequest: Error', error);
      throw error;
    }
    console.log('dataService.createDonationRequest: Success');
    return true;
  },

  // Generic Update
  updateDonationRequest: async (id, updates) => {
    console.log(`dataService.updateDonationRequest: Updating record ${id}...`, updates);
    const { data, error } = await supabase
      .from('donations')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('dataService.updateDonationRequest: Error', error);
      throw error;
    }
    console.log('dataService.updateDonationRequest: Success', data);
    return data;
  },

  // Generic Delete
  deleteDonationRequest: async (id) => {
    console.log(`dataService.deleteDonationRequest: Deleting record ${id}...`);
    const { error } = await supabase
      .from('donations')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('dataService.deleteDonationRequest: Error', error);
      throw error;
    }
    console.log('dataService.deleteDonationRequest: Success');
    return true;
  }
};
