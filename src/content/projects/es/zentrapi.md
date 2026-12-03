---
title: "Zentrapi · Licencias de software y activación de dispositivos"
shortTitle: "Zentrapi"
summary: "Construí una plataforma multiempresa que determina qué funciones habilita una licencia, cuántos dispositivos pueden activarse y quién puede revocar el acceso."
---

## Quién puede gestionar una licencia

En Zentrapi, una persona puede pertenecer a varias organizaciones y tener un rol distinto en cada una. Situé la autorización en la API de FastAPI. Al consultar una licencia, la API comprueba los permisos y limita la consulta a la organización activa. El portal Vue utiliza esos permisos para presentar las acciones disponibles. [Consultas de licencias por organización](https://github.com/asaura08/Zentrapi/blob/355be2b8ace31bf699c85484bd86de8ed59b488b/backend/src/zentrapi/routes/licenses.py)

## Cómo se ocupa una plaza

Cada plan define sus derechos de uso y un límite de dispositivos. Antes de emitir una autorización firmada, el servicio comprueba que el dispositivo controla su clave Ed25519. El límite se aplica dentro de la transacción que registra la activación. Las pruebas cubren una activación válida, el agotamiento de las plazas y el rechazo de nuevas activaciones tras revocar la licencia. [Pruebas de activación y revocación](https://github.com/asaura08/Zentrapi/blob/355be2b8ace31bf699c85484bd86de8ed59b488b/backend/tests/test_license_activation.py)

## Qué ocurre al recibir un evento de facturación

Separé la actualización de la suscripción de la emisión de licencias. Un evento de facturación actualiza el estado de la suscripción una sola vez, incluso si se recibe de nuevo. La licencia se emite mediante una operación explícita. [Prueba de entrega duplicada](https://github.com/asaura08/Zentrapi/blob/355be2b8ace31bf699c85484bd86de8ed59b488b/backend/tests/test_billing.py)

La edición pública permite recorrer estos flujos con una organización ficticia. La integración con Stripe utiliza el modo de prueba y las capturas muestran los datos de demostración. [Recorrido por la aplicación](https://github.com/asaura08/Zentrapi#product-tour)
