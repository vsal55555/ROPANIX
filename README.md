# 🗺️ RopaniX — Nepal Land Area Converter

A web-based tool to simplify and standardize land measurement conversions across the different unit systems used in Nepal.

**🔗 Live Demo:** [ropanix-1.onrender.com](https://ropanix-1.onrender.com/)

---

## 📖 Overview

In Nepal, land is measured using multiple systems depending on the region:

- **Ropani system** (Ropani, Aana, Paisa, Daam) — commonly used in hilly regions
- **Bigha system** (Bigha, Kattha, Dhur) — widely used in the Terai
- **Modern units** (Square Meter, Square Feet) — used in engineering, banking, and legal documentation

RopaniX brings all three together in one simple, fast, real-time converter.

---

## 🏗️ Flow Diagram

*(Add your flow diagram image here, e.g. `![Flow Diagram](./assets/flow-diagram.png)`)*

---

## ⚙️ Technology Approach

The application was designed as a **frontend-driven** tool combined with a **containerized deployment workflow**.

### Frontend
- **React** — dynamic UI with real-time updates
- **JavaScript** — precise and consistent conversion logic
- **CSS Grid** — structured and responsive layout

### DevOps & Deployment
- **Docker (via WSL environment)** — used to build a production-ready container image
- **Nginx** — used inside the container to serve the optimized React build
- **Render** — cloud platform used to deploy the containerized application

This setup ensures:
- Reduced server dependency and consistent runtime environments
- Easy portability across machines with improved response speed (near-zero latency)
- Simple deployment via Docker and static hosting

---

## 🚀 Getting Started

### 1. Create the React App (Vite)

```bash
npm create vite@latest ropanix
cd ropanix
npm install
npm run dev
```

### 2. Project Structure

```
src/
├── components/
├── utils/
├── App.jsx
```

---

## 🐳 Dockerizing the App

> Note: The React app itself does **not** run inside Docker. Instead, React is built into static files, which are then served by Nginx inside the container.

### Dockerfile

```dockerfile
# Step 1: Build React app
FROM node:18 AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm install

COPY . .
RUN npm run build

# Step 2: Serve using Nginx
FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### .dockerignore

```
node_modules
dist
.git
Dockerfile
.dockerignore
```

### Build & Run Locally

```bash
# Build the image
docker build -t ropanix .

# Run locally to test before upload
docker run -p 3000:80 ropanix

# Open in browser
http://localhost:3000
```

---

## 📦 Push to Docker Hub

```bash
# Log in to Docker Hub
docker login

# Tag the image (create a repo on hub.docker.com first)
docker tag ropanix <your-dockerhub-username>/ropanix:latest

# Push the image
docker push <your-dockerhub-username>/ropanix:latest
```

---

## ☁️ Deploy on Render

1. Go to [render.com](https://render.com)
2. Click **New → Web Service**
3. Choose **Deploy from existing image**
4. Enter your image:
   ```
   <your-dockerhub-username>/ropanix:latest
   ```
5. Configure:
   - **Port:** `80`
6. Click **Deploy**

Once deployed, your app will be live at a Render-provided URL (e.g. `https://ropanix-1.onrender.com`).

---

## 🧾 Conclusion

Overall, the application demonstrates how a lightweight frontend solution — powered by React and deployed through a Docker-based workflow — can deliver reliable and scalable results. It reflects a practical approach to building production-ready systems while maintaining minimal complexity.

---

## 👨‍💻 Author

**Bishal Shrestha**

Data Engineering Capstone Project

## 🎥 Project Demo

Watch the complete project demo here:

🔗 [click me!](https://bishalshrestha.notion.site/Built-Deployed-a-Nepal-Land-Area-Converter-362769801fd6800abb1bd5388a864f9c)
