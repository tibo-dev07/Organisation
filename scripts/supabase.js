import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@ react-native-async-storage/async-storage'
import { Platform } from 'react-native'

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;


const ExpoCompatibleStorage = {
    getItem: (key) => {
        if (Platform.OS === 'web') {
            if (typeof localStorage === 'undefined') {
                return Promise.resolve(null);
            }
            return Promise.resolve(localStorage.getItem(key));
        }
        return AsyncStorage.getItem(key)
    },
    setItem: (key, value) => {
        if (Platform.OS === 'web') {
            if (typeof localStorage === 'undefined') {
                return Promise.resolve();
            }
            localStorage.setItem(key, value);
            return Promise.resolve();
        }
        return AsyncStorage.setItem(key, value)
    },
    removeItem: (key) => {
        if (Platform.OS === 'web') {
            if (typeof localStorage === 'undefined') {
                return Promise.resolve();
            }
            localStorage.removeItem(key)
            return Promise.resolve();
        }
        return AsyncStorage.removeItem(key)
    }
}
export const supabase = createClient(supabaseURL, supabaseAnonKey, {
    auth: {
        storage: ExpoCompatibleStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrlP: false
    }
})