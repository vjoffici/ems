import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.skcet.smartenergy',
  appName: 'smart-energy',
  webDir: 'build',
  plugins: {
    GoogleAuth: {
      scopes: ['profile', 'email'],
      serverClientId: '775343787073-cl4hgeiv8qfurjctd9i8i9va6j0j8tor.apps.googleusercontent.com',
      forceCodeForRefreshToken: true
    }
  }
};

export default config;