import {
    auth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut
} from "./firebase.js";

const form = document.getElementById("auth-form");
const toggleLink = document.getElementById("toggle-auth");
const title = document.getElementById("form-title");
const description = document.getElementById("form-description");
const button = document.getElementById("submit-button");
const message = document.getElementById("auth-message");

let isSignUp = false;

toggleLink.addEventListener("click", (event) => {
    event.preventDefault();

    isSignUp = !isSignUp;

    title.textContent = isSignUp ? "Create an Account" : "Welcome Back!";
    description.textContent = isSignUp
        ? "Join Mosaic today."
        : "Sign in to continue exploring Mosaic.";

    button.textContent = isSignUp ? "Create Account" : "Sign In";
    toggleLink.textContent = isSignUp ? "Sign in" : "Create one";
    message.textContent = "";
});

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        if (isSignUp) {
            await createUserWithEmailAndPassword(auth, email, password);
            message.textContent = "Account created successfully!";
        } else {
            await signInWithEmailAndPassword(auth, email, password);
            message.textContent = "Signed in successfully!";
        }
    } catch (error) {
        message.textContent = error.message;
    }
});
