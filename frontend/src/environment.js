let IS_PROD = false;
const server = IS_PROD ?
    "https://meet-spherebackend.onrender.com" : // => for prod

    "http://localhost:8000"  // => for dev


export default server;