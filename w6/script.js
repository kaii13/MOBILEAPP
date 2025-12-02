
{/* <script type="module"> */}
  // Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyD_sxgJz0bl2LECIvS4rW9rV3C8aVFh15Q",
    authDomain: "mobile-6a921.firebaseapp.com",
    projectId: "mobile-6a921",
    storageBucket: "mobile-6a921.firebasestorage.app",
    messagingSenderId: "184476104560",
    appId: "1:184476104560:web:d8c502f1e136f262e281b5",
    measurementId: "G-17GXD8N60N"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const db=getDatabase(app);
  console.log(db)
// </script>