.PHONY: up down build logs bash-db bash-backend bash-frontend start restart rebuild

# Lancer tous les conteneurs
up:
	docker-compose up --build -d

# Arrêter tous les conteneurs
down:
	docker-compose down

# Rebuild les images (backend & frontend)
build:
	docker-compose build

# Voir les logs de tous les conteneurs en direct
logs:
	docker-compose logs -f

# Entrer dans le conteneur PostgreSQL
bash-db:
	docker-compose exec db bash

# Entrer dans le conteneur backend
bash-backend:
	docker-compose exec backend bash

# Entrer dans le conteneur frontend
bash-frontend:
	docker-compose exec frontend bash

# Démarrer sans rebuild
start:
	docker-compose up -d

# Redémarrer tous les conteneurs
restart:
	docker-compose down
	docker-compose up -d

# Rebuild complet sans cache
rebuild:
	docker-compose build --no-cache
