# Practica 5.3 - Pruebas de Performance

## Descripcion

Este proyecto realiza pruebas de rendimiento
sobre una API publica utilizando k6.

## API utilizada

https://jsonplaceholder.typicode.com/posts

## Herramienta

Grafana k6.

## Configuracion

- Usuarios virtuales: 5
- Duracion: 30 segundos
- Metodo: GET
- Tipo de prueba: Carga

## Indicadores evaluados

- Tiempo de respuesta.
- Cantidad de solicitudes.
- Porcentaje de errores.
- Solicitudes exitosas.
- Estabilidad de la API.

## Ejecucion

k6 run performance.js

## Conclusion

La prueba permite evaluar el comportamiento
de una API cuando recibe multiples solicitudes.
Se analizan los tiempos de respuesta, errores
y estabilidad del servicio.