---
title: "Recon ASM · Inventario de activos y fiabilidad de los datos"
shortTitle: "Recon ASM"
summary: "Inventario de activos autorizados con historial de cambios. PostgreSQL conserva los intentos y evita que un proceso rezagado sobrescriba el resultado."
---

## El historial de un activo

Al revisar un cambio en el inventario, quería poder consultar las observaciones anteriores y dejar una nota para la siguiente revisión. Recon ASM conserva ese historial en PostgreSQL, junto con los trabajos pendientes y sus intentos. Redis avisa a los procesos cuando hay trabajo. Si se pierde un aviso, pueden volver a consultar la cola en PostgreSQL.

## Cuando un proceso termina tarde

Un proceso puede quedar en pausa, perder su asignación temporal y volver cuando otro ya ha retomado el trabajo. Para registrar el resultado, PostgreSQL comprueba que la asignación sigue vigente y que el propietario y el número de intento coinciden. Si el primer proceso llega tarde, su escritura se rechaza antes de modificar el historial del intento. [Código de cierre del trabajo](https://github.com/asaura08/recon-asm/blob/29b3b5f4e4d05bf69ff55fc8e05cf0b25cea9212/src/recon_asm/db.py#L376-L429)

La prueba unitaria simula que la actualización afecta a cero filas. Comprueba que se lanza `LostJobLease` y que el proceso se detiene tras ese único intento de escritura. Una segunda prueba verifica que la consulta incluye el propietario, el número de intento y el vencimiento de la asignación. [Pruebas de pérdida y vigencia de la asignación](https://github.com/asaura08/recon-asm/blob/29b3b5f4e4d05bf69ff55fc8e05cf0b25cea9212/tests/test_job_leases.py#L38-L57)
