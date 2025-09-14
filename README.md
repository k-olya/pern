## PERN (postgres + nginx + react + node) stack in docker
Docker compose template for react-based SPA with node.js backend


### how to run
1. edit `.env`:
```
POSTGRES_USER=db
POSTGRES_PASSWORD=replace-with-secure-passsword
POSTGRES_DB=db
POSTGRES_PORT=5432
NGINX_PORT=8080
NODE_ENV=production
NODE_BACKEND_URL=/backend
NODE_BACKEND_PORT=1337
```


2. install dependencies
```
sudo ./npm.sh
```


3. start services
```
sudo ./up.sh
```

4. open `localhost:NGINX_PORT` in your browser


5. use `sudo ./npm.sh [frontend|backend] <npm args>` to call npm in a container
e.g. `sudo ./npm.sh frontend install zustand`
you can run scripts, install packages, etc.


6. use `sudo ./psql.sh` to access postgres cli, postgres port is not exposed by default


### features
- automatically configured backend proxy: requests to `NODE_BACKEND_URL` are forwarded to the backend container
- frontend is built into static html and served by nginx
- development mode: change `NODE_ENV` to `development` to replace nginx with vite hmr dev server
- unopinionated backend template (use postgres-compatible framework of your choice)
- preconfigured frontend template based on [react-ts-tailwind](https://github.com/k-olya/react-ts-tailwind)
- one folder solution: commit to a single monorepo, backup and restore by archiving one directory
- supports multiple sites on one host


Have fun!
