# Cómo usar esta carpeta de Drive

Esta carpeta **NuwelTash** es el proyecto listo para:

1. Descargar / sincronizar a tu PC  
2. Reemplazar (o fusionar) tu carpeta local del repo  
3. Hacer `git commit`  
4. Subir a GitHub  

## Antes de reemplazar en local

```bash
git add .
git commit -m "Backup antes de sync Drive"
```

Conserva tu carpeta `.git` local (no la pises con otra de Drive si existe).

## Después de copiar los archivos

```bash
# En la raíz del proyecto
rm -rf node_modules server/node_modules   # opcional pero recomendable
npm install
cd server && npm install && cd ..

git status    # no deben aparecer node_modules ni server/data
git add .
git commit -m "Sync NuwelTash desde Drive"
```

## Ejecutar

Ver [README.md](./README.md).

## Cuenta demo API

Tras `cd server && npm run seed`:

- Email: `demo@nuweltash.app`  
- Password: `demo123`
