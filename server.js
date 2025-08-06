const express = require(`express`);
const cors = require(`cors`);
const dotenv = require(`dotenv`);
const axios = require(`axios`);

dotenv.config();

const app = express();

app.use(
  cors({
    origin: [`http://127.0.0.1:5501`, `http://localhost:5501`],
    methods: [`OPTIONS`, `POST`, `DELETE`],
  })
);

app.use(express.json());

app.post(`/google/login`, (req, res) => {
  const { accessToken } = req.body;
  axios
    .get(
      `https://www.googleapis.com/oauth2/v2/userinfo?access_token=${accessToken}`
    )
    .then((response) => res.send(response.data));
});

app.delete(`/google/logout`, (req, res) => {
  const { accessToken } = req.body;
  axios
    .get(`https://accounts.google.com/o/oauth2/revoke?token=${accessToken}`)
    .then((response) => res.send(`로그아웃 성공!!`));
});

app.listen(3000, () => console.log(`server started!!`));
