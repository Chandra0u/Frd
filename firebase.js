import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const firebaseConfig={apiKey:"AIzaSyCGeu22Cwu7lMy_rYohQaDSHvhK5535Thw",authDomain:"frds-money.firebaseapp.com",projectId:"frds-money",storageBucket:"frds-money.firebasestorage.app",messagingSenderId:"216143569164",appId:"1:216143569164:web:fa666b191626e178d8a929",measurementId:"G-CYE1H6SWHW"};
const app=initializeApp(firebaseConfig);const auth=getAuth(app);const db=getFirestore(app);console.log('Firebase connected');export{auth,db};
