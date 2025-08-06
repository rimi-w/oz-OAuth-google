import { env } from "./src/constants/env.js";

const loginButton = document.querySelector(`#google`);
const logoutButton = document.querySelector(`#logout_button`);
const userImg = document.querySelector(`#user_img`);
const userName = document.querySelector(`#user_name`);

const redirectUri = `http://localhost:5501`;
const googleClientId = env.googleClientId;

loginButton.onclick = () => {
  location.href = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${googleClientId}&redirect_uri=${redirectUri}&response_type=token&scope=email profile`;
};

const parsedHash = new URLSearchParams(window.location.hash.substring(1));
const accessToken = parsedHash.get("access_token");

if (accessToken) {
  axios
    .post(`http://localhost:3000/google/login`, { accessToken })
    .then((res) => {
      userImg.src = res.data.picture;
      userName.textContent = res.data.name;
    });

  logoutButton.onclick = () => {
    axios
      .delete(`http://localhost:3000/google/logout`, {
        data: { accessToken },
      })
      .then((res) => {
        console.log(res);
        userImg.src = ``;
        userName.textContent = ``;
      });
  };
}
