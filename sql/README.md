# Esquema PostgreSQL

Ejecuta estos comandos desde la raíz del repositorio con acceso a PostgreSQL 16 y una base de prueba nueva:

```bash
createdb korpore_demo
psql -v ON_ERROR_STOP=1 -d korpore_demo -f sql/schema_v1.0.sql
```

El [registro de ejecución](ejecucion_postgresql16.txt) documenta 17 tablas, 19 FK, 17 PK y 16 restricciones UNIQUE. En `detalle_comida`, la PK es `(id_tiempo_comida, id_alimento)` y `(id_tiempo_comida, orden)` tiene una restricción UNIQUE.
