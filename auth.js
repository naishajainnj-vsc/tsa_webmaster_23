
import {
    auth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile
} from "./firebase.js";

const form = document.getElementById("auth-form");
const toggleLink = document.getElementById("toggle-auth");
const title = document.getElementById("form-title");
const description = document.getElementById("form-description");
const button = document.getElementById("submit-button");
const message = document.getElementById("auth-message");
const nameField = document.getElementById("name-field");
const displayName = document.getElementById("display-name");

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

    nameField.style.display = isSignUp ? "block" : "none";
    displayName.required = isSignUp;

    message.textContent = "";
});

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        if (isSignUp) {
            const name = displayName.value.trim();

            if (!name) {
                message.textContent = "Please enter a display name.";
                return;
            }

            const userCredential = await createUserWithEmailAndPassword(
                auth, email, password
            );

            await updateProfile(userCredential.user, {
                displayName: name
            });

            message.textContent = `Welcome to Mosaic, ${name}!`;

        } else {
            await signInWithEmailAndPassword(auth, email, password);
            message.textContent = "Signed in successfully!";
        }

    } catch (error) {
        message.textContent = error.message;
    }
});
