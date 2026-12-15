import './style.css'

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut, GoogleAuthProvider, signInWithPopup, connectAuthEmulator} from "firebase/auth";
//fire base imports
import { getFirestore, collection, addDoc ,getDocs, connectFirestoreEmulator } from "firebase/firestore";



// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDuXpTkT1Xmz1CYubI2JgMK6855G3T7LNI",
  authDomain: "innlogging-c6796.firebaseapp.com",
  projectId: "innlogging-c6796",
  storageBucket: "innlogging-c6796.firebasestorage.app",
  messagingSenderId: "906892634988",
  appId: "1:906892634988:web:39ca54d478a7c3e3e32149"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();

if (import.meta.env.VITE_USE_FIREBASE_EMULATOR === "true") {
  connectAuthEmulator(auth, "http://localhost:9099");
  connectFirestoreEmulator(db, "localhost", 8080);
}
// UI-DOM elements
const signInWithGoogleButtonEl = document.getElementById("sign-in-with-google-btn")
const loggedOutview = document.querySelector<HTMLDivElement>("#logged-out-view")!;
const loggedInView = document.querySelector<HTMLDivElement>("#logged-in-view")!;
const emailInput = document.querySelector<HTMLInputElement>("#email-input")!;
const passwordInput = document.querySelector<HTMLInputElement>("#password-input")!;
const signInBtn = document.querySelector<HTMLButtonElement>("#sign-in-btn")!;
const registerBtn = document.querySelector<HTMLButtonElement>("#register-btn")!;
const firstNameInput = document.querySelector<HTMLInputElement>("#first-name-inp")!;
const lastNameInput = document.querySelector<HTMLInputElement>("#last-name-inp")!;
const noOfCatsInput = document.querySelector<HTMLInputElement>("#no-of-cats-inp")!;
const addToDbBtn = document.querySelector<HTMLButtonElement>("#add-to-db-btn")!;
const userList = document.querySelector<HTMLUListElement>("#user-list")!;
const signOutButtonEl = document.getElementById("sign-out-btn")!


userList!.innerHTML = "";
const snapshot = await getDocs(collection(db, "users"));


snapshot.forEach(
(doc) => {
  userList!.innerHTML += `<li>${doc.data().firstName} ${doc.data().lastName} has ${doc.data().noOfCats} cats</li>`
  
  
 }
)
//UI hendelseslyttere
signInBtn?.addEventListener("click", authSignInWithEmail);
registerBtn?.addEventListener("click", authRegisterWithEmail);
addToDbBtn?.addEventListener("click", addToDb );
signOutButtonEl?.addEventListener("click", authSignOut);
signInWithGoogleButtonEl?.addEventListener("click", authSignInWithGoogle);





async function addToDb() {
  const firstName: string = firstNameInput.value;
  const lastName: string = lastNameInput.value;
  const noOfCats: number = Number(noOfCatsInput.value);

  await addDoc(collection(db, "users"), {
    firstName: firstName,
    lastName: lastName,
    noOfCats: noOfCats,
  });

}
// kjørekode

onAuthStateChanged(auth, (user) => {
  if (user) {
    // User is signed in, see docs for a list of available properties
    // https://firebase.google.com/docs/reference/js/auth.user
    showLoggedInView()
    // ...
  } else {
    showLoggedOutView()
    // User is signed out
    // ...
  }});


// funksjoner for å logge inn med epost og passord

function authSignInWithGoogle() {
  signInWithPopup(auth, provider)
    .then(() => {
      console.log("Signed in with Google")
    })
    .catch((error) => {
      console.error(error.message)
    });
}

function authSignInWithEmail() {
  const email : string = emailInput.value;
  const password : string = passwordInput.value;

signInWithEmailAndPassword(auth, email, password)
  .then(() => {
    // Signed in 

    // ...
    
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.error(errorCode, errorMessage)
  });
}
function authRegisterWithEmail() {
const email = emailInput.value;
const password = passwordInput.value;


createUserWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user; 
    console.log(user.uid)
    showLoggedInView()
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.error(errorCode, errorMessage)
    // ..
  });

  emailInput.value=""
  passwordInput.value=""
}

// UI funksjoner for å vise og skjule innloggings- og registreringsskjemaer


function showLoggedOutView() {
loggedOutview.style.display = "flex"
loggedInView.style.display = "none"
}
function showLoggedInView() {
loggedInView.style.display = "flex";
loggedOutview.style.display = "none";
}





function authSignOut() {
    signOut(auth)
        .then(() => {
            showLoggedOutView()
        }).catch((error) => {
            console.error(error.message)
        })
}
//await addDoc(collection(db, "users"), {
//  firstName: "Ada",
//  lastName: "Lovelace",
//  noOfCats: 2,
//})


