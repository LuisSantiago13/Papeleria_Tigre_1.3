
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const path = require('path');

// ==========================================
// CONFIGURACION DE WHATSAPP
// ==========================================

const client = new Client({

    authStrategy: new LocalAuth({
        clientId: 'tigre-print',
        dataPath: path.join(
            process.env.LOCALAPPDATA,
            'TigrePrint',
            'WhatsAppSession'
        )
    }),

    puppeteer: {
        headless: false,
        executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe'
    }

});

// ==========================================
// GENERAR CODIGO QR
// ==========================================

client.on('qr', (qr) => {

    console.log('\n====================================');
    console.log(' ESCANEA EL QR CON TU WHATSAPP');
    console.log('====================================\n');

    qrcode.generate(qr, {
        small: true
    });

});

// ==========================================
// AUTENTICACION
// ==========================================

client.on('authenticated', () => {

    console.log('Autenticacion correcta');

});

// ==========================================
// PROGRESO DE CARGA
// ==========================================

client.on('loading_screen', (porcentaje, mensaje) => {

    console.log(`Cargando WhatsApp: ${porcentaje}% - ${mensaje}`);

});

client.on('change_state', (estado) => {

    console.log('Estado de WhatsApp:', estado);

});


// ==========================================
// BOT CONECTADO
// ==========================================

client.on('ready', () => {

    console.log('\n====================================');
    console.log(' TIGRE PRINT - WHATSAPP');
    console.log(' ESTADO: CONECTADO');
    console.log(' Esperando mensajes...');
    console.log('====================================\n');

});

// ==========================================
// RECEPCION DE MENSAJES
// ==========================================

client.on('message', async (mensaje) => {

    try {

        // Ignorar mensajes propios
        if (mensaje.fromMe) return;

        // Ignorar estados
        if (mensaje.from === 'status@broadcast') return;
        if (mensaje.broadcast) return;

        const chat = await mensaje.getChat();

        // Ignorar grupos
        if (chat.isGroup) return;

        console.log('\n--- NUEVO MENSAJE ---');
        console.log('Contiene archivo:', mensaje.hasMedia);

        const texto = (mensaje.body || '').trim().toLowerCase();

        // Respuesta de prueba
        if (texto === 'prueba tigre') {

            await mensaje.reply(
                '¡Hola! 🐯 Bienvenido a Papelería El Tigre. ' +
                'Nuestro asistente está funcionando correctamente.'
            );

            console.log('Respuesta enviada correctamente');

        }

    } catch (error) {

        console.error('Error al procesar mensaje:', error);

    }

});

// ==========================================
// ERRORES DE AUTENTICACION
// ==========================================

client.on('auth_failure', (error) => {

    console.error('Error de autenticacion:', error);

});

// ==========================================
// DESCONEXION
// ==========================================

client.on('disconnected', (motivo) => {

    console.log('WhatsApp desconectado:', motivo);

});

// ==========================================
// CIERRE DEL PROGRAMA
// ==========================================

process.on('SIGINT', async () => {

    console.log('\nCerrando TIGRE PRINT WhatsApp...');

    try {

        await client.destroy();

    } finally {

        process.exit(0);

    }

});

// ==========================================
// INICIAR BOT
// ==========================================

console.log('Iniciando TIGRE PRINT WhatsApp...');

client.initialize().catch((error) => {

    console.error('Error al iniciar:', error);
    process.exitCode = 1;

});
