// Everything that differs between copies of this app lives in this file.
// Nothing here is secret: secret keys live on the Cloudflare Worker.
window.APP_CONFIG = {
  familyName: 'Elbogen',
  allowNewFamilies: true,
  storagePrefix: '',
  familiesCollection: 'families',
  firebase: {
    apiKey: "AIzaSyBTIZHFWpM4yQjvlDEXtiAlEDQ2kZ76AGY",
    authDomain: "elbogen-family-home.firebaseapp.com",
    projectId: "elbogen-family-home",
    storageBucket: "elbogen-family-home.firebasestorage.app",
    messagingSenderId: "975298959171",
    appId: "1:975298959171:web:e1f22b169f3e072c4981f6"
  },
  googleClientId: '975298959171-rgqk50a2nimgq94ml27s22qfrfvhmejj.apps.googleusercontent.com',
  sonosClientId: '487f02bf-37c4-482e-a9e0-aff8c3faff42',
  connectWorkerUrl: 'https://family-worker.mcelbogen.workers.dev',
  aiWorkerUrl: '',
  ovenWorkerUrl: '',
  defaultPhilosophy: ''
};











