# ---- Stage 1: Build ----
    FROM node:20-alpine AS build
    
    WORKDIR /depeazer_khalil_final_site
    
    COPY package*.json ./
    RUN npm ci --legacy-peer-deps
    
    COPY . .
    RUN npm run build
    
    # ---- Stage 2: Serve ----
    FROM node:20-alpine
    
    RUN npm install -g serve
    
    WORKDIR /depeazer_khalil_final_site
    
    COPY --from=build /depeazer_khalil_final_site/build ./build
    
    EXPOSE 5575
    
    CMD ["serve", "-s", "build", "-l", "5575"]