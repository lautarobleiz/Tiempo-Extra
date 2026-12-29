# TODO

## v1.0 ##

- [X] ~~Hacer que la barra funcione~~
    - [X] ~~Cuando presionas una fecha del calendario, que se actualize la fecha del home para el fetch.~~
    - [X] ~~Que los botones ejecuten el fetch cuando los presionas~~
        - [X] ~~Cambiar el fecth para que tome una fecha pasada por parametro (header).
                --> Para que el fetch lo acepte, en la url se debe pasar las fechas con el formato "YYYY-MM-DD".
                Esa conversión ya la hace el formatDate dentro del getHomeMatches del controller, pero ahora habría que adaptarlo para que, en vez de obtenga por parametro una fecha nueva, que tome la fecha que le pasamos por el header. Esa fecha es el valor que esta en la barra del home.~~

- [] Terminar la liga argentina
    - [] Mostrar ambos apertura y clausura.
        - [] Hacer el fixture para cada uno (usar el componente tournaments que uso para playoffs).
    - [] Mostrar tabla anual.
    - [] Mostrar tabla de promiedos.

- [X] ~~Deshabilitar botones de iniciar sesión y registrarme.~~

- [] Agregar copas nacionales.

- [] Redirigir a mi portfolio cuando se clickea mi nombre en el footer.

## Próximas versiones ##

- [] Implementar barra de fechas para cada competición.
- [] Agregar ligas:
    - [] Portugal.
    - [] Países Bajos.
- [] Refactoring de todo el código (optimizarlo, limpiarlo, etc) para tiempos de carga.
- [] Optimizar back y front para tiempos de carga.
- [] Si se clickea un equipo, sin importar el lugar, que muestre su info.
- [] Implementar torneos internacionales.
- [] Implementar estadísticas de equipos.
- [] Implementar el sistema de usuarios.